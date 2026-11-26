const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');


async function WriteExcelTest(searchText, replaceText, chnage, filePath) {

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column + chnage.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath)


}

async function readExcel(worksheet, searchText) {
    let output = {row: -1, column: -1};

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, columnNumber) => {
            // console.log(cell.value);

            if (cell.value === searchText) {
                // console.log(rowNumber);
                // console.log(columnNumber);

                output.row = rowNumber;
                output.column = columnNumber;
            }
        })

    })
    return output;

}

//update price mango price to 350
//WriteExcelTest("Mango","350",{rowChange:0,colChange:2},"D:\\Automation\\download.xlsx");

test('upload download excel validation', async ({page}) => {

   const textSearch = 'Mango';
   const updateValue = '350';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")
    const donwloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    await donwloadPromise;


    WriteExcelTest("Mango", "350", {rowChange: 0, colChange: 2}, "C:/Users/Amit/Downloads/download.xlsx");

    //await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:/Users/Amit/Downloads/download.xlsx");

    const textlocator= await page.getByText(textSearch);
    const desiredRow =await page.getByRole('row').filter({has : textlocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);

})