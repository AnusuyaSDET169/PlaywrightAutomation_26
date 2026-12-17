const { test, expect } = require('@playwright/test');
const constants = require('node:constants');
const { POManager } = require('../pageObjects/POManager');
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestdata.json')));

 for (const data of dataset)
{
test(`OnlineShoppingwithValidLogin ${data.productName} - ${data.username}`, async ({ page }) =>
   {
   //LoginPage
   //  const username="anus@gmail.com";
   //  const password="Vinod123";
   //  const productName="ZARA COAT 3";
   
      
   const expectedprodName = page.locator("h3:has-text('ZARA COAT 3')");
   const pomanager = new POManager(page);

   const loginPage = pomanager.getLoginPage();
   await loginPage.goto();
   await loginPage.pageloading();
   await loginPage.validlogin(data.username,data.password);
   //console.log(await page.title());    
   //await expect(page).toHaveTitle("Let's Shop");

   //selct required product in list-ProductsPage
   await page.pause();

   const productPage = pomanager.getProductPage();
   await productPage.dashboardpageloading();
   await productPage.selectProduct(data.productName);
   await productPage.clickcart();

   //Chekc your selected product in View Cart and Assert  
   //await page.pause();
   const gocartPage = pomanager.getGocartPage();
   await expect(expectedprodName).toBeVisible();
   await gocartPage.viewcart();
   await gocartPage.clickcheckout();


   //Enter the payment details and Handle Dynamic Dropdown

   //await page .locator(".payment__title").first().waitFor();
   //await page.getByLabel("Name on Card ").fill("Anusuya");
   //await page.locator("[name='coupon']").fill("rahulshettyacademy");
   //await page.locator("button[type='submit']").waitForLoadState('networkidle');
   //await page.locator("button[type='submit']").click();
   //const AppliedCoupon=await page.locator("p[style*='color']").textContent();
   //expect(AppliedCoupon).toBeTruthy();

   //payment page
   const payerinfoPage = pomanager.getpaymentPage();
   await expect(payerinfoPage.payername).toHaveText(data.username);
   await payerinfoPage.enterpayerDetails();
   await payerinfoPage.clickPlaceOrder();

   await page.pause();

   //Order Placed page with Order ID
   const ordersPage = pomanager.getorderPage();
   await ordersPage.verifyOrderDetails();
   await expect(await ordersPage.thanksOrderTag.textContent()).toContain(" Thankyou for the order. ");
   const OrderId = await ordersPage.getOrderedId();

   //orders history Tab and look for order id and view the product details
   const ordersHistory = pomanager.getorderHistory();
   await ordersHistory.ordersloadState();
   await ordersHistory.ViewOrdersHistory(OrderId);
   const OrderedId = await ordersHistory.OId.textContent();
   await expect(OrderId.includes(OrderedId)).toBeTruthy();

});
 }
