'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react'
import { ChatMessageContent } from './chat-message-content'
import { useLanguage } from './language-provider'
import type { Language } from '@/lib/portfolio-data'

type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const WELCOME_MESSAGE = `Hi there! 👋

I'm Mohamed's AI Assistant.

Want to know more about Mohamed, his projects, technical skills, education, or experience?

Feel free to ask me anything!`

const SUGGESTED_QUESTIONS = [
  'Who is Mohamed Eid?',
  'What are his technical skills?',
  'Tell me about his projects.',
  'What is his experience with Data Engineering?',
  'What training programs has he completed?',
  'Is he currently open to internship opportunities?',
  'How can I contact him?',
]

const CHAT_COPY: Record<
  Language,
  {
    placeholder: string
    inputLabel: string
    send: string
    close: string
    typing: string
    error: string
    rateLimited: string
    connectionError: string
    configurationError: string
    authenticationError: string
    modelError: string
    quotaExceeded: string
    providerUnavailable: string
    contactLink: string
    suggestionsTitle: string
    messagesLabel: string
    assistantName: string
    online: string
    askAbout: string
  }
> = {
  en: {
    placeholder: 'Ask about Mohamed...',
    inputLabel: 'Ask a question about Mohamed',
    send: 'Send message',
    close: 'Close chat',
    typing: "Mohamed's AI Assistant is typing",
    error: "Sorry, I couldn't reach the assistant right now. Please try again in a moment.",
    rateLimited: 'Too many questions at once. Please wait a moment and try again.',
    connectionError: 'The assistant is having connection trouble. Please try again in a moment.',
    configurationError: 'The assistant is temporarily unavailable. Please let Mohamed know the chatbot needs configuration.',
    authenticationError: 'The assistant is temporarily unavailable. Please try again later.',
    modelError: 'The assistant is temporarily unavailable. Please try again later.',
    quotaExceeded: 'The assistant has reached its current usage limit. Please try again later.',
    providerUnavailable: 'The assistant is temporarily unavailable. Please try again in a moment.',
    contactLink: 'Go to the contact page',
    suggestionsTitle: 'Suggested questions',
    messagesLabel: "Conversation with Mohamed's AI Assistant",
    assistantName: "Mohamed's AI Assistant",
    online: 'Online',
    askAbout: 'Ask about Mohamed',
  },
  ar: {
    placeholder: 'اسأل عن محمد...',
    inputLabel: 'اطرح سؤالًا عن محمد',
    send: 'إرسال الرسالة',
    close: 'إغلاق المحادثة',
    typing: 'المساعد الذكي لمحمد يكتب',
    error: 'عذرًا، تعذّر الوصول إلى المساعد الآن. يرجى المحاولة مرة أخرى بعد قليل.',
    rateLimited: 'تم إرسال أسئلة كثيرة بسرعة. يرجى الانتظار قليلًا ثم المحاولة مجددًا.',
    connectionError: 'يواجه المساعد مشكلة في الاتصال. يرجى المحاولة مرة أخرى بعد قليل.',
    configurationError: 'المساعد غير متاح مؤقتًا. يرجى إبلاغ محمد بأن المساعد يحتاج إلى الإعداد.',
    authenticationError: 'المساعد غير متاح مؤقتًا. يرجى المحاولة مرة أخرى لاحقًا.',
    modelError: 'المساعد غير متاح مؤقتًا. يرجى المحاولة مرة أخرى لاحقًا.',
    quotaExceeded: 'وصل المساعد إلى حد الاستخدام الحالي. يرجى المحاولة مرة أخرى لاحقًا.',
    providerUnavailable: 'المساعد غير متاح مؤقتًا. يرجى المحاولة مرة أخرى بعد قليل.',
    contactLink: 'الانتقال إلى صفحة التواصل',
    suggestionsTitle: 'أسئلة مقترحة',
    messagesLabel: 'المحادثة مع المساعد الذكي لمحمد',
    assistantName: "Mohamed's AI Assistant",
    online: 'متصل',
    askAbout: 'Ask about Mohamed',
  },
}

function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function containsArabic(value: string) {
  return /[\u0600-\u06FF]/.test(value)
}

export function PortfolioChat() {
  const { language } = useLanguage()
  const text = CHAT_COPY[language]
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const launcherRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const sendingRef = useRef(false)
  const errorTextRef = useRef(text.error)
  errorTextRef.current = text.error

  const closeChat = useCallback(() => {
    setOpen(false)
    launcherRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return
    const list = listRef.current
    if (!list) return
    if (messages.length === 0 && !isLoading && !error) {
      list.scrollTop = 0
      return
    }
    list.scrollTop = list.scrollHeight
  }, [messages, isLoading, error, open])

  useEffect(() => () => abortRef.current?.abort(), [])

  const sendMessage = async (rawText: string) => {
    const content = rawText.trim()
    if (!content || sendingRef.current) return

    sendingRef.current = true
    setError(null)
    setInput('')

    const userMessage: ChatMessage = { id: createId(), role: 'user', content }
    const history = [...messages, userMessage]
    const assistantId = createId()
    setMessages([...history, { id: assistantId, role: 'assistant', content: '' }])
    setIsLoading(true)

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.slice(-16).map(({ role, content: messageContent }) => ({ role, content: messageContent })),
        }),
        signal: controller.signal,
      })

      const contentType = response.headers.get('content-type') || ''
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: { code?: unknown } }
          | null
        const code = typeof payload?.error?.code === 'string' ? payload.error.code : 'assistant_unavailable'
        throw new Error(code)
      }
      if (!response.body || !contentType.includes('text/plain')) {
        throw new Error('invalid_response')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let full = ''
      let frame: number | null = null

      const flush = () => {
        frame = null
        setMessages((previous) =>
          previous.map((message) => (message.id === assistantId ? { ...message, content: full } : message)),
        )
      }

      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        if (!value) continue
        full += decoder.decode(value, { stream: true })
        if (frame === null) frame = window.requestAnimationFrame(flush)
      }
      full += decoder.decode()
      if (frame !== null) window.cancelAnimationFrame(frame)

      if (!full.trim()) throw new Error('empty_response')
      setMessages((previous) =>
        previous.map((message) => (message.id === assistantId ? { ...message, content: full.trim() } : message)),
      )
    } catch (requestError) {
      setMessages((previous) => previous.filter((message) => message.id !== assistantId))
      if (!(requestError instanceof Error && requestError.name === 'AbortError')) {
        const code = requestError instanceof Error ? requestError.message : 'assistant_unavailable'
        if (code === 'rate_limited') setError(text.rateLimited)
        else if (code === 'provider_unreachable') setError(text.connectionError)
        else if (code === 'configuration_missing') setError(text.configurationError)
        else if (code === 'invalid_api_key') setError(text.authenticationError)
        else if (code === 'unsupported_model') setError(text.modelError)
        else if (code === 'quota_exceeded') setError(text.quotaExceeded)
        else if (code === 'provider_unavailable') setError(text.providerUnavailable)
        else setError(errorTextRef.current)
      }
    } finally {
      sendingRef.current = false
      abortRef.current = null
      setIsLoading(false)
    }
  }

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || event.shiftKey) return
    // Ignore Enter while an IME (e.g. Arabic/Chinese/Japanese) is composing text.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    event.preventDefault()
    void sendMessage(input)
  }

  const showSuggestions = messages.length === 0 && !isLoading

  return (
    <div className="chat-widget">
      {open && (
        <section
          id="portfolio-chat"
          className="chat-window"
          role="dialog"
          aria-label={text.assistantName}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              closeChat()
            }
          }}
        >
          <header className="chat-header">
            <div className="chat-identity">
              <span className="chat-avatar" aria-hidden="true">
                <Sparkles size={17} />
              </span>
              <div>
                <h2>Mohamed&apos;s AI Assistant</h2>
                <p className="chat-status">
                  <i aria-hidden="true" /> {text.online}
                </p>
              </div>
            </div>
            <button type="button" className="chat-icon-button" onClick={closeChat} aria-label={text.close}>
              <X size={17} />
            </button>
          </header>

          <div className="chat-messages" ref={listRef} role="log" aria-live="polite" aria-label={text.messagesLabel}>
            <div className="chat-message chat-message-assistant">
              <div className="chat-bubble chat-welcome" dir="auto">
                <ChatMessageContent content={WELCOME_MESSAGE} />
              </div>
            </div>

            {messages.map((message, index) => {
              const isTypingPlaceholder =
                message.role === 'assistant' && !message.content && isLoading && index === messages.length - 1
              return (
                <div className={`chat-message chat-message-${message.role}`} key={message.id}>
                  {message.role === 'assistant' ? (
                    <div className="chat-bubble" dir="auto" lang={containsArabic(message.content) ? 'ar' : undefined}>
                      {isTypingPlaceholder ? (
                        <span className="chat-typing">
                          <span className="sr-only">{text.typing}</span>
                          <i aria-hidden="true" />
                          <i aria-hidden="true" />
                          <i aria-hidden="true" />
                        </span>
                      ) : (
                        <ChatMessageContent content={message.content} />
                      )}
                    </div>
                  ) : (
                    <div className="chat-bubble" dir="auto" lang={containsArabic(message.content) ? 'ar' : undefined}>
                      {message.content}
                    </div>
                  )}
                </div>
              )
            })}

            {showSuggestions && (
              <div className="chat-suggestions" role="group" aria-label={text.suggestionsTitle}>
                <p className="chat-suggestions-title">{text.suggestionsTitle}</p>
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="chat-suggestion"
                    dir="auto"
                    onClick={() => void sendMessage(question)}
                    disabled={isLoading}
                  >
                    <span>{question}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            {error && (
              <div className="chat-message chat-message-assistant">
                <div className="chat-bubble chat-bubble-error" role="alert" dir="auto" lang={language === 'ar' ? 'ar' : undefined}>
                  <p>{error}</p>
                  <Link className="chat-link" href="/contact" onClick={closeChat}>
                    {text.contactLink}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault()
              void sendMessage(input)
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              {text.inputLabel}
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              className="chat-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={text.placeholder}
              autoComplete="off"
              maxLength={1000}
            />
            <button type="submit" className="chat-send" disabled={isLoading || !input.trim()} aria-label={text.send}>
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        ref={launcherRef}
        className={`chat-launcher${open ? ' is-open' : ''}`}
        aria-label={open ? text.close : text.askAbout}
        aria-expanded={open}
        aria-controls="portfolio-chat"
        onClick={() => {
          if (open) closeChat()
          else setOpen(true)
        }}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Sparkles size={22} aria-hidden="true" />}
        {!open && (
          <span className="chat-tooltip" aria-hidden="true">
            Ask about Mohamed
          </span>
        )}
      </button>
    </div>
  )
}
