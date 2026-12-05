const { test, expect, beforeEach, describe } = require('@playwright/test')

const loginWith = async (page, username, password) => {
  await page.getByRole('link', { name: 'login' }).click()
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('link', { name: 'create new' }).click()
  await page.getByPlaceholder('title').fill(title)
  await page.getByPlaceholder('author').fill(author)
  await page.getByPlaceholder('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  await page.getByText(`${title} ${author}`).waitFor()
}

describe('Blog app (Exercise 5.28)', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: { name: 'Test User', username: 'testuser', password: 'secret' },
    })
    await page.goto('/')
  })

  test('succeeds with correct credentials', async ({ page }) => {
    await loginWith(page, 'testuser', 'secret')
    await expect(page.getByText('Test User logged in')).toBeVisible()
  })

  test('fails with wrong credentials', async ({ page }) => {
    await loginWith(page, 'testuser', 'wrong')
    await expect(page.getByText('wrong username or password')).toBeVisible()
    await expect(page.getByText('Test User logged in')).not.toBeVisible()
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'testuser', 'secret')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Playwright E2E', 'Test Author', 'https://example.com')
      await expect(page.getByText('Playwright E2E Test Author')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Likeable Blog', 'Test Author', 'https://example.com')
      await page.getByRole('link', { name: 'Likeable Blog Test Author' }).click()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('the creator can delete a blog', async ({ page }) => {
      await createBlog(page, 'Deletable Blog', 'Test Author', 'https://example.com')
      await page.getByRole('link', { name: 'Deletable Blog Test Author' }).click()
      page.on('dialog', (dialog) => dialog.accept())
      await page.getByRole('button', { name: 'delete' }).click()
      await expect(page.getByText('Deletable Blog Test Author')).not.toBeVisible()
    })
  })
})
