class BolsaEmpleoAvatar extends HTMLElement {
    constructor() {
        super();   
        
        this.attachShadow({ mode: 'open' });
    }
    render() {
        this.shadowRoot.innerHTML = `
            <style>
                img {
                    width: 40px;
                    border-radius: 50%;
                }
            </style>
            <img src="https://avatars.githubusercontent.com/u/209552469?s=400&v=4"/>
        `;
    }

    connectedCallback() {
        this.render();
    }
}

customElements.define('bolsaempleo-avatar', BolsaEmpleoAvatar);

