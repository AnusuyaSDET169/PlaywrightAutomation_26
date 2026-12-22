class GocartPage{

    constructor(page)
    {
     this.page=page;
     this.listview=this.page.locator("div li").first();
     this.checkout =this.page.locator("text=Checkout");
     this.expectedprodName = this.page.locator("h3:has-text('ZARA COAT 3')");

    }
    async viewcart(){
              await this.listview.waitFor();
    }
    async clickcheckout()
    {
     await this.checkout.click();
    }
}
module.exports={GocartPage};