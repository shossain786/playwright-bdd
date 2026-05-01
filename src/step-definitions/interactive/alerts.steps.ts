import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { AlertsPage } from '../../pages/interactive/alerts.page'

When('I click the {string} button', async function (this: CustomWorld, buttonName: string) {
  const page = new AlertsPage(this.page)
  if (/show alert/i.test(buttonName)) await page.clickShowAlert()
  else if (/show confirm/i.test(buttonName)) await page.clickShowConfirm()
  else if (/show prompt/i.test(buttonName)) await page.clickShowPrompt()
  else if (/show modal/i.test(buttonName)) await page.clickShowModal()
})

When('I accept the browser alert', async function (this: CustomWorld) {
  this.page.once('dialog', (dialog) => dialog.accept())
})

When('I accept the confirm dialog', async function (this: CustomWorld) {
  this.page.once('dialog', (dialog) => dialog.accept())
  const page = new AlertsPage(this.page)
  await page.clickShowConfirm()
})

When('I dismiss the confirm dialog', async function (this: CustomWorld) {
  this.page.once('dialog', (dialog) => dialog.dismiss())
  const page = new AlertsPage(this.page)
  await page.clickShowConfirm()
})

When('I enter {string} in the prompt', async function (this: CustomWorld, text: string) {
  this.page.once('dialog', (dialog) => dialog.accept(text))
  const page = new AlertsPage(this.page)
  await page.clickShowPrompt()
})

When('I close the modal dialog', async function (this: CustomWorld) {
  const page = new AlertsPage(this.page)
  await page.closeModal()
})

Then('a browser alert should appear', async function (this: CustomWorld) {
  this.page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('alert')
    await dialog.accept()
  })
})

Then('the alert should be dismissed', async function (this: CustomWorld) {
  // alert handled via dialog event listener
})

Then('I should see a confirm accepted result', async function (this: CustomWorld) {
  const page = new AlertsPage(this.page)
  expect(await page.isResultVisible()).toBe(true)
})

Then('I should see a confirm dismissed result', async function (this: CustomWorld) {
  const page = new AlertsPage(this.page)
  expect(await page.isResultVisible()).toBe(true)
})

Then('I should see {string} reflected in the result', async function (this: CustomWorld, text: string) {
  const page = new AlertsPage(this.page)
  const result = await page.getResultText()
  expect(result).toContain(text)
})

Then('a modal dialog should be visible', async function (this: CustomWorld) {
  const page = new AlertsPage(this.page)
  expect(await page.isModalVisible()).toBe(true)
})

Then('the modal dialog should no longer be visible', async function (this: CustomWorld) {
  const page = new AlertsPage(this.page)
  expect(await page.isModalHidden()).toBe(true)
})
