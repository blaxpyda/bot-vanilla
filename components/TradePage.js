export class TradePage extends HTMLElement {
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
        const template = document.getElementById('trade-page-template');
        const content = template.content.cloneNode(true);
        this.root.appendChild(content);
    }
}
customElements.define('trade-page', TradePage);