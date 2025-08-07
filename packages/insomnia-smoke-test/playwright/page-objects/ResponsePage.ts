import { expect, Page, Locator } from '@playwright/test';

/**
 * The response pane that contains response Status section, preview mode.
 */
export class ResponsePage {
  readonly statusTag: Locator;
  readonly responseBody: Locator;

  constructor(page: Page) {
    this.statusTag = page.locator('[data-testid="response-status-tag"]:visible');
    this.responseBody = page.getByTestId('response-pane');
  }

  async verifySuccessStatus() {
    await expect(this.statusTag).toContainText('200 OK');
  }

  async verifyResponseBodyContains(text: string) {
    await expect(this.responseBody).toContainText(text);
  }
}
