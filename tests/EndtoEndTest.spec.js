const { test,expect } = require('@playwright/test');
const constants = require('node:constants');


    test('OnlineShopping Testcase',async({page})=>
   {
       const userEmailLocator = page.locator("[id='userEmail']");
       const userPasswordLocator = page.locator("#userPassword");
       const email="anus@gmail.com";
       
       await page.goto("https://rahulshettyacademy.com/client/#/auth/login"); 
       await page.waitForLoadState('networkidle');
        await userEmailLocator.fill(email);
        await userPasswordLocator.fill("Vinod123");
        await page.locator("#login").click();
       console.log(await page.title());    
       await expect(page).toHaveTitle("Let's Shop");

    //selct required product in list
       const productlist=page.locator(".card-body");
       const productName="ZARA COAT 3";
       await page.locator(".card-body").first().textContent();
       await page.waitForLoadState('networkidle');
       console.log (await page.locator(".card-body").allTextContents());
       const count =await productlist.count();
       for(let i=0;i<count;++i)
       {
       await page.waitForLoadState('networkidle');
       if(await productlist.nth(i).locator("b").textContent()===productName)
         {
         await productlist.nth(i).locator("text= Add To Cart").click();
          break;
       }
      }
      await page.waitForLoadState('networkidle');
      await page.locator("[routerlink*='cart']").click();    
      await page.pause();

      await page.locator("div li").first().waitFor();
      const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
      expect(bool).toBeTruthy();      
      //await page.pause();
      await page.locator("text=Checkout").click();

      //Enter the payment details and Handle Dynamic Dropdown

      //await page .locator(".payment__title").first().waitFor();
      //await page.getByLabel("Name on Card ").fill("Anusuya");
      //await page.locator("[name='coupon']").fill("rahulshettyacademy");
      //await page.locator("button[type='submit']").waitForLoadState('networkidle');
      //await page.locator("button[type='submit']").click();
      //const AppliedCoupon=await page.locator("p[style*='color']").textContent();
      //expect(AppliedCoupon).toBeTruthy();
      
      await expect(page.locator("label[type='text']")).toHaveText(email);
      await page.locator("[placeholder='Select Country']").pressSequentially("ind",{delay:150});
      const dropdownOptions =  page.locator(".ta-results.list-group.ng-star-inserted");
      await dropdownOptions.waitFor();
      const optionscount = await dropdownOptions.locator("button").count();
      for(let i=0;i<optionscount;++i){
           if((await dropdownOptions.locator("button").nth(i).textContent())===" India")
            {
            await dropdownOptions.locator("button").nth(i).click();
            break;
          } }
          await page.waitForLoadState('networkidle');
          await page.locator("[class*='btnn action']").click();
          await page.pause();
          
          //Order Placed page with Order ID
          await page.locator(".hero-primary").waitFor();
          console.log(await page.locator(".hero-primary").textContent());
          expect(await page.locator(".hero-primary").textContent()).toContain(" Thankyou for the order. ");
          const OrderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
          console.log(OrderId);
          
          //go top orders Tab and look for order id and view the product details
             await page.waitForLoadState('networkidle');
             await page.locator("[routerlink*='myorders']").first().click();
             await page.locator("tbody").waitFor();
             const tablerows= page.locator("tbody tr");
             const counts =await tablerows.count();
             for(let i=0;i<counts;i++)
            { 
               const rowid=await tablerows.nth(i).locator("th").textContent();
                            console.log(rowid);
               if(OrderId.includes(rowid))
               {
                  await tablerows.nth(i).locator("button:has-text('View')").click();
                  break;
               }
               }
            //await page.locator(".email-title").waitFor();
            const OrderedId=await page.locator(".col-text").textContent();
            expect(OrderId.includes(OrderedId)).toBeTruthy();
            await page.pause();
   });
