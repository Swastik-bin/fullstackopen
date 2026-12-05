import { useState, useEffect } from 'react'
import { Routes, Route, useMatch, useNavigate } from 'react-router-dom'
import blogService from './services/blogs'
import loginService from './services/login'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import { Page, NavBar, NavLink, Button } from './components/Styles'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => setBlogs(initialBlogs))
  }, [])

  useEffect(() => {
    const saved = window.localStorage.getItem('loggedBlogappUser')
    if (saved) {
      const parsed = JSON.parse(saved)
      setUser(parsed)
      blogService.setToken(parsed.token)
    }
  }, [])

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 4000)
  }

  const handleLogin = async (credentials) => {
    try {
      const loggedIn = await loginService.login(credentials)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedIn))
      blogService.setToken(loggedIn.token)
      setUser(loggedIn)
      notify(`Welcome back, ${loggedIn.name}`)
      return true
    } catch {
      notify('wrong username or password', 'error')
      return false
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const addBlog = async (blogObject) => {
    try {
      const created = await blogService.create(blogObject)
      setBlogs((prev) => prev.concat(created))
      notify(`a new blog ${created.title} by ${created.author} added`)
    } catch {
      notify('failed to create blog', 'error')
    }
  }

  const handleLike = async (blog) => {
    const updatedPayload = {
      user: blog.user?.id || blog.user,
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url,
    }
    const returned = await blogService.update(blog.id, updatedPayload)
    setBlogs((prev) => prev.map((b) => (b.id === blog.id ? returned : b)))
  }

  const handleDelete = async (blog) => {
    await blogService.remove(blog.id)
    setBlogs((prev) => prev.filter((b) => b.id !== blog.id))
    notify(`Deleted ${blog.title}`)
  }

  const match = useMatch('/blogs/:id')
  const matchedBlog = match ? blogs.find((b) => b.id === match.params.id) : null

  return (
    <Page>
      <NavBar>
        <NavLink to="/">blogs</NavLink>
        {user && <NavLink to="/create">create new</NavLink>}
        {user ? (
          <>
            <span>{user.name} logged in</span>
            <Button onClick={handleLogout}>logout</Button>
          </>
        ) : (
          <NavLink to="/login">login</NavLink>
        )}
      </NavBar>

      <Notification notification={notification} />

      <Routes>
        <Route path="/" element={<BlogList blogs={blogs} />} />
        <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
        <Route path="/create" element={<BlogForm createBlog={addBlog} />} />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={matchedBlog}
              user={user}
              onLike={handleLike}
              onDelete={handleDelete}
            />
          }
        />
      </Routes>
    </Page>
  )
}

export default App
