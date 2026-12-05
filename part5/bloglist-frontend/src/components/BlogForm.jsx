import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button } from './Styles'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
    navigate('/')
  }

  return (
    <div>
      <h2>Create new blog</h2>
      <Form onSubmit={handleSubmit}>
        <label>
          title
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="title"
          />
        </label>
        <label>
          author
          <Input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="author"
          />
        </label>
        <label>
          url
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="url"
          />
        </label>
        <Button type="submit">create</Button>
      </Form>
    </div>
  )
}

export default BlogForm
