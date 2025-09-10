import { test as base} from '@playwright/test';
import { CsvHelper } from './csvHelper';
import {LoginPage} from '../pages/LoginPage';
import {DashboardPage} from '../pages/DashboardPage';
import {CartPage} from '../pages/CartPage';
import {OrdersReviewPage} from '../pages/OrdersReviewPage';
import {OrdersHistoryPage} from '../pages/OrdersHistoryPage';

type TestFixtures = {
    loginPage : LoginPage;
    dashboardPage : DashboardPage;
    cartPage : CartPage;
    ordersReviewPage : OrdersReviewPage;
    ordersHistoryPage : OrdersHistoryPage;
    testData: any;

}



export const test = base.extend<TestFixtures>({

    testData: async ({}, use, testInfo) => {
        const testFileName = testInfo.file;
        const csvHelper = new CsvHelper(testFileName);
        const testcaseId = testInfo.title.split(' ')[0];
        const data = csvHelper.getTestDataById(testcaseId);
        await use(data);
    },

    loginPage : async ({page}, use) => {
        await use (new LoginPage(page));
    },

    dashboardPage : async ({page}, use) => {
        await use (new DashboardPage(page));
    },
    cartPage : async ({page}, use) => {
        await use (new CartPage(page));
    },
    ordersReviewPage : async ({page}, use) => {
        await use (new OrdersReviewPage(page));
    },
    ordersHistoryPage : async ({page}, use) => {
        await use (new OrdersHistoryPage(page));
    },
    // excelUtil : async ({}, use) => {
    //     await use (new ExcelDataUtil());
    // },
});