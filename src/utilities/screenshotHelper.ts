import { Page, TestInfo } from '@playwright/test';

export class ScreenshotHelper {
  static async takeAndAttach(page: Page, name: string, testInfo: TestInfo) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotName = `${name}-${timestamp}.png`;
    const screenshot = await page.screenshot();
    await testInfo.attach(screenshotName, { body: screenshot, contentType: 'image/png' });
  }
}
