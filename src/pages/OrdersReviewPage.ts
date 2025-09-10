import { LoggerHelper } from '../utilities/loggerHelper';
import { ScreenshotHelper } from '../utilities/screenshotHelper';
import { expect,Locator,Page} from '@playwright/test';


export class OrdersReviewPage
{

    country : Locator;
    dropdown :Locator;
    emailId : Locator;
    page : Page;
    submit : Locator;
    orderConfirmationText :Locator;
    orderId : Locator;
constructor(page:Page)
{
this.page = page;
this.country = page.locator("[placeholder*='Country']");
this.dropdown = page.locator(".ta-results");
this.emailId = page.locator(".user__name [type='text']").first();
this.submit =  page.locator(".action__submit");
this.orderConfirmationText = page.locator(".hero-primary");
this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");

}
async searchCountryAndSelect(countryCode:string, countryName:string, testInfo) {
    try {
        LoggerHelper.info(`Selecting country: ${countryName} (${countryCode})`);
    await this.country.pressSequentially(countryCode);
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for(let i =0;i< optionsCount; ++i) {
            let text:any;
            text =  await this.dropdown.locator("button").nth(i).textContent();
            if(text.trim() === countryName) {
                await this.dropdown.locator("button").nth(i).click();
                LoggerHelper.info(`Country selected: ${countryName}`);
                break;
            }
        }
        await ScreenshotHelper.takeAndAttach(this.page, 'order-review', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error selecting country: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'order-review-error', testInfo);
        throw error;
    }
}

async VerifyEmailId(username:string)
{
    await expect(this.emailId).toHaveText(username);
}

async SubmitAndGetOrderId(testInfo) {
    try {
        LoggerHelper.info('Submitting order');
        await this.submit.click();
    // Use orderConfirmationMsg from testData for flexibility
    await expect(this.orderConfirmationText).toHaveText(testInfo.orderConfirmationMsg || " Thankyou for the order. ");
        await ScreenshotHelper.takeAndAttach(this.page, 'order-review', testInfo);
        const orderId = await this.orderId.textContent();
        LoggerHelper.info(`Order submitted. Order ID: ${orderId}`);
        return orderId;
    } catch (error) {
        LoggerHelper.error(`Error submitting order: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'order-review-error', testInfo);
        throw error;
    }
}
}
   