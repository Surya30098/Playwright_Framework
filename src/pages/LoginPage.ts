import { LoggerHelper } from '../utilities/loggerHelper';
import { EnvHelper } from '../utilities/envHelper';
import { Locator,Page } from '@playwright/test';
import { ScreenshotHelper } from '../utilities/screenshotHelper';


export class LoginPage {
    signInbutton : Locator;
    userName :Locator;
    password : Locator;
    page : Page;

constructor(page:Page)
{
    this.page = page;
    this.signInbutton= page.locator("[value='Login']");
    this.userName = page.locator("#userEmail");
    this.password = page.locator("#userPassword");

}

async goTo(testInfo) {
    try {
        LoggerHelper.info('Navigating to login page');
        await this.page.goto(EnvHelper.getEnvUrl());
        await this.page.waitForLoadState('networkidle');
        LoggerHelper.info('Login page loaded');
        await ScreenshotHelper.takeAndAttach(this.page, 'login-page', testInfo);
    } catch (error) {
        LoggerHelper.error(`Error navigating to login page: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'login-page-error', testInfo);
        throw error;
    }
}

async validLogin(username:string, password:string, testInfo) {
    try {
        LoggerHelper.info(`Attempting login for user: ${username}`);
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await this.page.waitForLoadState('networkidle');
        LoggerHelper.info('Login successful');
        await ScreenshotHelper.takeAndAttach(this.page, 'login-success', testInfo);
    } catch (error) {
        LoggerHelper.error(`Login failed for user ${username}: ${error}`);
        await ScreenshotHelper.takeAndAttach(this.page, 'login-error', testInfo);
        throw error;
    }
}

}