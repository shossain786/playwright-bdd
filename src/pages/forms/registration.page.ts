import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class RegistrationPage extends BasePage {
  private firstNameInput = () => this.page.getByTestId('firstname-input')
  private lastNameInput = () => this.page.getByTestId('lastname-input')
  private emailInput = () => this.page.getByTestId('email-input')
  private phoneInput = () => this.page.getByTestId('phone-input')
  private countrySelect = () => this.page.getByTestId('country-select')
  private bioTextarea = () => this.page.getByTestId('bio-textarea')
  private registerButton = () => this.page.getByTestId('register-submit-btn')
  private successMessage = () => this.page.locator('[data-testid="toast-success"]')
  private requiredFieldIndicators = () => this.page.locator('#registrationForm [aria-required="true"]')

  constructor(page: Page) {
    super(page)
  }

  async fillFirstName(value: string): Promise<void> {
    await this.helper.waitAndFill(this.firstNameInput(), value)
  }

  async fillLastName(value: string): Promise<void> {
    await this.helper.waitAndFill(this.lastNameInput(), value)
  }

  async fillEmail(value: string): Promise<void> {
    await this.helper.waitAndFill(this.emailInput(), value)
  }

  async fillPhone(value: string): Promise<void> {
    await this.helper.waitAndFill(this.phoneInput(), value)
  }

  async selectCountry(country: string): Promise<void> {
    await this.countrySelect().selectOption({ label: country })
  }

  async getSelectedCountry(): Promise<string> {
    return this.countrySelect().evaluate((el) => {
      const s = el as any
      return s.options[s.selectedIndex]?.text ?? ''
    })
  }

  async selectGender(gender: string): Promise<void> {
    await this.page.getByLabel(gender, { exact: true }).check()
  }

  async isGenderSelected(gender: string): Promise<boolean> {
    return this.page.getByLabel(gender, { exact: true }).isChecked()
  }

  async selectInterest(interest: string): Promise<void> {
    await this.page.getByLabel(interest, { exact: true }).check()
  }

  async isInterestChecked(interest: string): Promise<boolean> {
    return this.page.getByLabel(interest, { exact: true }).isChecked()
  }

  async fillBio(value: string): Promise<void> {
    await this.helper.waitAndFill(this.bioTextarea(), value)
  }

  async submit(): Promise<void> {
    await this.helper.waitAndClick(this.registerButton())
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return this.helper.isVisible(this.successMessage())
  }

  async hasRequiredFields(): Promise<boolean> {
    return (await this.requiredFieldIndicators().count()) > 0
  }
}
