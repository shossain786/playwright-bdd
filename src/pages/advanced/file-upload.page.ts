import { Page } from '@playwright/test'
import * as path from 'path'
import { BasePage } from '../base.page'

export class FileUploadPage extends BasePage {
  private fileInput = () => this.page.locator('input[type="file"]').first()
  private uploadedFileDisplay = () => this.page.locator('[data-testid="file-list"]')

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
    const uploadedFile = this.page.locator('[data-testid="uploaded-file"]').first()
    try {
      await uploadedFile.waitFor({ state: 'visible', timeout: 5000 })
    } catch {
      return false
    }
    const displayed = await this.getDisplayedFileName()
    return displayed.includes(filename)
  }
}
