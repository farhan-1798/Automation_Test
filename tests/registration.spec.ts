import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import dotenv from 'dotenv';

test('Registration First Page', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);

  await home.openHomePage();
  await home.clickSignupLogin();

  });

  // Registration second phase
  test('Registration Second Page', async ({ page }) => {
  await page.goto('https://automationexercise.com');
  await page.getByRole('heading', { name: 'New User Signup!' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').click();
  await page.getByRole('button', { name: 'Signup' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Farhan Naser');
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('farhan.naser@yopmail.com');
  await page.getByRole('button', { name: 'Signup' }).click();
  await page.getByText('Mrs.').click();
  await page.getByText('Mr.').click();
  await page.getByText('Title').click();
  await page.getByText('Name *', { exact: true }).click();
  await page.getByText('Email *').click();
  await page.getByText('Email *').click();
  await page.locator('div').filter({ hasText: 'Password *' }).nth(4).click();
  await page.getByText('Date of Birth').click();
  await page.locator('.col-xs-4').first().click();
  await page.locator('.form-group > .row > div:nth-child(2)').click();
  await page.locator('div').filter({ hasText: 'Enter Account Information' }).nth(1).click();
  await page.getByText('Receive special offers from').click();
  await page.getByText('Address Information').click();
  await page.getByRole('textbox', { name: 'First name *' }).click();
  await page.getByRole('textbox', { name: 'Last name *' }).click();
  await page.getByRole('textbox', { name: 'Company', exact: true }).click();
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).click();
  await page.getByRole('textbox', { name: 'Address 2' }).click();
  await page.getByRole('textbox', { name: 'State *' }).click();
  await page.getByRole('textbox', { name: 'City * Zipcode *' }).click();
  await page.locator('#zipcode').click();
  await page.getByRole('textbox', { name: 'Mobile Number *' }).click();
  await page.getByRole('button', { name: 'Create Account' }).click();
  await page.locator('div').filter({ hasText: 'Enter Account Information' }).nth(1).click();
  await page.locator('#days').selectOption('9');
  await page.locator('#months').selectOption('7');
  await page.locator('#years').selectOption('1998');
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
  await page.getByRole('textbox', { name: 'First name *' }).click();
  await page.getByRole('textbox', { name: 'First name *' }).fill('Farhan');
  await page.getByRole('textbox', { name: 'Last name *' }).click();
  await page.getByRole('textbox', { name: 'Last name *' }).fill('Naser');
  await page.getByRole('textbox', { name: 'Company', exact: true }).click();
  await page.getByRole('textbox', { name: 'Company', exact: true }).fill('Brain Station-23 PLC');
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).click();
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('1 Mohakhali C/A');
  await page.getByRole('textbox', { name: 'State *' }).click();
  await page.getByRole('textbox', { name: 'State *' }).fill('Dhaka');
  await page.getByRole('textbox', { name: 'City * Zipcode *' }).click();
  await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('Dhaka');
  await page.locator('#zipcode').click();
  await page.locator('#zipcode').fill('1216');
  await page.getByRole('textbox', { name: 'Mobile Number *' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('01727031073');
  await page.getByRole('button', { name: 'Create Account' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).fill('Qa.bs@123');
  await page.locator('div').filter({ hasText: 'Enter Account Information' }).nth(1).click();
  await page.getByRole('button', { name: 'Create Account' }).click();
  await page.goto('https://automationexercise.com/account_created');
  await page.getByText('Congratulations! Your new').click();
  await page.getByText('Account Created!').click();
  await page.getByText('You can now take advantage of').click();
  await page.getByRole('link', { name: 'Continue' }).click();
 });


