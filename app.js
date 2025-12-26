import Store from "./services/Store.js";
import Router from "./services/Router.js";

import { HomePage } from "./components/HomePage.js";
import { TradePage } from "./components/TradePage.js";
import { BotTrade } from "./components/BotTrade.js";
import { HistoryPage } from "./components/HistoryPage.js";
import { ProfilePage } from "./components/ProfilePage.js";
import { AboutPage } from "./components/AboutPage.js";

import authService from "./services/AuthService.js";

window.app = {}
app.store = Store;
app.router = Router;
app.auth = authService;

window.addEventListener("DOMContentLoaded", () => {
    app.router.init();
}); 