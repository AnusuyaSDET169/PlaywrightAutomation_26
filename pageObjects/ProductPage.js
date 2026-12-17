class ProductPage{

    constructor(page)
    {
    this.page=page;
    this.productlist=this.page.locator(".card-body");
    this.productText=this.page.locator(".card-body b");
    this.cartButton=this.page.locator("[routerlink*='cart']");
    }

       
    async selectProduct(productName)
    {
      
       const count =await this.productlist.count();
       for(let i=0;i<count;++i)
       {
       await this.page.waitForLoadState('networkidle');
       if(await this.productlist.nth(i).locator("b").textContent()===productName)
         {
         await this.productlist.nth(i).locator("text= Add To Cart").click();
          break;
       }
      }
    }
      
    async dashboardpageloading()
{    
       await this.page.waitForLoadState('networkidle');
       const producttitles=await this.productText.allTextContents();
       console.log(producttitles);

}
    async clickcart()
    {
      await this.cartButton.click();   
    }
}
module.exports={ProductPage};