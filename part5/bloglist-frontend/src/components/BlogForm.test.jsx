import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { test, expect, vi } from 'vitest'
import BlogForm from './BlogForm'

test('<BlogForm /> calls createBlog with right details', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <BlogForm createBlog={createBlog} />
    </MemoryRouter>
  )

  await user.type(screen.getByPlaceholderText('title'), 'Testing Forms')
  await user.type(screen.getByPlaceholderText('author'), 'Jane Doe')
  await user.type(screen.getByPlaceholderText('url'), 'https://example.com')
  await user.click(screen.getByRole('button', { name: 'create' }))

  expect(createBlog).toHaveBeenCalledTimes(1)
  expect(createBlog).toHaveBeenCalledWith({
    title: 'Testing Forms',
    author: 'Jane Doe',
    url: 'https://example.com',
  })
})
