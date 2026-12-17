const { LoginPage } = require('./LoginPage');
const { ProductPage } = require('./ProductPage');
const { GocartPage } = require('./GocartPage');
const { paymentPage } = require('./paymentPage');
const { orderPage } = require('./orderPage');
const { orderHistory } = require('./orderHistory');

class POManager {

    constructor(page) {
        this.page=page;
        this.loginPage = new LoginPage(this.page);
        this.productPage = new ProductPage(this.page);
        this.gocartPage = new GocartPage(this.page);
        this.payerinfoPage = new paymentPage(this.page);
        this.ordersPage = new orderPage(this.page);
        this.ordersHistory = new orderHistory(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getProductPage() {
        return this.productPage;
    }
    getGocartPage() {
        return this.gocartPage;
    }
    getpaymentPage() {
        return this.payerinfoPage;
    }
    getorderPage() {
        return this.ordersPage;
    }
    getorderHistory() {
        return this.ordersHistory;
    }

}
module.exports = { POManager};