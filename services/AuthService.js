import { ALPACA_AUTH_URL, CLIENT_ID, REDIRECT_URI, SCOPES } from "../config.js";

const authService = {
    initiateLogin(){
        // generate random state for csrf protection
        const state = crypto.randomUUID?.() || Math.random().toString(36).substring(2, 15);

        const params = new URLSearchParams({
            response_type: "code",
            client_id: CLIENT_ID,
            redirect_uri: REDIRECT_URI,
            scope: SCOPES,
            state: state
        });

        // store state to verify later
        localStorage.setItem("alpaca_oauth_state", state);

        const authUrl = `${ALPACA_AUTH_URL}?${params.toString()}`;

        const popup = window.open(authUrl, "alpaca-auth", "width=500,height=600");

        // Listen for messages from the popup
        window.addEventListener("message", (event) => {
            // verify origin for security
            if (event.origin !== window.location.origin) return;

            if (event.data.type === "alpaca_oauth_success") {
                this.handleLoginSuccess(event.data.jwtToken);
                popup?.close();
            } else if (event.data.type === "alpaca_oauth_error") {
                console.error("OAuth Error:", event.data.error);
                popup?.close();
            }
        }, { once: true } );
    },

    // called after successful redirect/response from the backend
    handleLoginSuccess(jwtToken){
        // store the apps JWT
        localStorage.setItem("app_jwt", jwtToken);

        // clear the oauth state
        localStorage.removeItem("alpaca_oauth_state");

        // Redirect to dashboard
        window.location.href = "/dashboard";

    },

    isAuthenticated(){
        return !!localStorage.getItem("app_jwt");
    },

    logout(){
        localStorage.removeItem("app_jwt");
        window.location.href = "/";
    }
};

export default authService;