import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { DragDropPage } from '../../pages/advanced/drag-drop.page'

let initialDraggableCount = 0

Given('the draggable area has at least one item', async function (this: CustomWorld) {
  const page = new DragDropPage(this.page)
  initialDraggableCount = await page.getDraggableCount()
  expect(initialDraggableCount).toBeGreaterThanOrEqual(1)
})

When('I drag the first draggable item to the drop zone', async function (this: CustomWorld) {
  const page = new DragDropPage(this.page)
  await page.dragFirstItemToDropZone()
})

Then('the drop zone should contain the dragged item', async function (this: CustomWorld) {
  const page = new DragDropPage(this.page)
  expect(await page.isDropZoneOccupied()).toBe(true)
})

Then('the drag source should maintain its original item count', async function (this: CustomWorld) {
  const page = new DragDropPage(this.page)
  const currentCount = await page.getDraggableCount()
  expect(currentCount).toBe(initialDraggableCount)
})
