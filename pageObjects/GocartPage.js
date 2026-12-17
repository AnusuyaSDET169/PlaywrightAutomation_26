class GocartPage{

    constructor(page)
    {
     this.page=page;
     this.listview=this.page.locator("div li").first();
     this.checkout =this.page.locator("text=Checkout");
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