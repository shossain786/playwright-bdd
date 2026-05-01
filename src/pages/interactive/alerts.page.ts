import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class AlertsPage extends BasePage {
  private showAlertButton = () => this.page.getByRole('button', { name: /show alert/i })
  private showConfirmButton = () => this.page.getByRole('button', { name: /show confirm/i })
  private showPromptButton = () => this.page.getByRole('button', { name: /show prompt/i })
  private showModalButton = () => this.page.getByRole('button', { name: /show modal/i })
  private modalDialog = () => this.page.getByRole('dialog')
  private closeModalButton = () =>
    this.page.getByRole('button', { name: /close|dismiss|×|x/i }).last()
  private resultText = () =>
    this.page
      .locator('[class*="result"],[id*="result"],[class*="output"],[id*="output"]')
      .first()

  constructor(page: Page) {
    super(page)
  }

  async clickShowAlert(): Promise<void> {
    await this.helper.waitAndClick(this.showAlertButton())
  }

  async clickShowConfirm(): Promise<void> {
    await this.helper.waitAndClick(this.showConfirmButton())
  }

  async clickShowPrompt(): Promise<void> {
    await this.helper.waitAndClick(this.showPromptButton())
  }

  async clickShowModal(): Promise<void> {
    await this.helper.waitAndClick(this.showModalButton())
  }

  async isModalVisible(): Promise<boolean> {
    return this.helper.isVisible(this.modalDialog())
  }

  async closeModal(): Promise<void> {
    await this.helper.waitAndClick(this.closeModalButton())
  }

  async isModalHidden(): Promise<boolean> {
    return !(await this.isModalVisible())
  }

  async getResultText(): Promise<string> {
    return this.helper.getText(this.resultText())
  }

  async isResultVisible(): Promise<boolean> {
    return this.helper.isVisible(this.resultText())
  }
}
