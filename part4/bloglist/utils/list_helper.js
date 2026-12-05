const dummy = () => 1

const totalLikes = (blogs) => blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null
  return blogs.reduce((best, cur) => (cur.likes > best.likes ? cur : best), blogs[0])
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null
  const counts = {}
  for (const blog of blogs) {
    counts[blog.author] = (counts[blog.author] || 0) + 1
  }
  const [author, count] = Object.entries(counts).reduce((a, b) => (b[1] > a[1] ? b : a))
  return { author, blogs: count }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null
  const likesByAuthor = {}
  for (const blog of blogs) {
    likesByAuthor[blog.author] = (likesByAuthor[blog.author] || 0) + (blog.likes || 0)
  }
  const [author, likes] = Object.entries(likesByAuthor).reduce((a, b) => (b[1] > a[1] ? b : a))
  return { author, likes }
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }
