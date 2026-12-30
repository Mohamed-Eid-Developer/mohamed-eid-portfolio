import { GoogleGenAI } from '@google/genai'
import { getChatInstructions } from '@/lib/portfolio-knowledge'

export const maxDuration = 30

const DEFAULT_GEMINI_MODEL = 'gemini-3.1-flash-lite'
const GEMINI_TIMEOUT_MS = 25_000
const MAX_MESSAGES = 16
const MAX_MESSAGE_LENGTH = 1200
const MAX_REQUEST_SIZE = 100_000
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 15
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>()

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) return forwardedFor.split(',')[0]!.trim() || 'anonymous'
  return request.headers.get('x-real-ip') || 'anonymous'
}

function isRateLimited(key: string) {
  const now = Date.now()
  const entry = rateLimitBuckets.get(key)
  if (!entry || entry.resetAt <= now) {
    if (rateLimitBuckets.size > 500) {
      for (const [bucketKey, bucket] of rateLimitBuckets) {
        if (bucket.resetAt <= now) rateLimitBuckets.delete(bucketKey)
      }
    }
    rateLimitBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > RATE_LIMIT_MAX_REQUESTS
}

function parseMessages(payload: unknown): ChatMessage[] | null {
  if (!payload || typeof payload !== 'object' || !('messages' in payload)) return null
  const rawMessages = (payload as { messages?: unknown }).messages
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) return null

  const parsed: ChatMessage[] = []
  for (const item of rawMessages) {
    if (!item || typeof item !== 'object') return null
    const { role, content } = item as { role?: unknown; content?: unknown }
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null
    const text = content.trim()
    if (!text || text.length > MAX_MESSAGE_LENGTH) return null
    parsed.push({ role, content: text })
  }

  const recentMessages = parsed.slice(-MAX_MESSAGES)
  return recentMessages[recentMessages.length - 1]?.role === 'user' ? recentMessages : null
}

function getProviderStatus(error: unknown) {
  if (!error || typeof error !== 'object') return undefined
  const candidate = error as { status?: unknown; statusCode?: unknown }
  if (typeof candidate.status === 'number') return candidate.status
  if (typeof candidate.statusCode === 'number') return candidate.statusCode
  return undefined
}

function getProviderMessage(error: unknown) {
  return error instanceof Error ? error.message.toLowerCase() : ''
}

function failureDetails(error: unknown) {
  const message = getProviderMessage(error)
  const status = getProviderStatus(error)

  if (/quota|resource.?exhausted|billing|exceeded.*limit/.test(message)) {
    return { code: 'quota_exceeded', status: 503 }
  }
  if (status === 429 || /rate.?limit|too many requests/.test(message)) {
    return { code: 'rate_limited', status: 429 }
  }
  if (status === 401 || status === 403 || /invalid api key|api key not valid|unauthorized|authentication/.test(message)) {
    return { code: 'invalid_api_key', status: 503 }
  }
  if (status === 404 || /unsupported model|invalid model|model not found|not found.*model/.test(message)) {
    return { code: 'unsupported_model', status: 503 }
  }
  if (/fetch failed|network|connection|timeout|timed out|econnreset|enotfound|etimedout/.test(message)) {
    return { code: 'provider_unreachable', status: 503 }
  }
  if (typeof status === 'number' && status >= 500) {
    return { code: 'provider_unavailable', status: 503 }
  }
  return { code: 'assistant_unavailable', status: 503 }
}

function unavailable(error: unknown) {
  const failure = failureDetails(error)
  console.error('[portfolio-chat] Gemini request failed', {
    code: failure.code,
    status: getProviderStatus(error) ?? failure.status,
  })
  return Response.json({ error: { code: failure.code } }, { status: failure.status })
}

function buildGeminiContents(messages: ChatMessage[]) {
  return messages.reduce<Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>>((contents, message) => {
    const role = message.role === 'assistant' ? 'model' : 'user'
    const previous = contents[contents.length - 1]
    if (previous?.role === role) {
      previous.parts[0].text += `\n\n${message.content}`
    } else {
      contents.push({ role, parts: [{ text: message.content }] })
    }
    return contents
  }, [])
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return Response.json({ error: { code: 'rate_limited' } }, { status: 429 })
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    return Response.json({ error: { code: 'configuration_missing' } }, { status: 503 })
  }

  const configuredModel = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL
  if (!/^[a-zA-Z0-9._-]{1,128}$/.test(configuredModel)) {
    return Response.json({ error: { code: 'unsupported_model' } }, { status: 503 })
  }

  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_REQUEST_SIZE) {
    return Response.json({ error: { code: 'invalid_request' } }, { status: 413 })
  }

  let payload: unknown
  try {
    const body = await request.text()
    if (body.length > MAX_REQUEST_SIZE) {
      return Response.json({ error: { code: 'invalid_request' } }, { status: 413 })
    }
    payload = JSON.parse(body)
  } catch {
    return Response.json({ error: { code: 'invalid_request' } }, { status: 400 })
  }

  const messages = parseMessages(payload)
  if (!messages) {
    return Response.json({ error: { code: 'invalid_request' } }, { status: 400 })
  }

  try {
    const gemini = new GoogleGenAI({
      apiKey,
      httpOptions: { timeout: GEMINI_TIMEOUT_MS },
    })
    const response = await gemini.models.generateContent({
      model: configuredModel,
      contents: buildGeminiContents(messages),
      config: {
        systemInstruction: getChatInstructions(),
        maxOutputTokens: 700,
      },
    })

    const text = response.text?.trim()
    if (!text) return unavailable(new Error('empty model response'))

    return new Response(text, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    return unavailable(error)
  }
}
