import { Link } from 'react-router-dom'
import { Card } from './Styles'

const BlogList = ({ blogs }) => {
  const sorted = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>Blogs</h2>
      {sorted.map((blog) => (
        <Card key={blog.id} className="blog">
          <Link to={`/blogs/${blog.id}`}>
            {blog.title} {blog.author}
          </Link>
        </Card>
      ))}
    </div>
  )
}

export default BlogList
