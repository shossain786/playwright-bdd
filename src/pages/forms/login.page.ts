import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class LoginPage extends BasePage {
  private usernameInput = () => this.page.getByTestId("username-input")
  private passwordInput = () => this.page.getByTestId("password-input")
  private loginButton = () => this.page.getByTestId("login-submit-btn")
  private rememberMeCheckbox = () => this.page.getByLabel(/remember me/i)
  private successMessage = () => this.page.getByTestId("login-alert")
  private errorMessage = () =>
    this.page.locator('[class*="error"],[class*="alert"],[class*="invalid"]').first()

  constructor(page: Page) {
    super(page)
  }

  async enterUsername(username: string): Promise<void> {
    await this.helper.waitAndFill(this.usernameInput(), username)
  }

  async enterPassword(password: string): Promise<void> {
    await this.helper.waitAndFill(this.passwordInput(), password)
  }

  async clickLogin(): Promise<void> {
    await this.helper.waitAndClick(this.loginButton())
  }

  async checkRememberMe(): Promise<void> {
    await this.rememberMeCheckbox().check()
  }

  async isRememberMeChecked(): Promise<boolean> {
    return this.rememberMeCheckbox().isChecked()
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return this.helper.isVisible(this.successMessage())
  }

  async isErrorMessageVisible(): Promise<boolean> {
    return this.helper.isVisible(this.errorMessage())
  }
}
