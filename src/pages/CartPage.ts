import { LoggerHelper } from '../utilities/loggerHelper';
import { ScreenshotHelper } from '../utilities/screenshotHelper';
import { expect,Locator,Page } from '@playwright/test';
export class CartPage
{

cartProducts : Locator;
productsText : Locator;
cart :Locator;
orders : Locator;
checkout : Locator;
page : Page;

    
constructor(page: Page)
{
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");

}

async VerifyProductIsDisplayed(productName:string, testInfo) {
    try {
        LoggerHelper.info(`Verifying product in cart: ${productName}`);
        await this.cartProducts.waitFor();
        const bool =await this.getProductLocator(productName).isVisible();
        LoggerHelper.debug(`Product visibility: ${bool}`);
        expect(bool).toBeTruthy();
        await ScreenshotHelper.takeAndAttach(this.page, 'cart-checkout', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error verifying product in cart: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'cart-checkout-error', testInfo);
        throw error;
    }
}

async Checkout(testInfo) {
    try {
        LoggerHelper.info('Performing checkout');
        await this.checkout.click();
        await ScreenshotHelper.takeAndAttach(this.page, 'cart-checkout', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error during checkout: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'cart-checkout-error', testInfo);
        throw error;
    }
}

 getProductLocator(productName:string)
{
    return  this.page.locator("h3:has-text('"+productName+"')");
}

}
module.exports = {CartPage};