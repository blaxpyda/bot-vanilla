import authService from "../services/AuthService.js";

export class HomePage extends HTMLElement {
    constructor() {
        super();

        this.root = this.attachShadow({ mode: 'open' });

        const style = document.createElement('style');
        this.root.appendChild(style);

        async function loadCSS(){
            const request = await fetch("output.css");
            const css = await request.text();
            style.textContent = css;
        }
        loadCSS();
    }

    connectedCallback() {
        const template = document.getElementById('home-page-template');
        const content = template.content.cloneNode(true);
        this.root.appendChild(content);

        // wire up sign in buttons
        const headerSignInBtn = this.root.querySelector('#header-sign-in');
        const startTradingBtn = this.root.querySelector('#start-trading');

        headerSignInBtn?.addEventListener('click', () => {
            authService.initiateLogin();
        });

        startTradingBtn?.addEventListener('click', () => {
            authService.initiateLogin();
        });
    }
}
customElements.define('home-page', HomePage);