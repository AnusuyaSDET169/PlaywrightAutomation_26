const { test,expect } = require('@playwright/test');
const constants = require('node:constants');

test('First Testcase ',async({page})=>
    {  
 await page.goto("https://www.google.com/maps");
   console.log(await page.title());
await expect(page).toHaveTitle('Google Maps');
});

test('login testcase',async({page})=>
    {  
       await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
       console.log(await page.title());
       await expect(page).toHaveTitle(/Practise/);
       await page.locator('#username').fill("anu0904@gmail.com");
       await page.locator('#password').fill("Yara@533");
       await page.locator('#signInBtn').click();
       console.log(await page.locator("[style*='block']").textContent());
       await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    });

    test('login with credentials',async({page})=>
    {
       await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
       await page.locator("[id='userEmail']").fill("anus@gmail.com");
       await page.locator("#userPassword").fill("Vinod123");
       await page.locator("#login").click();
       console.log(await page.title());    
       await expect(page).toHaveTitle("Let's Shop");

    });

    
    test('Third Testcase Shop first product in list',async({page})=>
   {
       const userEmailLocator = page.locator("[id='userEmail']");
       const userPasswordLocator = page.locator("#userPassword");
       await page.goto("https://rahulshettyacademy.com/client/#/auth/login"); 
        await userEmailLocator.fill("anus@gmail.com");
        await userPasswordLocator.fill("Vinod123");
        await page.locator("#login").click();
       console.log(await page.title());    
       await expect(page).toHaveTitle("Let's Shop");

       //selct first product in list 
       await page.locator(".card-body b").nth(0).textContent();
       console.log( await page.locator(".card-body b").nth(0).textContent());
       //console.log( await page.locator(".card-body b").first().textContent());
    
   });


   test.only("Child Window Handling Test case",async({browser})=>{

   //browser, Page are fixtures, new context is to open new browser window, new page is to open new tab in that window
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username =page.locator("#username");
   const password = page.locator("#password");
   const documentsLink = page.locator("[href*='documents-request']");

    const [newpage]= await Promise.all(
      [
      context.waitForEvent('page'),//listen for new page pending,rejected,fulfilled
      documentsLink.click(),
    ])//open new page

    const Text=await newpage.locator(".red").textContent();
    await expect (newpage.locator(".red")).toContainText("email us");    
    
    // i m trying get the text in new page  ansd use the text to login in main  page again

     const arr= Text.split("@");
     const idvalue=arr[1].split(" ")[0];
     console.log(idvalue);
     await username.fill(idvalue);
     console.log(await username.inputValue());
     await page.pause();

   });




