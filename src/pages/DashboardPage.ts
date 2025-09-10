import { LoggerHelper } from '../utilities/loggerHelper';
import { ScreenshotHelper } from '../utilities/screenshotHelper';
import { Locator,Page } from '@playwright/test';

export class DashboardPage
{

    products : Locator;
    productsText : Locator;
    cart :Locator;
    orders : Locator;

    page : Page;

constructor(page:Page)
{
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");

}

async searchProductAddCart(productName:string, testInfo) {
    try {
        LoggerHelper.info(`Searching and adding product to cart: ${productName}`);
        const titles= await this.productsText.allTextContents();
        LoggerHelper.debug(`Product titles found: ${JSON.stringify(titles)}`);
        const count = await this.products.count();
        for(let i =0; i < count; ++i) {
            if(await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                LoggerHelper.info(`Product added to cart: ${productName}`);
                break;
            }
        }
        await ScreenshotHelper.takeAndAttach(this.page, 'add-to-cart', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error adding product to cart: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'add-to-cart-error', testInfo);
        throw error;
    }
}

async navigateToOrders(testInfo) {
    try {
        LoggerHelper.info('Navigating to Orders page');
        await this.orders.click();
        await ScreenshotHelper.takeAndAttach(this.page, 'navigate-to-orders', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error navigating to Orders page: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'navigate-to-orders-error', testInfo);
        throw error;
    }
}


async navigateToCart(testInfo) {
    try {
        LoggerHelper.info('Navigating to Cart page');
        await this.cart.click();
        await ScreenshotHelper.takeAndAttach(this.page, 'navigate-to-cart', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error navigating to Cart page: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'navigate-to-cart-error', testInfo);
        throw error;
    }
}

}