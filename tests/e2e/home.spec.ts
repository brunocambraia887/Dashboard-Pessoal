import { test, expect } from '@playwright/test'

test.describe('Home page', () => {
  test('should display hello world', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: /hello world/i })).toBeVisible()
  })
})
