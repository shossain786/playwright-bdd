import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { MultiStepCheckoutPage } from '../../pages/ui-components/multi-step-checkout.page'
import checkoutData from '../../data/checkout/checkout.data.json'

When('I fill step 1 with personal details', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.fillStep1(checkoutData.step1)
})

When('I fill step 2 with shipping details', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.fillStep2(checkoutData.step2)
})

When('I fill step 3 with payment details', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.fillStep3(checkoutData.step3)
})

When('I proceed to the next step', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.clickNext()
})

When('I click the back button', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.clickBack()
})

When('I submit the checkout order', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.submitOrder()
})

When('I attempt to proceed from step 1 without filling details', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  await page.clickNext()
})

Then('I should see an order confirmation', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  expect(await page.isConfirmationVisible()).toBe(true)
})

Then('I should see step 1 validation errors', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  expect(await page.hasStep1Errors()).toBe(true)
})

Then('I should be back on step 1', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  expect(await page.isNextButtonVisible()).toBe(true)
})

Then('the step indicator should show step 2 as current', async function (this: CustomWorld) {
  const page = new MultiStepCheckoutPage(this.page)
  expect(await page.isStepIndicatorActive(2)).toBe(true)
})
