import { test, expect } from '../fixtures/pageFixtures.js';
import { generateRandomEmail } from '../utils/testHelpers.js';
import usersData from '../data/users.json' assert { type: 'json' };

/**
 * 01_auth.spec.js
 * E2E Authentication Test Suite.
 * 
 * Specs cover user signup, valid login, invalid login error handling, and logout.
 */
test.describe('Authentication & User Lifecycle Specs', () => {

  test('User Registration - Complete Signup Flow', async ({ loginPage, accountPage, page }) => {
    const randomEmail = generateRandomEmail('signup');
    const newUser = {
      ...usersData.validUser,
      email: randomEmail,
    };

    // Step 1: Navigate to Login/Signup page
    await loginPage.goto();
    await expect(loginPage.signupHeading).toBeVisible();

    // Step 2: Enter Name and Email to initiate signup
    await loginPage.initiateSignup(newUser.name, newUser.email);
    await expect(loginPage.accountInfoHeading).toBeVisible();

    // Step 3: Complete registration details form
    await loginPage.completeRegistration(newUser);

    // Step 4: Validate Account Creation Success
    await expect(accountPage.accountCreatedHeading).toBeVisible();
    await expect(accountPage.accountCreatedHeading).toHaveText(/ACCOUNT CREATED!/i);

    // Step 5: Click continue and verify logged in user header
    await accountPage.clickContinue();
    await expect(loginPage.loggedInUserText).toBeVisible();
    await expect(loginPage.loggedInUserText).toContainText(newUser.name);
  });

  test('Invalid Login - Display Error Message on Incorrect Credentials', async ({ loginPage }) => {
    // Step 1: Navigate to Login page
    await loginPage.goto();
    await expect(loginPage.loginHeading).toBeVisible();

    // Step 2: Attempt login with invalid user details
    await loginPage.login(usersData.invalidUser.email, usersData.invalidUser.password);

    // Step 3: Assert error message visibility and text content
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(/Your email or password is incorrect./i);
  });

  test('User Logout - Successful Logout Navigation', async ({ loginPage, accountPage, page }) => {
    const randomEmail = generateRandomEmail('logout_test');
    const newUser = {
      ...usersData.validUser,
      email: randomEmail,
    };

    // Pre-requisite: Create user and log in
    await loginPage.goto();
    await loginPage.initiateSignup(newUser.name, newUser.email);
    await loginPage.completeRegistration(newUser);
    await accountPage.clickContinue();

    // Verify logged in state
    await expect(loginPage.loggedInUserText).toBeVisible();

    // Action: Click Logout
    await loginPage.clickLogout();

    // Assert: User redirected to Login page and Signup/Login link is visible
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.signupLoginLink).toBeVisible();
  });
});
