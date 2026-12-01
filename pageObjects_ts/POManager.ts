import {LoginPage} from './LoginPage';
import {DashboardPage} from "./DashboardPage";
import {CartPage } from './CartPage.ts';
import {Page} from "@playwright/test";
import { OrdersReviewPage } from './OrderReviewPage';
import {OrdersHistoryPage} from "./OrdersHistoryPage";

export class POManager {

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    orderRevirePage : OrdersReviewPage;
    ordersHistoryPage: OrdersHistoryPage;
    page: Page;

    constructor(page:Page) {

        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.orderRevirePage = new OrdersReviewPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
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
    getOrdersReviewPage() {
        return this.orderRevirePage;
    }
    getOrdersHistoryPage() {
        return this.ordersHistoryPage;
    }


}
module.exports={POManager};








