import { BasePage } from './BasePage.js';

/**
 * LoginPage.js
 * Page Object for Login & Signup pages (/login, /signup).
 * 
 * Handles login credentials entry, new user registration initialization,
 * account details form filling, and error message validations.
 */
export class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Section Headings
    this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
    this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });
    this.accountInfoHeading = page.getByRole('heading', { name: 'Enter Account Information' });

    // Login Form Locators
    this.loginForm = page.locator('form[action="/login"]');
    this.loginEmailInput = this.loginForm.getByPlaceholder('Email Address');
    this.loginPasswordInput = this.loginForm.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('form[action="/login"] p');

    // Signup Form Locators
    this.signupForm = page.locator('form[action="/signup"]');
    this.signupNameInput = page.getByPlaceholder('Name');
    this.signupEmailInput = this.signupForm.getByPlaceholder('Email Address');
    this.signupButton = page.getByRole('button', { name: 'Signup' });

    // Detailed Signup Form Locators (/signup page)
    this.genderMrRadio = page.locator('#id_gender1');
    this.genderMrsRadio = page.locator('#id_gender2');
    this.passwordInput = page.locator('#password');
    this.daysSelect = page.locator('#days');
    this.monthsSelect = page.locator('#months');
    this.yearsSelect = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');

    // Address Information Locators
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.address1Input = page.locator('#address1');
    this.address2Input = page.locator('#address2');
    this.countrySelect = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
  }

  /**
   * Navigates directly to the login page.
   */
  async goto() {
    await this.navigateTo('/login');
  }

  /**
   * Fills and submits login form.
   * @param {string} email 
   * @param {string} password 
   */
  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Initiates signup by filling name & email on login page.
   * @param {string} name 
   * @param {string} email 
   */
  async initiateSignup(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  /**
   * Fills complete user registration form after initiating signup.
   * @param {Object} userDetails 
   */
  async completeRegistration(userDetails) {
    if (userDetails.title === 'Mr') {
      await this.genderMrRadio.check();
    } else {
      await this.genderMrsRadio.check();
    }

    await this.passwordInput.fill(userDetails.password);
    if (userDetails.day) await this.daysSelect.selectOption(userDetails.day);
    if (userDetails.month) await this.monthsSelect.selectOption(userDetails.month);
    if (userDetails.year) await this.yearsSelect.selectOption(userDetails.year);

    await this.newsletterCheckbox.check();
    await this.specialOffersCheckbox.check();

    await this.firstNameInput.fill(userDetails.firstName);
    await this.lastNameInput.fill(userDetails.lastName);
    if (userDetails.company) await this.companyInput.fill(userDetails.company);
    await this.address1Input.fill(userDetails.address1);
    if (userDetails.address2) await this.address2Input.fill(userDetails.address2);
    if (userDetails.country) await this.countrySelect.selectOption(userDetails.country);
    await this.stateInput.fill(userDetails.state);
    await this.cityInput.fill(userDetails.city);
    await this.zipcodeInput.fill(userDetails.zipcode);
    await this.mobileNumberInput.fill(userDetails.mobileNumber);

    await this.createAccountButton.click();
  }

  /**
   * Gets error message text on invalid login attempt.
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}
