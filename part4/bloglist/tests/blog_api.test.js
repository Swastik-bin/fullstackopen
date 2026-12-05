const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const bcrypt = require('bcrypt')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')
const helper = require('./test_helper')

const api = supertest(app)

describe('blog API', () => {
  let token

  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash('secret123', 10)
    const user = new User({ username: 'root', name: 'Root User', passwordHash })
    await user.save()

    const loginRes = await api
      .post('/api/login')
      .send({ username: 'root', password: 'secret123' })
    token = loginRes.body.token

    const blogObjects = helper.initialBlogs.map((b) => new Blog({ ...b, user: user._id }))
    await Promise.all(blogObjects.map((b) => b.save()))
  })

  test('blogs are returned as json with id field', async () => {
    const res = await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(res.body.length, helper.initialBlogs.length)
    assert.ok(res.body[0].id)
    assert.strictEqual(res.body[0]._id, undefined)
  })

  test('a valid blog can be added with a valid token', async () => {
    const newBlog = {
      title: 'Async/await simplifies tests',
      author: 'Test Author',
      url: 'https://example.com/async',
    }

    const res = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)

    assert.strictEqual(res.body.likes, 0)
    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)
  })

  test('adding a blog fails with 401 if token is missing', async () => {
    await api
      .post('/api/blogs')
      .send({ title: 'No auth', author: 'Anon', url: 'https://example.com' })
      .expect(401)
  })

  test('blog without title or url returns 400', async () => {
    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send({ author: 'Missing fields' })
      .expect(400)
  })

  test('deleting and updating a blog works', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const target = blogsAtStart[0]

    const updated = await api
      .put(`/api/blogs/${target.id}`)
      .send({ ...target, likes: target.likes + 1 })
      .expect(200)
    assert.strictEqual(updated.body.likes, target.likes + 1)

    await api
      .delete(`/api/blogs/${target.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length - 1)
  })
})

after(async () => {
  await mongoose.connection.close()
})
