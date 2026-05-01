import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { FileUploadPage } from '../../pages/advanced/file-upload.page'

When('I upload the file {string}', async function (this: CustomWorld, filename: string) {
  const page = new FileUploadPage(this.page)
  await page.uploadFile(filename)
})

Then('the uploaded file name {string} should be displayed', async function (this: CustomWorld, filename: string) {
  const page = new FileUploadPage(this.page)
  expect(await page.isFileNameDisplayed(filename)).toBe(true)
})
