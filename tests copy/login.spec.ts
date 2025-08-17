import { test, expect } from '@playwright/test';
import { getExcelData } from '../utils/excelReader';
import { LoginPage } from '../pages/LoginPage'; 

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
      // Expect the login link to be visible.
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
    

test('login to system link', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  // Expect the login link to be visible.
 // await expect(loginPage.loginLink).toBeVisible();
  await expect(loginPage.forgotPasswordLink).toBeVisible();
  //await expect(loginPage.title).toHaveText(loginPage.expectedTitle);  
  //await expect(loginPage.heading).toHaveText(loginPage.expectedHeading);
  await expect(page).toHaveURL(loginPage.expectedUrl);
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.submitButton).toBeVisible();
  await loginPage.login('100LabMumbai', 'Pass@123'); // Replace with actual test credentials
  await expect(loginPage.addNewpatientButton).toBeVisible(); // Verify that the "Add New Patient" button is visible after login
  //await expect(loginPage.logoutButton).toBeVisible();
  await expect(loginPage.patientDashboard).toBeVisible(); // Verify that the patient dashboard link is visible after login
  await expect(page).toHaveURL('http://evaluate.1cell.ai/patient_dashboard'); // Adjust the expected URL after login

  
})

});