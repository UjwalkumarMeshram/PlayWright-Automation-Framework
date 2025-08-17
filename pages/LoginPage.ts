import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly heading: Locator
  readonly title: Locator;
  readonly url: string;
  readonly expectedTitle: string;
  readonly expectedHeading: string;
  readonly expectedUrl: string;
  readonly loginButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly patientDashboard: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly addNewpatientButton: Locator;
  readonly forgotPass: Locator;
  readonly recoverPass : Locator;
  readonly recoverEmail: Locator;
  readonly passNotification: Locator;
  readonly usernameError: Locator;
  readonly passwordError: Locator;
  readonly formError: Locator;


  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Login to System' });
    this.heading = page.getByRole('heading', { name: 'Login to 1Cell.Ai Data Collection System' });
    this.title = page.locator('title'); 
    this.url = 'http://evaluate.1cell.ai/';
    this.expectedTitle = 'OneCell'; // Adjust as necessary
    this.expectedHeading = 'Login to 1Cell.Ai Data Collection System'; // Adjust as necessary
    this.expectedUrl = 'http://evaluate.1cell.ai/login'; // Adjust as necessary
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.usernameInput = page.getByLabel('username');
    this.passwordInput = page.getByLabel('password');
    this.submitButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByRole('alert', { name: 'Error' });
    this.successMessage = page.getByRole('alert', { name: 'Login successful!' });
    this.addNewpatientButton = page.getByRole('link', { name: 'Add New Patient' });
    this.logoutButton = page.getByRole('link', { name: 'Logout' });
    this.patientDashboard = page.getByRole('link', { name: 'Patient Dashboard' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot Password?' });
    this.forgotPass = page.getByRole('link', { name: 'Forgot Password?' }); 
    this.recoverPass = page.getByRole('button', { name: 'Recover Password' });
    this.recoverEmail = page.getByLabel('Email');
    this.passNotification = page.getByText('Your password is:', {exact: false}); // Adjust as necessary
    // Field-level errors (examples, depends on your app's HTML)
    this.usernameError = page.locator('#username ~ .error-message');
    this.passwordError = page.locator('#password ~ .error-message');

    // Global form-level error
    this.formError = page.locator('form.login-form .alert-danger');
  }  

  async navigateToLogin() {
    await this.page.goto(this.url);
    await this.loginLink.click();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }





}





