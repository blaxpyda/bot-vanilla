const Router = {
    init: () => {
        document.querySelectorAll("a.navlink").forEach(a => {
         a.addEventListener("click", event => {
            event.preventDefault();
            const url = event.target.getAttribute("href");
            Router.go(url);

         });  
    })
    // Event handler for url changes
    window.addEventListener("popstate", event => {
        Router.go(event.state.route, false);
    });
    // check initial url
    Router.go(location.pathname);
    },
    go: (route, addToHistory = true) => {
        console.log("Navigating to route:", route);

        if (addToHistory) {
            history.pushState({ route}, "", route);
        }
        let pageElement = null;
        switch (route) {
            case "/":
                pageElement = document.createElement("home-page");
                break;
            case "/trade":
                pageElement = document.createElement("trade-page");
                break;
             case "/bot-trade":
                pageElement = document.createElement("bot-trade");
                break;
            case "/history":
                pageElement = document.createElement("history-page");
                break;
            case "/profile":
                pageElement = document.createElement("profile-page");
                break;
            case "/about":
                pageElement = document.createElement("about-page");
                break;
        }
        if (pageElement){
            const cache = document.querySelector("main");
            cache.innerHTML = "";
            cache.appendChild(pageElement);
            window.scrollX = 0;
            window.scrollY = 0;
        }
    }
}

export default Router;