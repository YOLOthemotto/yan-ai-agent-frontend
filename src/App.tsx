import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { ChatApiError, createResponse } from './lib/chat-api'
import type { ChatMessage, VisibleMessage } from './types/chat'
import './App.css'

const STARTER_PROMPTS = [
  {
    label: '拆解概念',
    prompt: '请把 RAG 拆成几个容易理解的步骤，并分别举一个实际例子。',
  },
  {
    label: '比较方法',
    prompt: '比较 Spring AI 和 LangChain 的定位，各自适合什么场景？',
  },
  {
    label: '规划学习',
    prompt: '我想从 FastAPI 入门，帮我整理一个循序渐进的练习顺序。',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 17 10-10M8 7h9v9" />
    </svg>
  )
}

function ResetIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h9a6 6 0 1 1-5.7 8" />
      <path d="m7 4-3 3 3 3" />
    </svg>
  )
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M4 5.5v16M8 7h8M8 11h6" />
    </svg>
  )
}

function idFor(prefix: 'user' | 'assistant') {
  return `${prefix}-${crypto.randomUUID()}`
}

function readableError(error: unknown) {
  if (error instanceof ChatApiError) {
    return error.message
  }
  if (error instanceof Error && error.message) {
    return error.message
  }
  return '请求没有完成，请检查服务状态后重试。'
}

function toApiMessages(messages: VisibleMessage[]): ChatMessage[] {
  return messages
    .filter((message) => message.status !== 'failed')
    .map(({ role, content }) => ({ role, content }))
}

function App() {
  const [messages, setMessages] = useState<VisibleMessage[]>([])
  const [draft, setDraft] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [failedMessages, setFailedMessages] = useState<VisibleMessage[]>([])
  const [retryContent, setRetryContent] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 176)}px`
  }, [draft])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }, [messages, isSubmitting])

  async function sendRequest(requestMessages: VisibleMessage[]) {
    setIsSubmitting(true)
    setError(null)
    setFailedMessages([])

    try {
      const result = await createResponse(toApiMessages(requestMessages))
      setMessages([
        ...requestMessages.map((message) =>
          message.status === 'failed'
            ? message
            : {
                ...message,
                status: 'sent' as const,
              },
        ),
        {
          id: idFor('assistant'),
          role: 'assistant',
          content: result.message.content,
          requestId: result.request_id,
          status: 'sent',
        },
      ])
      setRetryContent('')
    } catch (requestError) {
      const failedUserMessage = requestMessages.at(-1)
      setMessages(
        requestMessages.map((message) =>
          message === failedUserMessage
            ? { ...message, status: 'failed' as const }
            : message,
        ),
      )
      setError(readableError(requestError))
      setFailedMessages(requestMessages)
      setRetryContent(failedUserMessage?.content ?? '')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const content = draft.trim()
    if (!content) {
      setError('先写下你想弄懂的问题，再发送给学习教练。')
      textareaRef.current?.focus()
      return
    }

    const requestMessages: VisibleMessage[] = [
      ...messages,
      {
        id: idFor('user'),
        role: 'user',
        content,
        status: 'sent',
      },
    ]
    setMessages(requestMessages)
    setDraft('')
    await sendRequest(requestMessages)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  function choosePrompt(prompt: string) {
    setDraft(prompt)
    setError(null)
    requestAnimationFrame(() => textareaRef.current?.focus())
  }

  function resetConversation() {
    if (isSubmitting) return
    setMessages([])
    setDraft('')
    setError(null)
    setFailedMessages([])
    setRetryContent('')
    requestAnimationFrame(() => textareaRef.current?.focus())
  }

  async function retryRequest() {
    if (isSubmitting || failedMessages.length === 0) return
    await sendRequest(failedMessages)
  }

  function editFailedQuestion() {
    if (isSubmitting) return
    setDraft(retryContent)
    setMessages((current) => current.slice(0, -1))
    setError(null)
    setFailedMessages([])
    requestAnimationFrame(() => textareaRef.current?.focus())
  }

  return (
    <div className="app-shell">
      <aside className="notebook-rail">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            Y
          </span>
          <div>
            <strong>Yan Learning</strong>
            <span>Coach notebook</span>
          </div>
        </div>

        <section className="session-summary" aria-labelledby="session-heading">
          <div className="summary-rule">
            <span>阶段 01</span>
            <span className="session-dot" />
          </div>
          <h1 id="session-heading">把问题放进学习记录里。</h1>
          <p>
            一个专注的对话窗口，先弄懂，再进入 RAG、工具和长期记忆。
          </p>
        </section>

        <div className="session-index">
          <span>当前会话</span>
          <strong>{String(messages.length).padStart(2, '0')}</strong>
          <small>条学习记录</small>
        </div>

        <nav className="prompt-index" aria-label="建议问题">
          <div className="prompt-index__heading">
            <BookIcon />
            <span>开始一页记录</span>
          </div>
          {STARTER_PROMPTS.map((item) => (
            <button
              key={item.label}
              className="prompt-link"
              type="button"
              onClick={() => choosePrompt(item.prompt)}
              disabled={isSubmitting}
            >
              <span>{item.label}</span>
              <ArrowIcon />
            </button>
          ))}
        </nav>

        <div className="rail-foot">
          <span>OpenAI Responses</span>
          <span>/api/v1/responses</span>
        </div>
      </aside>

      <main className="workspace">
        <header className="workspace-header">
          <div>
            <span className="header-context">当前笔记</span>
            <strong>学习对话</strong>
          </div>
          <button
            type="button"
            className="reset-button"
            onClick={resetConversation}
            disabled={isSubmitting}
          >
            <ResetIcon />
            新建记录
          </button>
        </header>

        <section
          className="conversation"
          aria-label="学习对话"
          aria-live="polite"
          aria-busy={isSubmitting}
        >
          {messages.length === 0 ? (
            <div className="empty-notebook">
              <div className="empty-symbol" aria-hidden="true">
                <span>?</span>
                <i />
              </div>
              <h2>今天想弄懂什么？</h2>
              <p>
                直接从问题开始。你可以要求概念解释、代码阅读、技术对比或一份学习顺序。
              </p>
              <div className="empty-prompts">
                {STARTER_PROMPTS.map((item) => (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => choosePrompt(item.prompt)}
                  >
                    <span>{item.label}</span>
                    <small>{item.prompt}</small>
                    <ArrowIcon />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-stream">
              {messages.map((message, index) => (
                <article
                  key={message.id}
                  className={`message message--${message.role} ${
                    message.status === 'failed' ? 'message--failed' : ''
                  }`}
                >
                  <div className="message-meta">
                    <span>{message.role === 'user' ? '我的问题' : '教练解释'}</span>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="message-content">{message.content}</div>
                  {message.requestId ? (
                    <div className="request-id">请求 {message.requestId}</div>
                  ) : null}
                  {message.status === 'failed' ? (
                    <div className="message-status">这条消息没有收到回复</div>
                  ) : null}
                </article>
              ))}

              {isSubmitting ? (
                <article className="message message--thinking" aria-label="正在生成回复">
                  <div className="message-meta">
                    <span>教练正在组织解释</span>
                    <span className="thinking-label">处理中</span>
                  </div>
                  <div className="thinking-lines" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                </article>
              ) : null}
              <div ref={endRef} />
            </div>
          )}
        </section>

        <section className="composer-region" aria-label="发送问题">
          {error ? (
            <div className="error-strip" role="alert">
              <div>
                <strong>这次请求没有完成</strong>
                <span>{error}</span>
              </div>
              {failedMessages.length > 0 ? (
                <div className="error-actions">
                  <button type="button" onClick={editFailedQuestion}>
                    返回编辑
                  </button>
                  <button
                    type="button"
                    className="error-retry"
                    onClick={retryRequest}
                    disabled={isSubmitting}
                  >
                    重试请求
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          <form className="composer" onSubmit={handleSubmit}>
            <label htmlFor="question-input">输入你的问题</label>
            <textarea
              ref={textareaRef}
              id="question-input"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value)
                if (error && failedMessages.length === 0) setError(null)
              }}
              onKeyDown={handleKeyDown}
              placeholder="例如：用一个生活例子解释向量数据库……"
              rows={1}
              maxLength={4000}
              disabled={isSubmitting}
            />
            <div className="composer-toolbar">
              <span>
                <kbd>Enter</kbd> 发送
                <i />
                <kbd>Shift</kbd> + <kbd>Enter</kbd> 换行
              </span>
              <button
                className="send-button"
                type="submit"
                disabled={isSubmitting || draft.trim().length === 0}
              >
                <span>{isSubmitting ? '思考中' : '发送问题'}</span>
                <ArrowIcon />
              </button>
            </div>
          </form>
          <p className="privacy-note">
            当前会话只保存在此页面；模型 API Key 始终只在后端读取。
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
