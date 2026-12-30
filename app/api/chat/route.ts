import { streamText } from 'ai'
import { getChatInstructions } from '@/lib/portfolio-knowledge'

// AI Gateway authentication is automatic on Vercel / v0 (OIDC).
// Optional environment overrides:
//   AI_CHAT_MODEL       Gateway model ID (default: openai/gpt-5-mini)
//   AI_GATEWAY_API_KEY  Gateway API key, if you prefer a key over OIDC

export const maxDuration = 30

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

const MAX_MESSAGES = 16
const MAX_MESSAGE_LENGTH = 1200
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 15
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>()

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
  if (!Array.isArray(rawMessages)) return null

  const parsed: ChatMessage[] = []
  for (const item of rawMessages) {
    if (!item || typeof item !== 'object') continue
    const { role, content } = item as { role?: unknown; content?: unknown }
    if (role !== 'user' && role !== 'assistant') continue
    if (typeof content !== 'string') continue
    const text = content.trim().slice(0, MAX_MESSAGE_LENGTH)
    if (!text) continue
    parsed.push({ role, content: text })
  }

  return parsed.slice(-MAX_MESSAGES)
}

function unavailable(message: string) {
  console.error(`[portfolio-chat] ${message}`)
  return Response.json({ error: 'The assistant is temporarily unavailable.' }, { status: 503 })
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return Response.json({ error: 'Too many requests. Please try again shortly.' }, { status: 429 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const messages = parseMessages(payload)
  if (!messages || messages.length === 0) {
    return Response.json({ error: 'A question is required.' }, { status: 400 })
  }
  if (messages[messages.length - 1].role !== 'user') {
    return Response.json({ error: 'The last message must be a question.' }, { status: 400 })
  }

  let streamError: unknown = null
  let result: ReturnType<typeof streamText>
  try {
    result = streamText({
      model: process.env.AI_CHAT_MODEL || 'openai/gpt-5-mini',
      instructions: getChatInstructions(),
      messages,
      maxOutputTokens: 700,
      abortSignal: request.signal,
      onError: ({ error }) => {
        streamError = error
      },
    })
  } catch (error) {
    return unavailable(`request failed: ${error instanceof Error ? error.message : String(error)}`)
  }

  // Wait for the first token (or failure) before committing to a streaming response,
  // so Gateway/authentication problems surface as a real HTTP error instead of an empty stream.
  const iterator = result.textStream[Symbol.asyncIterator]()
  let first: IteratorResult<string>
  try {
    first = await iterator.next()
  } catch (error) {
    return unavailable(`stream failed: ${error instanceof Error ? error.message : String(error)}`)
  }

  if (streamError || first.done || !first.value) {
    void iterator.return?.()
    return unavailable(
      `no output: ${streamError instanceof Error ? streamError.message : streamError ? String(streamError) : 'empty response'}`,
    )
  }

  const encoder = new TextEncoder()
  const firstChunk = first.value

  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(firstChunk))
      void (async () => {
        try {
          while (true) {
            const next = await iterator.next()
            if (next.done) break
            if (next.value) controller.enqueue(encoder.encode(next.value))
          }
          controller.close()
        } catch (error) {
          console.error(`[portfolio-chat] stream interrupted: ${error instanceof Error ? error.message : String(error)}`)
          controller.error(error)
        }
      })()
    },
    cancel() {
      void iterator.return?.()
    },
  })

  return new Response(body, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
