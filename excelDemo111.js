const ExcelJS = require("exceljs"); //importing the installed excel js


async function writeExcelFile(searchValue,filePath,changeValue,change){
const workbook = new ExcelJS.Workbook(); //creating an object workbook ,workbook acessing
await workbook.xlsx.readFile(filePath); // specifying excel file path
const worksheet = workbook.getWorksheet("Sheet1"); //accessing sheet1
const outputData=await readExcelFile(worksheet,searchValue);
const cell = worksheet.getCell(outputData.row,outputData.col+change); //accessing cell
cell.value = changeValue; //data replaced
await workbook.xlsx.writeFile(filePath); //updating cell value using writeFile Function()


}

async function readExcelFile(worksheet,searchValue){ //function defining

let output = {row:-1,col:-1} //for returning an empty row and empty column
worksheet.eachRow((row,rownumber)=>{ //accessing each row(other way of using for loop)
row.eachCell((cell,colnumber)=>{ //accessing each column(other way of using for loop)

//console.log(cell.value);
//console.log(`row ${rownumber}column ${colnumber}`);

if(cell.value===searchValue)
{
output.row = rownumber; //rownumber is being assigned to the row in output
output.col = colnumber; //colnumber is being assigned to the col in output
}
})
})
return output;
}

writeExcelFile("Ashton Cox","C:/Users/shema.abraham/Downloads/Obsqura Testing.xlsx","New York",2); //function calling