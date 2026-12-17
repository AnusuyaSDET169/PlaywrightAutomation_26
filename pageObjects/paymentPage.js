class paymentPage
{

    constructor(page)
    {
    this.page=page;
    this.payername=this.page.locator("label[type='text']");
    this.selectCountry=this.page.locator("[placeholder='Select Country']");
    this.dropdownOptions= this.page.locator(".ta-results.list-group.ng-star-inserted");
    this.placeOrderButton=this.page.locator("[class*='btnn action']");
    }

async enterpayerDetails()
{
          await this.selectCountry.pressSequentially("ind",{delay:150});
          await this.dropdownOptions.waitFor();
          const optionscount = await this.dropdownOptions.locator("button").count();
          for(let i=0;i<optionscount;++i){
               if((await this.dropdownOptions.locator("button").nth(i).textContent())===" India")
                {
                await this.dropdownOptions.locator("button").nth(i).click();
                break;
              } }
              await this.page.waitForLoadState('networkidle');
            
}

async clickPlaceOrder()
{
      await this.placeOrderButton.click();
}

}
module.exports={paymentPage};