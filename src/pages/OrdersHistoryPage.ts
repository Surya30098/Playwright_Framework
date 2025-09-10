import { LoggerHelper } from '../utilities/loggerHelper';
import { ScreenshotHelper } from '../utilities/screenshotHelper';
import { Locator,Page } from '@playwright/test';
export class OrdersHistoryPage
{
    orderdIdDetails : Locator;
    rows :Locator;
    ordersTable : Locator;
    page : Page;
constructor(page:Page)
{
    this.page = page;
this.ordersTable = page.locator("tbody");
this.rows = page.locator("tbody tr");
this.orderdIdDetails =page.locator(".col-text");
}
async searchOrderAndSelect(orderId:any, testInfo) {
    try {
        LoggerHelper.info(`Searching for order ID in history: ${orderId}`);
        await this.ordersTable.waitFor();
        for(let i =0; i<await this.rows.count(); ++i) {
            const rowOrderId =await this.rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await this.rows.nth(i).locator("button").first().click();
                LoggerHelper.info(`Order found and selected: ${rowOrderId}`);
                break;
            }
        }
        await ScreenshotHelper.takeAndAttach(this.page, 'order-history', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error searching order in history: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'order-history-error', testInfo);
        throw error;
    }
}

async getOrderId()
{
    return await this.orderdIdDetails.textContent();
}

}
