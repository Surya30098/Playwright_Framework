import { test } from '../utilities/fixtureHelper';
import { expect } from '@playwright/test';

test.describe('E2E Functional Tests @regression', () => {

  test.beforeAll(async () => {
    // Global setup before all tests in this suite
    console.log('Starting E2E Functional Tests');
  });

  test.afterAll(async () => {
    // Global teardown after all tests in this suite
    console.log('Completed E2E Functional Tests');
  });

  test.beforeEach(async ({ page }, testInfo) => {
    // Setup before each test
    console.log(`Starting test: ${testInfo.title}`);
    // // Network logging
    // const networkLogs: string[] = [];
    // page.on('request', request => {
    //   networkLogs.push(`Request: ${request.method()} ${request.url()}`);
    // });
    // page.on('response', response => {
    //   networkLogs.push(`Response: ${response.status()} ${response.url()}`);
    // });
    // page.on('requestfailed', request => {
    //   networkLogs.push(`Request failed: ${request.url()}`);
    // });
    // // Attach network logs after test
    // testInfo.attach('network-logs', { body: networkLogs.join('\n'), contentType: 'text/plain' });
  });

  test.afterEach(async ({}, testInfo) => {
    // Teardown after each test
    console.log(`Finished test: ${testInfo.title}`);
  });

  test.describe('Smoke Suite @smoke', () => {
    test('TC001 - Complete E2E flow @critical', async ({ loginPage, dashboardPage, cartPage, ordersReviewPage, ordersHistoryPage, testData }, testInfo) => {
      testInfo.annotations.push({ type: 'tag', description: 'smoke' });
      testInfo.annotations.push({ type: 'tag', description: 'critical' });
      // ...existing code...
      await test.step('Go to login page', async () => {
        await loginPage.goTo(test.info());
      });
      await test.step('Login to application', async () => {
        await loginPage.validLogin(testData.username, testData.password,test.info());
      });
      await test.step('Add product to cart', async () => {
        await dashboardPage.searchProductAddCart(testData.productName,test.info());
        await dashboardPage.navigateToCart(test.info());
      });
      await test.step('Verify product in cart and checkout', async () => {
        await cartPage.VerifyProductIsDisplayed(testData.productName,test.info());
        await cartPage.Checkout(test.info());
      });
      await test.step('Review order and submit', async () => {
        await ordersReviewPage.searchCountryAndSelect(testData.countryCode, testData.countryName,test.info());
        const orderId = await ordersReviewPage.SubmitAndGetOrderId(test.info());
        await dashboardPage.navigateToOrders(test.info());
        await test.step('Verify order in history', async () => {
          await ordersHistoryPage.searchOrderAndSelect(orderId,test.info());
          const historyOrderId = await ordersHistoryPage.getOrderId();
          expect(orderId && historyOrderId && orderId.includes(historyOrderId)).toBeTruthy();
        });
      });
    });
  });

  test.describe('Login Suite @smoke', () => {
    test('TC002 - Login only @smoke', async ({ loginPage, testData }, testInfo) => {
      testInfo.annotations.push({ type: 'tag', description: 'smoke' });
      // ...existing code...
      await test.step('Go to login page', async () => {
        await loginPage.goTo(test.info());
      });
      await test.step('Login to application', async () => {
        await loginPage.validLogin(testData.username, testData.password, test.info());
      });
    });
  });

  test.describe('Cart Suite @regression', () => {
    test('TC003 - Add product to cart @regression', async ({ loginPage, dashboardPage, testData }, testInfo) => {
      testInfo.annotations.push({ type: 'tag', description: 'regression' });
      // ...existing code...
      await test.step('Go to login page', async () => {
        await loginPage.goTo(test.info());
      });
      await test.step('Login to application', async () => {
        await loginPage.validLogin(testData.username, testData.password, test.info());
      });
      await test.step('Add product to cart', async () => {
        await dashboardPage.searchProductAddCart(testData.productName, test.info());
        await dashboardPage.navigateToCart(test.info());
      });
    });
  });

  test.describe('Checkout Suite @regression', () => {
    test('TC004 - Checkout flow @regression', async ({  loginPage, dashboardPage, cartPage, ordersReviewPage, testData }, testInfo) => {
      testInfo.annotations.push({ type: 'tag', description: 'regression' });
      // ...existing code...
      await test.step('Go to login page', async () => {
        await loginPage.goTo(test.info());
      });
      await test.step('Login to application', async () => {
        await loginPage.validLogin(testData.username, testData.password, test.info());
      });
      await test.step('Add product to cart', async () => {
        await dashboardPage.searchProductAddCart(testData.productName, test.info());
        await dashboardPage.navigateToCart(test.info());
      });
      await test.step('Verify product in cart and checkout', async () => {
        await cartPage.VerifyProductIsDisplayed(testData.productName, test.info());
        await cartPage.Checkout(test.info());
      });
      await test.step('Review order and submit', async () => {
        await ordersReviewPage.searchCountryAndSelect(testData.countryCode , testData.countryName, test.info());
        const orderId = await ordersReviewPage.SubmitAndGetOrderId(test.info());
      });
    });
  });

});

test.describe('E2E Functional Tests', () => {

  // TC001 - Complete E2E flow
  test('TC001 - Complete E2E flow', async ({ loginPage, dashboardPage, cartPage, ordersReviewPage, ordersHistoryPage, testData }) => {
  await test.step('Go to login page', async () => {
    await loginPage.goTo(test.info());
  });
  await test.step('Login to application', async () => {
    await loginPage.validLogin(testData.username, testData.password,test.info());
  });
  await test.step('Add product to cart', async () => {
    await dashboardPage.searchProductAddCart(testData.productName,test.info());
    await dashboardPage.navigateToCart(test.info());
  });
  await test.step('Verify product in cart and checkout', async () => {
    await cartPage.VerifyProductIsDisplayed(testData.productName,test.info());
    await cartPage.Checkout(test.info());
  });
  await test.step('Review order and submit', async () => {
    await ordersReviewPage.searchCountryAndSelect(testData.countryCode, testData.countryName,test.info());
    const orderId = await ordersReviewPage.SubmitAndGetOrderId(test.info());
    await dashboardPage.navigateToOrders(test.info());
    await test.step('Verify order in history', async () => {
      await ordersHistoryPage.searchOrderAndSelect(orderId,test.info());
      const historyOrderId = await ordersHistoryPage.getOrderId();
      expect(orderId && historyOrderId && orderId.includes(historyOrderId)).toBeTruthy();
    });
  });
});

  // TC002 - Login only
  test('TC002 - Login only', async ({ loginPage, testData }) => {
  await test.step('Go to login page', async () => {
    await loginPage.goTo(test.info());
  });
  await test.step('Login to application', async () => {
    await loginPage.validLogin(testData.username, testData.password, test.info());
  });
});

  // TC003 - Add product to cart
  test('TC003 - Add product to cart', async ({ loginPage, dashboardPage, testData }) => {
  await test.step('Go to login page', async () => {
    await loginPage.goTo(test.info());
  });
  await test.step('Login to application', async () => {
    await loginPage.validLogin(testData.username, testData.password, test.info());
  });
  await test.step('Add product to cart', async () => {
    await dashboardPage.searchProductAddCart(testData.productName, test.info());
    await dashboardPage.navigateToCart(test.info());
  });
});

  // TC004 - Checkout flow
  test('TC004 - Checkout flow', async ({  loginPage, dashboardPage, cartPage, ordersReviewPage, testData }) => {
  await test.step('Go to login page', async () => {
    await loginPage.goTo(test.info());
  });
  await test.step('Login to application', async () => {
    await loginPage.validLogin(testData.username, testData.password, test.info());
  });
  await test.step('Add product to cart', async () => {
    await dashboardPage.searchProductAddCart(testData.productName, test.info());
    await dashboardPage.navigateToCart(test.info());
  });
  await test.step('Verify product in cart and checkout', async () => {
    await cartPage.VerifyProductIsDisplayed(testData.productName, test.info());
    await cartPage.Checkout(test.info());
  });
  await test.step('Review order and submit', async () => {
    await ordersReviewPage.searchCountryAndSelect(testData.countryCode , testData.countryName, test.info());
    const orderId = await ordersReviewPage.SubmitAndGetOrderId(test.info());
  });
  });

});

 

 



 

