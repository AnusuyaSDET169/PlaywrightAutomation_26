const { test,expect } = require('@playwright/test');
const ExcelJs =require('exceljs');

async function WriteDatatoExcel(searchText, replaceText, change)
   {
       const workbook =new ExcelJs.Workbook();
       await workbook.xlsx.readFile("/Users/anusuyaselvaraj/Downloads/download.xlsx");
       const worksheet=workbook.getWorksheet('Sheet1');
       const output= await ReadDatafromExcel(worksheet,searchText);//not aysnc method
       const cell=worksheet.getCell(output.row,output.column+change.colChange);
       cell.value=replaceText;
       await workbook.xlsx.writeFile("/Users/anusuyaselvaraj/Downloads/download.xlsx");
   }

function ReadDatafromExcel(worksheet,searchText){
  // inner for loop         
    let output={row: -1,column: -1 };
    worksheet.eachRow((row,rowNumber) => { 
      row.eachCell((cell, colNumber) => {
if(cell.value === searchText) {

   output={row: rowNumber,column: colNumber};
}
      });
   });
return output;

   }

    
test('UploadDownloadExcel',async({page})=>
   {
      const textSearch='Apple';
      const updateValue='550';
      await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
      const Downloadpromise=page.waitForEvent('download');
      await page.getByRole('button', { name: 'Download' }).click();
      //await Downloadpromise;
// function call
   await WriteDatatoExcel(textSearch,updateValue,{rowChange:0,colChange:2});

   //upload file

   await page.locator("#fileinput").click();
   await page.locator("#fileinput").setInputFiles("/Users/anusuyaselvaraj/Downloads/download.xlsx");

//Asertion
   const textLocator=page.getByText(textSearch);
   const desiredRow = await page.getByRole('row').filter({ has :textLocator });
   await expect (desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);

   
});


   