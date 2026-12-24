const {Given, When, Then}=require('@cucumber/cucumber');
const { POManager } = require('../pageObjects/POManager');
const {  expect } = require('@playwright/test');
const {chromium } = require('@playwright/test');
const constants = require('node:constants');


Given('Login to Shopping site with {string} and {string}',{timeout:100*1000},async function(username, password) {
   this.username = username;
   this.browser=await chromium.launch({ headless:false });
   this.context=await this.browser.newContext();
   this.page=await this.context.newPage();
   this.pomanager  = new POManager(this.page);
   this.loginPage = this.pomanager.getLoginPage();
   await this.loginPage.goto();
   await this.loginPage.pageloading();
   await this.loginPage.validlogin(username,password);
});

When('Select the required product {string}', { timeout: 100000 },async function (productName) {
  // await page.pause();
   this.productPage  = this.pomanager.getProductPage();
   await this.productPage.dashboardpageloading();
   await this.productPage.selectProduct(productName);
   await this.productPage.clickcart();
  
   
});


Then('Verify if selected product', async function () {
  // const expectedprodName = page.locator("h3:has-text('ZARA COAT 3')");
 //Chekc your selected product in View Cart and Assert  
      this.gocartPage =this.pomanager.getGocartPage();
      await expect( this.gocartPage.expectedprodName).toBeVisible();
      await this.gocartPage.viewcart();
      await this.gocartPage.clickcheckout();
 
});


When('Enter the payment info', async function () {
 //payment page
   this.payerinfoPage =this.pomanager.getpaymentPage();
   await expect(this.payerinfoPage.payername).toHaveText(this.username);
   await this.payerinfoPage.enterpayerDetails();
   await this.payerinfoPage.clickPlaceOrder();

  // await page.pause();
});


Then('Validate OrderPlaced with id', async function () {
    //Order Placed page with Order ID
       this.ordersPage = this.pomanager.getorderPage();
       await this.ordersPage.verifyOrderDetails();
       await expect(await this.ordersPage.thanksOrderTag.textContent()).toContain(" Thankyou for the order. ");
       const OrderId = await this.ordersPage.getOrderedId();
 //orders history Tab and look for order id and view the product details
    this.ordersHistory = this.pomanager.getorderHistory();
    await this.ordersHistory.ordersloadState();
    await this.ordersHistory.ViewOrdersHistory(OrderId);
    const OrderedId = await this.ordersHistory.OId.textContent();
    await expect(OrderId.includes(OrderedId)).toBeTruthy();
 
});

Then('Verify the message displayed', async function () {
  const incorrectloginmessage=await this.loginPage.verifyinvalidmessage();
  await expect(incorrectloginmessage.trim()).toContain('Incorrect email or password');

});
