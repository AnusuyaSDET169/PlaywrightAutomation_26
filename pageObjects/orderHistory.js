class orderHistory
{

    constructor(page)
    {
   this.page=page;
   this.ordersTab=this.page.locator("[routerlink*='myorders']");
   this.orderslist=this.page.locator("tbody");
   this.orderrows=this.page.locator("tbody tr");
   this.OId=this.page.locator(".col-text");

    }

    async ViewOrdersHistory(OrderId)
    {
    await this.ordersTab.first().click();
    await this.orderslist.waitFor();
             const tablerows= this.orderrows;
             const counts =await tablerows.count();
             for(let i=0;i<counts;i++)
            { 
               const rowid=await tablerows.nth(i).locator("th").textContent();
               if(OrderId.includes(rowid))
               {
                  await tablerows.nth(i).locator("button:has-text('View')").click();
                  break;
               }
               }
          
    }

  async ordersloadState()
  {
    await this.orderslist.first().waitFor({
        state: 'visible',
        timeout: 30000
    });
  }


}
module.exports={orderHistory};