import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect, vi } from 'vitest'
import Blog from './Blog'

const sampleBlog = {
  id: '123',
  title: 'Component testing is done with react-testing-library',
  author: 'Ada Lovelace',
  url: 'https://example.com/testing',
  likes: 12,
  user: { username: 'creator', name: 'Blog Creator' },
}

describe('<Blog /> (Exercise 5.27)', () => {
  test('unauthenticated user sees blog info and likes, but no buttons', () => {
    render(
      <MemoryRouter>
        <Blog blog={sampleBlog} user={null} onLike={vi.fn()} onDelete={vi.fn()} />
      </MemoryRouter>
    )

    expect(screen.getByText(/Component testing is done/)).toBeInTheDocument()
    expect(screen.getByText(/likes 12/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
  })

  test('authenticated non-creator sees only the like button', async () => {
    const onLike = vi.fn()
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Blog
          blog={sampleBlog}
          user={{ username: 'other', name: 'Other User' }}
          onLike={onLike}
          onDelete={vi.fn()}
        />
      </MemoryRouter>
    )

    const likeBtn = screen.getByRole('button', { name: 'like' })
    expect(likeBtn).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()

    await user.click(likeBtn)
    await user.click(likeBtn)
    expect(onLike).toHaveBeenCalledTimes(2)
  })

  test('blog creator sees both like and delete buttons', () => {
    render(
      <MemoryRouter>
        <Blog
          blog={sampleBlog}
          user={{ username: 'creator', name: 'Blog Creator' }}
          onLike={vi.fn()}
          onDelete={vi.fn()}
        />
      </MemoryRouter>
    )

    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'delete' })).toBeInTheDocument()
  })
})
