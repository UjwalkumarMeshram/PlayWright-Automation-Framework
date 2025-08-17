import { test, expect } from '@playwright/test';
import { getExcelData } from '../utils/excelReader';
import { LoginPage } from '../pages/loginPage'; 

interface LoginData {
  username: string;
  password: string;
}

const testData = getExcelData('test-data/testdaata.xlsx', 'login') as LoginData[];

// This test checks the login functionality of the 1Cell.Ai Data Collection System.
test.describe('Login Page Tests', () => {
  for (const data of testData) {
    test(`login with username: ${data.username}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigateToLogin();
      await expect(loginPage.forgotPasswordLink).toBeVisible();
      await expect(page).toHaveURL(loginPage.expectedUrl);
      await expect(loginPage.loginButton).toBeVisible();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.submitButton).toBeVisible();

      // Perform login with data from Excel
      await loginPage.login(data.username, data.password);
      
      // Verify successful login
      await expect(loginPage.addNewpatientButton).toBeVisible(); // Verify that the "Add New Patient" button is visible after login
      await expect(loginPage.patientDashboard).toBeVisible(); // Verify that the patient dashboard link is visible after login
      await expect(page).toHaveURL('http://evaluate.1cell.ai/patient_dashboard'); // Adjust the expected URL after login
    });
  }

   // 🔹 Separate test for empty fields
  test('should show validation error when fields are empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.loginButton.click();

    const usernameMessage = await loginPage.usernameInput.evaluate(
      (input: HTMLInputElement) => input.validationMessage
    );
    const passwordMessage = await loginPage.passwordInput.evaluate(
      (input: HTMLInputElement) => input.validationMessage
    );

    await expect(usernameMessage).toContain('fill out');
    await expect(passwordMessage).toContain('fill out');
  });
    

test('Forgot Password verification:', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await expect(loginPage.forgotPasswordLink).toBeVisible();
  await loginPage.forgotPasswordLink.click();
  await expect(page).toHaveURL('http://evaluate.1cell.ai/forgot_password'); // Adjust the expected URL for forgot password
  await expect(loginPage.recoverEmail).toBeVisible();
  await loginPage.recoverEmail.fill('testuser1@gmail.com');
  await expect(loginPage.recoverPass).toBeVisible();
  await loginPage.recoverPass.click();
  await expect(loginPage.passNotification).toBeVisible();
  await expect(loginPage.passNotification).toContainText('Your password is:'); // Adjust
});


  
  test.afterAll(async ({ browser }) => {
    const context = await browser.newContext();
    await context.close(); // Properly closes the browser context
    await browser.close(); // Close the browser after all tests
  });
});




