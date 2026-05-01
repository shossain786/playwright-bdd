import { Page } from '@playwright/test'
import * as path from 'path'
import { BasePage } from '../base.page'

export class FileUploadPage extends BasePage {
  private fileInput = () => this.page.locator('input[type="file"]').first()
  private uploadedFileDisplay = () =>
    this.page
      .locator('[class*="file-name"],[class*="uploaded"],[class*="file-info"],[id*="file"]')
      .first()

  constructor(page: Page) {
    super(page)
  }

  async uploadFile(filename: string): Promise<void> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'uploads', filename)
    await this.fileInput().setInputFiles(filePath)
  }

  async getDisplayedFileName(): Promise<string> {
    return this.helper.getText(this.uploadedFileDisplay())
  }

  async isFileNameDisplayed(filename: string): Promise<boolean> {
    const displayed = await this.getDisplayedFileName()
    return displayed.includes(filename)
  }
}
