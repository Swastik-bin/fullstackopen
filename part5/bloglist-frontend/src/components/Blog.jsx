import { useNavigate } from 'react-router-dom'
import { Card, Button } from './Styles'

const Blog = ({ blog, user, onLike, onDelete }) => {
  const navigate = useNavigate()

  if (!blog) return null

  const isCreator = Boolean(
    user && blog.user && blog.user.username === user.username
  )

  const handleRemove = async () => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) return
    await onDelete(blog)
    navigate('/')
  }

  return (
    <Card className="blog-detail">
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </div>
      <div>
        likes {blog.likes}{' '}
        {user && <Button onClick={() => onLike(blog)}>like</Button>}
      </div>
      {blog.user && <div>added by {blog.user.name}</div>}
      {isCreator && (
        <div style={{ marginTop: '0.75rem' }}>
          <Button $danger onClick={handleRemove}>
            delete
          </Button>
        </div>
      )}
    </Card>
  )
}

export default Blog
