import { test, expect } from '@playwright/test';

test.describe('Todo CRUD Operations', () => {
  const testUser = {
    firstName: 'Todo',
    lastName: 'Tester',
    email: `todo.tester.${Date.now()}@example.com`,
    password: 'TodoTest123!'
  };

  const testTodo = {
    title: 'Test Todo Item',
    description: 'This is a test todo description',
    priority: 'Medium'
  };

  
  async function resetDatabase() {
    try {
      const response = await fetch('http://localhost:5210/api/auth/reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        
      }
    } catch (error) {
      
    }
  }

  
  async function loginUser(page: import('@playwright/test').Page) {
    await page.goto('/register');
    await page.waitForLoadState('networkidle');
    
    
    await page.evaluate(() => {
      try {
        localStorage.clear();
      } catch (e) {
        
      }
    });
    
    
    await page.fill('#firstName', testUser.firstName);
    await page.fill('#lastName', testUser.lastName);
    await page.fill('#email', testUser.email);
    await page.fill('#password', testUser.password);
    
    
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
    
    
    await page.waitForLoadState('networkidle');
    
    
    await expect(page.locator('h1')).toContainText('My Todo List', { timeout: 10000 });
  }

  test.beforeEach(async ({ page }) => {
    
    await resetDatabase();
    
    
    await loginUser(page);
  });

  test('should display empty state when no todos exist', async ({ page }) => {
    
    await expect(page.locator('.empty-state')).toBeVisible();
    await expect(page.locator('text=No todos yet!')).toBeVisible();
    await expect(page.locator('text=Add Your First Todo')).toBeVisible();
  });

  test('should create a new todo successfully', async ({ page }) => {
    
    await page.getByTestId('add-todo').click();
    
    
    await page.waitForTimeout(2000);
    
    
    const formContainer = page.locator('.todo-form-container');
    const isFormContainerVisible = await formContainer.isVisible();
    
    
    const hasVisibleClass = await formContainer.evaluate(el => el.classList.contains('visible'));
    
    
    const form = page.locator('form');
    const isFormVisible = await form.isVisible();
    
    
    await expect(page.locator('.todo-form-container.visible')).toBeVisible({ timeout: 10000 });
    
    
    await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
    
    
    await expect(page.locator('form')).toBeVisible();
    
    
    await page.fill('input[formControlName="title"]', testTodo.title);
    await page.fill('textarea[formControlName="description"]', testTodo.description);
    await page.selectOption('select[formControlName="priority"]', testTodo.priority);
    
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    await page.fill('input[formControlName="dueDate"]', tomorrowStr);
    
    
    await page.waitForTimeout(1000);
    
    
    const titleValue = await page.inputValue('#title');
    
    
    const isButtonEnabled = await page.getByTestId('todo-submit').isEnabled();
    
    
    const isButtonVisible = await page.getByTestId('todo-submit').isVisible();
    
    
    const buttonText = await page.getByTestId('todo-submit').textContent();
    
    
    await page.focus('input[formControlName="title"]');
    await page.evaluate(() => {
      const titleInput = document.querySelector('input[formControlName="title"]') as HTMLInputElement;
      if (titleInput) {
        titleInput.blur();
      }
    });
    
    
    await page.waitForTimeout(500);
    
    
    const submitButton = page.getByTestId('todo-submit');

    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('todo-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForTimeout(3000);
    
    
    const formVisible = await page.locator('form').isVisible();
    if (formVisible) {
      await page.click('button:has-text("Cancel")').catch(() => {
        
      });
    }
    
    
    let todoExists = await page.locator('.todo-item').count();
    
    if (todoExists === 0) {
      
      await page.reload();
      await page.waitForLoadState('networkidle');
      todoExists = await page.locator('.todo-item').count();
    }
    
    
    await expect(page.locator('.todo-item')).toBeVisible({ timeout: 10000 });
    
    
    await expect(page.locator('.todo-item')).toBeVisible();
    await expect(page.locator(`text=${testTodo.title}`)).toBeVisible();
    await expect(page.locator(`text=${testTodo.description}`)).toBeVisible();
    
    
    await expect(page.locator('.empty-state')).not.toBeVisible();
  });

  test('should show validation errors for invalid todo data', async ({ page }) => {
    
    await page.getByTestId('add-todo').click();
    
    
    await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
    
    
    await page.getByTestId('todo-submit').click();
    
    
    await expect(page.locator('.error-message, .validation-error, .invalid-feedback')).toBeVisible();
    
    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.fill('input[formControlName="title"]', 'Valid Todo Title');
    await page.getByTestId('todo-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForTimeout(2000);
    
    
    await expect(page.locator('.todo-item')).toBeVisible();
  });

  test('should edit an existing todo', async ({ page }) => {
    
    const createResponsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('add-todo').click();
    
    
    await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
    
    await page.fill('input[formControlName="title"]', testTodo.title);
    await page.fill('textarea[formControlName="description"]', testTodo.description);
    await page.selectOption('select[formControlName="priority"]', testTodo.priority.toString());
    await page.getByTestId('todo-submit').click();
    
    
    await createResponsePromise;
    
    
    await page.waitForTimeout(2000);
    await expect(page.locator('.todo-item')).toBeVisible();
    
    
    await page.click('.todo-item .edit-btn, .todo-item button:has-text("Edit")');
    
    
    await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
    
    
    await expect(page.locator('input[formControlName="title"]')).toHaveValue(testTodo.title);
    await expect(page.locator('textarea[formControlName="description"]')).toHaveValue(testTodo.description);
    
    
    const updateResponsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'PUT' && 
      response.status() === 200
    );
    
    const updatedTitle = 'Updated Test Todo';
    const updatedDescription = 'Updated description';
    const updatedPriority = 'High'; 
    
    await page.fill('input[formControlName="title"]', updatedTitle);
    await page.fill('textarea[formControlName="description"]', updatedDescription);
    await page.selectOption('select[formControlName="priority"]', updatedPriority);
    await page.getByTestId('todo-submit').click();
    
    
    await updateResponsePromise;
    
    
    await page.waitForTimeout(2000);
    
    
    await expect(page.locator('.todo-item')).toContainText(updatedTitle);
    await expect(page.locator('.todo-item')).toContainText(updatedDescription);
    await expect(page.locator('.todo-item.priority-high, .todo-item .priority-high')).toBeVisible();
  });

  test('should toggle todo completion status', async ({ page }) => {
    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('add-todo').click();
    
    
    await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });

    await page.fill('input[formControlName="title"]', testTodo.title);
    await page.getByTestId('todo-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForTimeout(2000);
    await expect(page.locator('.todo-item')).toBeVisible();
    
    
    await expect(page.locator('.todo-item.completed')).not.toBeVisible();
    
    
    await page.click('.todo-item input[type="checkbox"]');
    
    
    await expect(page.locator('.todo-item.completed')).toBeVisible();
    
    
    await page.click('.todo-item input[type="checkbox"]');
    
    
    await expect(page.locator('.todo-item.completed')).not.toBeVisible();
  });

  test('should delete a todo', async ({ page }) => {
    
    const createResponsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('add-todo').click();
    
    
    await page.waitForTimeout(1000);
    
    
    const formVisible = await page.isVisible('input[formControlName="title"]');
    
    
    await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });

    await page.fill('input[formControlName="title"]', testTodo.title);
    await page.getByTestId('todo-submit').click();
    
    
    await createResponsePromise;
    
    
    await page.waitForTimeout(2000);
    await expect(page.locator('.todo-item')).toBeVisible();
    
    
    const deleteResponsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'DELETE' && 
      response.status() === 200
    );
    
    await page.click('.todo-item button:has-text("Delete")');
    
    
    await deleteResponsePromise;
    
    
    await page.waitForTimeout(2000);
    
    
    await expect(page.locator('.todo-item')).not.toBeVisible();
  });

  test('should create multiple todos and display them correctly', async ({ page }) => {
    const todos = [
      { title: 'First Todo', description: 'First description' },
      { title: 'Second Todo', description: 'Second description' },
      { title: 'Third Todo', description: 'Third description' }
    ];

    for (const todo of todos) {
      const responsePromise = page.waitForResponse(response => 
        response.url().includes('/api/todoitems') && 
        response.request().method() === 'POST' && 
        response.status() === 201
      );
      
      await page.getByTestId('add-todo').click();
      
      
       await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
       
       await page.fill('input[formControlName="title"]', todo.title);
      await page.fill('textarea[formControlName="description"]', todo.description);
      await page.getByTestId('todo-submit').click();
      
      
      await responsePromise;
      
      
      await page.waitForTimeout(2000);
    }

    
    for (const todo of todos) {
      await expect(page.locator(`text=${todo.title}`)).toBeVisible();
    }
    
    
    await expect(page.locator('.todo-item')).toHaveCount(todos.length);
  });

  test('should handle todo operations with different priorities', async ({ page }) => {
    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('add-todo').click();
    
    
     await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
     
     await page.fill('input[formControlName="title"]', 'High Priority Task');
    await page.selectOption('select[formControlName="priority"]', 'High');
    await page.getByTestId('todo-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForTimeout(2000);
    
    
    await expect(page.locator('.priority-high')).toBeVisible();
  });

  test('should handle todo with due dates', async ({ page }) => {
    const dueDate = '2025-12-31';
    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('add-todo').click();
    
    
     await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
     
     await page.fill('input[formControlName="title"]', 'Todo with Due Date');
    await page.fill('input[formControlName="dueDate"]', dueDate);
    await page.getByTestId('todo-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForTimeout(2000);
    
    
    await expect(page.locator('.due-date')).toBeVisible();
    await expect(page.locator('text=Due: 2025-12-31')).toBeVisible();
  });

  test('should cancel todo creation', async ({ page }) => {
    
    await page.getByTestId('add-todo').click();
    
    
     await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
     
     
     await page.fill('input[formControlName="title"]', 'Cancelled Todo');
    
    
    await page.click('button:has-text("Cancel")');
    
    
    await expect(page.locator('form')).not.toBeVisible();
    await expect(page.locator('text=Cancelled Todo')).not.toBeVisible();
  });

  test('should cancel todo editing', async ({ page }) => {
    
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('/api/todoitems') && 
      response.request().method() === 'POST' && 
      response.status() === 201
    );
    
    await page.getByTestId('add-todo').click();
    
    
     await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
     
     await page.fill('input[formControlName="title"]', testTodo.title);
    await page.getByTestId('todo-submit').click();
    
    
    await responsePromise;
    
    
    await page.waitForTimeout(2000);
    await expect(page.locator('.todo-item')).toBeVisible();
    
    
    await page.click('.todo-item button:has-text("Edit")');
    
    
     await page.waitForSelector('input[formControlName="title"]', { timeout: 10000 });
     
     
     await page.fill('input[formControlName="title"]', 'Modified Title');
    
    
    await page.click('button:has-text("Cancel")');
    
    
    await expect(page.locator('form')).not.toBeVisible();
    await expect(page.locator(`text=${testTodo.title}`)).toBeVisible();
    await expect(page.locator('text=Modified Title')).not.toBeVisible();
  });
});