import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('learning coach conversation', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  it('sends a question and renders the Responses API result', async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({
        request_id: 'req_frontend_test',
        message: {
          role: 'assistant',
          content: 'RAG uses retrieved evidence to improve generation.',
        },
      }),
    )
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByRole('textbox', { name: '输入你的问题' })
    await user.type(input, 'What is RAG?')
    await user.keyboard('{Enter}')

    expect(
      await screen.findByText(
        'RAG uses retrieved evidence to improve generation.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('请求 req_frontend_test')).toBeInTheDocument()

    const [, request] = vi.mocked(fetch).mock.calls[0]
    expect(JSON.parse(String(request?.body))).toEqual({
      messages: [{ role: 'user', content: 'What is RAG?' }],
    })
  })

  it('inserts a line break with Shift + Enter without sending', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByRole('textbox', { name: '输入你的问题' })
    await user.type(input, 'First line')
    await user.keyboard('{Shift>}{Enter}{/Shift}Second line')

    expect(input).toHaveValue('First line\nSecond line')
    expect(fetch).not.toHaveBeenCalled()
  })

  it('preserves a failed question and supports retry', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        jsonResponse({ detail: 'The model provider timed out' }, 504),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          request_id: 'req_retry',
          message: { role: 'assistant', content: 'The retry succeeded.' },
        }),
      )
    const user = userEvent.setup()
    render(<App />)

    await user.type(
      screen.getByRole('textbox', { name: '输入你的问题' }),
      'Explain dependency injection',
    )
    await user.click(screen.getByRole('button', { name: '发送问题' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The model provider timed out',
    )
    expect(screen.getByText('这条消息没有收到回复')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '重试请求' }))

    expect(await screen.findByText('The retry succeeded.')).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument())
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('can move a failed question back to the composer', async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ detail: 'Service unavailable' }, 503),
    )
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByRole('textbox', { name: '输入你的问题' })
    await user.type(input, 'Explain context windows')
    await user.click(screen.getByRole('button', { name: '发送问题' }))
    await screen.findByRole('alert')
    await user.click(screen.getByRole('button', { name: '返回编辑' }))

    expect(input).toHaveValue('Explain context windows')
    expect(
      screen.queryByText('这条消息没有收到回复'),
    ).not.toBeInTheDocument()
  })

  it('keeps an earlier failed message failed after a new request succeeds', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        jsonResponse({ detail: 'Service unavailable' }, 503),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          request_id: 'req_new_question',
          message: { role: 'assistant', content: 'A fresh answer.' },
        }),
      )
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByRole('textbox', { name: '输入你的问题' })
    await user.type(input, 'First question')
    await user.click(screen.getByRole('button', { name: '发送问题' }))
    await screen.findByRole('alert')

    await user.type(input, 'Second question')
    await user.click(screen.getByRole('button', { name: '发送问题' }))
    expect(await screen.findByText('A fresh answer.')).toBeInTheDocument()

    expect(screen.getByText('这条消息没有收到回复')).toBeInTheDocument()
    const [, secondRequest] = vi.mocked(fetch).mock.calls[1]
    expect(JSON.parse(String(secondRequest?.body))).toEqual({
      messages: [{ role: 'user', content: 'Second question' }],
    })
  })
})
