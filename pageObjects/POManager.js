class POManager {
    constructor(page) {

        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.orderHistoryPage = new OrdersHistoryPage(this.page);
        this.orderRevirePage = new OrdersReviewPage(this.page);
    }


    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }
    getCartPage() {
        return this.cartPage;
    }

    getOrderReviewPage(){
        return this.orderRevirePage
    }
    getOrderHistoryPage() {
        return this.orderHistoryPage;
    }


}
module.exports={POManager};








