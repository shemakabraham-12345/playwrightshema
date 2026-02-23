class ShippingDetails{
constructor(page){
this.page = page;
this.firstname = page.locator("#first-name");
this.lastname = page.locator('#last-name');
this.postalcode = page.locator('#postal-code');
this.continueButton = page.locator('#continue');
}

async fillShippingDetails(firstname,lastname,postalcode){
await this.firstname.fill(firstname);
await this.lastname.fill(lastname);
await this.postalcode.fill(postalcode);
await this.continueButton.click();
}
}

module.exports = ShippingDetails;