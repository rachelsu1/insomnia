import { Page, Locator } from '@playwright/test';

/**
 * The request page contains the sections: specify request methods like GET, POST, etc.;URL, and Send button.
 */
export class RequestPage {
  readonly requestPane: Locator;
  readonly urlTextbox: Locator;
  readonly sendButton: Locator;
  readonly previewButton: Locator;

  constructor(page: Page) {
    this.requestPane = page.getByTestId('request-pane');
    this.urlTextbox = this.requestPane.locator('header').getByRole('textbox');
    this.sendButton = this.requestPane.getByRole('button', { name: 'Send' });
    this.previewButton = page.getByRole('button', { name: 'Preview' });
  }

  async fillUrl(url: string) {
    await this.urlTextbox.fill(url);
  }

  async clickSend() {
    await this.sendButton.click();
  }

  async clickPreview() {
    await this.previewButton.click();
  }
}
