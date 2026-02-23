class Summary{
constructor(page){
this.page = page;
this.summaryInfo = page.locator(".summary_info");
this.itemTotal = page.locator(".summary_subtotal_label");
this.finishButton = page.locator('#finish');
this.summaryHeader = page.locator('.complete-header');
}

async viewSummary(){
await this.summaryInfo.waitFor();
const itemtotal = await this.itemTotal.textContent();
console.log(itemtotal);
//const sumHeader = this.summaryHeader.textContent();
//console.log(sumHeader);
// if((sumHeader).toHaveText("Thank you for your order!")){
// console.log("user navigated to summary page and order placed successfully");
// }

}
async Finish(){
   await this.finishButton.click();
const sumHeader = await this.summaryHeader.textContent(); 
console.log(sumHeader);
}
}

module.exports = Summary;