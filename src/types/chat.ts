export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  role: MessageRole
  content: string
}

export interface ResponseResult {
  request_id: string
  message: {
    role: 'assistant'
    content: string
  }
}

export interface VisibleMessage extends ChatMessage {
  id: string
  requestId?: string
  status?: 'sent' | 'failed'
}
