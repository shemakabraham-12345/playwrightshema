const Cart = require("./Cart");
const Dashboard = require("./Dashboard");
const Login = require("./Login");
const ShippingDetails = require("./ShippingDetails");
const Summary = require("./Summary");

class POManager{
constructor(page){
this.page = page;
//ceating objects of the class

this.login = new Login(this.page);
this.dashboard = new Dashboard(this.page);
this.cart = new Cart(this.page);
this.shipping = new ShippingDetails(this.page);
this.summary = new Summary(this.page);
}

getLogin(){
return this.login;
}

getDashboard(){
return this.dashboard;
}

getCart(){
return this.cart;
}

getShippingDetails(){
return this.shipping;
}

getSummary(){
return this.summary;
}
}

module.exports = POManager;