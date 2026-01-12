import React from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
import KBBrowser from './KBBrowser';
import '@clayui/css/lib/css/atlas.css';

class KBBrowserWebComponent extends HTMLElement {

    constructor() {
        super();
        this._reactRoot = null;
        this._rootInstance = null;
    }

    connectedCallback() {
        if (!this.querySelector('.react-root')) {
            const reactRoot = document.createElement('div');
            reactRoot.className = 'react-root';
            this.appendChild(reactRoot);
        }

        this._renderReact();
    }

    disconnectedCallback() {
        if (this._rootInstance) {
            this._rootInstance.unmount();
            this._rootInstance = null;
        }
    }

    _renderReact() {
        const reactRoot = this.querySelector('.react-root');
        if (reactRoot) {
            if (!this._rootInstance) {
                this._rootInstance = createRoot(reactRoot);
            }

            this._rootInstance.render(
                <KBBrowser
                    baseUrl={this.getAttribute("portal-base-url")}
                />
            );
        }
    }

}

const KB_BROWSER_ELEMENT_ID = 'kb-browser';

if (!customElements.get(KB_BROWSER_ELEMENT_ID)) {
	customElements.define(KB_BROWSER_ELEMENT_ID, KBBrowserWebComponent);
}
