import { test } from '../../playwright/test';
import { StartFreshPage, RequestPage, ResponsePage } from '../../playwright/page-objects';

test('@DEMO tc-001: Can send a GET request for a user by clicking on Send a Request button on Start Fresh page', async ({
  page,
}) => {
  const startFreshPage = new StartFreshPage(page);
  const requestPage = new RequestPage(page);
  const responsePage = new ResponsePage(page);

  await test.step('Given a user opens Insomnia application', async () => {
    test.slow(process.platform === 'darwin' || process.platform === 'win32', 'Slow app start on these platforms');
  });

  await test.step('When click on Send a request button on Start Fresh page', async () => {
    await startFreshPage.clickSendARequest();
  });

  await test.step('And fill a GET request URL using pets API within Insomnia', async () => {
    // Consider using a constant or configuration
    const TEST_API_URL = 'http://127.0.0.1:4010/pets/1';
    await requestPage.fillUrl(TEST_API_URL);
  });

  await test.step('And click on Send', async () => {
    await requestPage.clickSend();
  });

  await test.step('Then the API request is successful', async () => {
    await responsePage.verifySuccessStatus();

    await requestPage.clickPreview();
    await responsePage.verifyResponseBodyContains('"id": "1"');
  });
});
