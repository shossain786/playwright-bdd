import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class DragDropPage extends BasePage {
  private draggableItems = () => this.page.locator('[data-testid="drag-source-container"] [draggable="true"]')
  private dropZone = () =>
    this.page
      .locator('[class*="drop-zone"],[class*="dropzone"],[id*="drop"],[class*="drop-target"]')
      .first()

  constructor(page: Page) {
    super(page)
  }

  async getDraggableCount(): Promise<number> {
    return this.draggableItems().count()
  }

  async dragFirstItemToDropZone(): Promise<void> {
    const source = this.draggableItems().first()
    const target = this.dropZone()
    await source.dragTo(target)
  }

  async isDropZoneOccupied(): Promise<boolean> {
    return this.helper.isVisible(
      this.dropZone().locator('[draggable="true"]').first(),
      3000
    )
  }

  async isDropZoneVisible(): Promise<boolean> {
    return this.helper.isVisible(this.dropZone())
  }
}
