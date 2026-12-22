class orderPage{

    constructor(page)
    {
        this.page=page;
        this.thanksOrderTag=this.page.locator(".hero-primary");
        this.OrderedId=this.page.locator(".em-spacer-1 .ng-star-inserted");
        
    }
async verifyOrderDetails()
{
    await this.thanksOrderTag.waitFor({
        state: 'visible',
        timeout: 30000
    });
          console.log(await this.thanksOrderTag.textContent());
          
}
async getOrderedId(){
    const OrderId=await this.OrderedId.textContent();
    console.log(OrderId);
    return OrderId;
}

}
module.exports={orderPage};