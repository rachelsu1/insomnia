import { Page, Locator } from '@playwright/test';

/**
 * The main content page for a new project.
 * It contains welcoming words, and the actions to Send a request, Create document, Import.
 */
export class StartFreshPage {
  readonly sendARequestButton: Locator;

  constructor(page: Page) {
    /**
     * Locates the "Send a request" button.
     * Note: The actual button text is "Create request collection" in the DOM.
     */
    this.sendARequestButton = page.getByRole('button', { name: 'Create request collection' });
  }

  async clickSendARequest() {
    await this.sendARequestButton.click();
  }
}
