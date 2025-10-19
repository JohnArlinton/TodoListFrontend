import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  const testUser = {
    firstName: 'Test',
    lastName: 'User',
    email: `test.user.${Date.now()}@example.com`,
    password: 'TestPassword123!'
  };

  test.beforeEach(async ({ page, context }) => {
    
    await page.goto('/');
    await context.clearCookies();
    await page.evaluate(() => {
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch (e) {}
    });
  });

  test('should redirect unauthenticated user to login page', async ({ page }) => {
    
    await expect(page).toHaveURL(/.*\/login/);
    
    
    await page.waitForLoadState('networkidle');
    
    const heading = page.locator('h2');
    const headingCount = await heading.count();
    
    if (headingCount > 0) {
      const headingText = await heading.first().textContent();
    }
    
    await expect(page.locator('h2')).toContainText('Sign In');
  });

  test('should display registration form when clicking register link', async ({ page }) => {
    
    await page.goto('/login');
    
    
    await page.waitForLoadState('networkidle');
    
    
    await page.getByTestId('signup-link').click();
    
    
    await expect(page).toHaveURL(/.*\/register/);
    
    
    await page.waitForLoadState('networkidle');
    
    
    const heading = page.locator('h2');
    const headingCount = await heading.count();
    
    if (headingCount > 0) {
      const headingText = await heading.first().textContent();
    }
    
    await expect(page.locator('h2')).toContainText('Create Account');
    
    
    const fields = ['firstName', 'lastName', 'email', 'password'];
    for (const field of fields) {
      const fieldElement = page.locator(`input[name="${field}"]`);
      const fieldCount = await fieldElement.count();
      await expect(fieldElement).toBeVisible();
    }
    
    
    await expect(page.getByTestId('auth-submit')).toBeVisible();
  });

  test('should register a new user successfully', async ({ page }) => {
    
    await page.goto('/register');
    await page.waitForLoadState('networkidle');
    
    
    await page.fill('input[name="firstName"]', testUser.firstName);
    await page.fill('input[name="lastName"]', testUser.lastName);
    await page.fill('input[name="email"]', testUser.email);
    await page.fill('input[name="password"]', testUser.password);
    
    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/auth/register') && response.ok()
    );
    
    
    await page.getByTestId('auth-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForFunction(() => {
      try {
        return localStorage.getItem('auth_token') !== null;
      } catch (e) {
        return false;
      }
    }, { timeout: 10000 });
    
    
    await page.waitForURL(/.*\/dashboard/, { timeout: 15000 });
    
    
    await expect(page.locator('h1')).toContainText('My Todo List', { timeout: 10000 });
  });

  test('should show validation errors for invalid registration data', async ({ page }) => {
    
    await page.goto('/register');
    await page.waitForLoadState('networkidle');
    
    
    const requiredFields = ['firstName', 'lastName', 'email', 'password'];
    for (const field of requiredFields) {
      const input = page.locator(`input[name="${field}"]`);
      await input.focus();
      await input.blur();
    }
    
    
    for (const field of requiredFields) {
      await expect(page.getByTestId(`${field}-error`)).toBeVisible();
    }
  });

  
  function makeUniqueEmail(): string {
    return `test.user.${Date.now()}.${Math.random().toString(36).slice(2)}@example.com`;
  }

  test('should logout successfully', async ({ page }) => {
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: makeUniqueEmail(),
      password: 'TestPassword123!'
    };
    
    await page.goto('/register');
    await page.waitForLoadState('networkidle');
    await page.fill('input[name="firstName"]', testUser.firstName);
    await page.fill('input[name="lastName"]', testUser.lastName);
    await page.fill('input[name="email"]', testUser.email);
    await page.fill('input[name="password"]', testUser.password);
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/auth/register') && response.ok()
    );
    await page.getByTestId('auth-submit').click();
    await responsePromise;
    await page.waitForURL(/.*\/dashboard/, { timeout: 15000 });
    await expect(page.locator('h1')).toContainText('My Todo List', { timeout: 10000 });
    await page.getByTestId('logout').click();
    await page.waitForURL(/.*\/login/, { timeout: 10000 });
    await expect(page.locator('h2')).toContainText('Sign In');
    const token = await page.evaluate(() => {
      try {
        return localStorage.getItem('auth_token');
      } catch (e) {
        return null;
      }
    });
    expect(token).toBeNull();
  });

  test('should persist authentication across page refreshes', async ({ page }) => {
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: makeUniqueEmail(),
      password: 'TestPassword123!'
    };
    await page.goto('/register');
    await page.waitForLoadState('networkidle');
    await page.fill('input[name="firstName"]', testUser.firstName);
    await page.fill('input[name="lastName"]', testUser.lastName);
    await page.fill('input[name="email"]', testUser.email);
    await page.fill('input[name="password"]', testUser.password);
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/auth/register') && response.ok()
    );
    await page.getByTestId('auth-submit').click();
    await responsePromise;
    await page.waitForURL(/.*\/dashboard/, { timeout: 15000 });
    await expect(page.locator('h1')).toContainText('My Todo List', { timeout: 10000 });
    await page.reload();
    await page.waitForURL(/.*\/dashboard/, { timeout: 15000 });
    await expect(page.locator('h1')).toContainText('My Todo List');
  });

  test('should handle expired or invalid tokens', async ({ page }) => {
    
    await page.goto('/dashboard');
    
    
    await expect(page).toHaveURL(/.*\/login/);
    
    
    await page.evaluate(() => {
      try {
        localStorage.setItem('auth_token', 'invalid-token');
      } catch (e) {
        
      }
    });
    
    
    await page.goto('/dashboard');
    
    
    await expect(page).toHaveURL(/.*\/login/);
  });
});

test.afterEach(async ({ page, context }) => {
  await page.evaluate(() => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
  });
  await context.clearCookies();
});