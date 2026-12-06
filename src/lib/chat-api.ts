import type { ChatMessage, ResponseResult } from '../types/chat'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(
  /\/$/,
  '',
)

export class ChatApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ChatApiError'
    this.status = status
  }
}

export async function createResponse(
  messages: ChatMessage[],
  signal?: AbortSignal,
): Promise<ResponseResult> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/v1/responses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    throw new Error('无法连接学习教练服务，请确认后端已在 8124 端口运行。')
  }

  if (!response.ok) {
    let detail = '模型服务暂时无法完成回答，请稍后重试。'

    try {
      const body = (await response.json()) as { detail?: unknown }
      if (typeof body.detail === 'string' && body.detail.trim()) {
        detail = body.detail
      }
    } catch {
      // Keep the readable fallback when a proxy returns a non-JSON error.
    }

    throw new ChatApiError(response.status, detail)
  }

  const payload = (await response.json()) as Partial<ResponseResult>
  if (
    typeof payload.request_id !== 'string' ||
    payload.message?.role !== 'assistant' ||
    typeof payload.message.content !== 'string'
  ) {
    throw new Error('学习教练返回了无法识别的响应格式。')
  }

  return payload as ResponseResult
}
