//download an excel file, read from that excel file,make changes and then update the file,upload the file
//npm  install exceljs --> once installed we can see it in package.json
//ctrl + space

const ExcelJS=require('exceljs')

async function writeExcelFile(){
    const workBook=new ExcelJS.Workbook()
    await workBook.xlsx.readFile("C:/Users/shema.abraham/Downloads/Obsqura Testing.xlsx")
    const workSheet=workBook.getWorksheet("Sheet1")
    const outputdata=await readExcelFile(workSheet)
    const cell=workSheet.getCell(outputdata.row,outputdata.col)
    cell.value="Shema"
    await workBook.xlsx.writeFile("C:/Users/shema.abraham/Downloads/Obsqura Testing.xlsx")
}
async function readExcelFile(workSheet){
    //const workBook=new ExcelJS.Workbook()
    //await workBook.xlsx.readFile("C:/Users/shema.abraham/Downloads/Obsqura Testing.xlsx")
    //const workSheet=workBook.getWorksheet("Sheet1")
    let output={row:-1,col:-1}//output is an object which contains an empty row & empty col
    workSheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,colNumber)=>{
            //console.log(cell.value)
            //console.log(`row ${rowNumber} column ${colNumber}`)
           if(cell.value==="Airi Satou"){
            output.row=rowNumber
            output.col=colNumber
           }

        })
    })
    return output

}
//readExcelFile() //calling function
writeExcelFile()
