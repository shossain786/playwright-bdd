import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { LoginPage } from '../../pages/forms/login.page'

When('I enter username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  const page = new LoginPage(this.page)
  await page.enterUsername(username)
  await page.enterPassword(password)
})

When('I click the login button', async function (this: CustomWorld) {
  const page = new LoginPage(this.page)
  await page.clickLogin()
})

When('I click the login button without entering credentials', async function (this: CustomWorld) {
  const page = new LoginPage(this.page)
  await page.clickLogin()
})

When('I check the {string} checkbox', async function (this: CustomWorld, label: string) {
  const page = new LoginPage(this.page)
  if (/remember me/i.test(label)) await page.checkRememberMe()
})

Then('I should see a login success message', async function (this: CustomWorld) {
  const page = new LoginPage(this.page)
  expect(await page.isSuccessMessageVisible()).toBe(true)
})

Then('I should see a login validation error', async function (this: CustomWorld) {
  const page = new LoginPage(this.page)
  expect(await page.isErrorMessageVisible()).toBe(true)
})

Then('I should see a login error message', async function (this: CustomWorld) {
  const page = new LoginPage(this.page)
  expect(await page.isErrorMessageVisible()).toBe(true)
})

Then('the {string} checkbox should be checked', async function (this: CustomWorld, label: string) {
  const page = new LoginPage(this.page)
  if (/remember me/i.test(label)) expect(await page.isRememberMeChecked()).toBe(true)
})

Then('I should see a login {string}', async function (this: CustomWorld, outcome: string) {
  const page = new LoginPage(this.page)
  if (outcome === 'success') {
    expect(await page.isSuccessMessageVisible()).toBe(true)
  } else {
    expect(await page.isErrorMessageVisible()).toBe(true)
  }
})
