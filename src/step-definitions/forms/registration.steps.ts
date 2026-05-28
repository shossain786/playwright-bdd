import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { RegistrationPage } from '../../pages/forms/registration.page'
import registrationData from '../../data/forms/registration.data.json'

When('I fill the registration form with valid data', async function (this: CustomWorld) {
  const page = new RegistrationPage(this.page)
  const d = registrationData.valid
  await page.fillFirstName(d.firstName)
  await page.fillLastName(d.lastName)
  await page.fillEmail(d.email)
  await page.fillPhone(d.phone)
  await page.selectCountry(d.country)
  await page.selectGender(d.gender)
  for (const interest of d.interests) {
    await page.selectInterest(interest)
  }
  await page.fillBio(d.bio)
})

When('I view the registration form', async function (this: CustomWorld) {
  await this.page.locator('[data-testid="registration-form"]').waitFor({ state: 'visible' })
})

When('I submit the registration form', async function (this: CustomWorld) {
  const page = new RegistrationPage(this.page)
  await page.submit()
})

When('I submit the registration form without filling required fields', async function (this: CustomWorld) {
  const page = new RegistrationPage(this.page)
  await page.submit()
})

When('I select country {string} from the country dropdown', async function (this: CustomWorld, country: string) {
  const page = new RegistrationPage(this.page)
  await page.selectCountry(country)
})

When('I select gender {string}', async function (this: CustomWorld, gender: string) {
  const page = new RegistrationPage(this.page)
  await page.selectGender(gender)
})

When('I select interests {string} and {string}', async function (this: CustomWorld, interest1: string, interest2: string) {
  const page = new RegistrationPage(this.page)
  await page.selectInterest(interest1)
  await page.selectInterest(interest2)
})

Then('I should see a registration success message', async function (this: CustomWorld) {
  const page = new RegistrationPage(this.page)
  expect(await page.isSuccessMessageVisible()).toBe(true)
})

Then('the registration form should have required field indicators', async function (this: CustomWorld) {
  const page = new RegistrationPage(this.page)
  expect(await page.hasRequiredFields()).toBe(true)
})

Then('{string} should be selected in the country field', async function (this: CustomWorld, country: string) {
  const page = new RegistrationPage(this.page)
  const selected = await page.getSelectedCountry()
  expect(selected).toContain(country)
})

Then('the {string} radio button should be selected', async function (this: CustomWorld, gender: string) {
  const page = new RegistrationPage(this.page)
  expect(await page.isGenderSelected(gender)).toBe(true)
})

Then('the {string} interest should be checked', async function (this: CustomWorld, interest: string) {
  const page = new RegistrationPage(this.page)
  expect(await page.isInterestChecked(interest)).toBe(true)
})
