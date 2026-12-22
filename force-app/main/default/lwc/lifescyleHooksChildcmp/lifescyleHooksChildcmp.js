import { LightningElement } from 'lwc';

export default class LifescyleHooksChildcmp extends LightningElement {

    constructor() {
        super();
        console.log('Call received from Child Constructor');
    }

    connectedCallback() {
        console.log('Call received from Chiled connectedCallback');
    }

    renderedCallback() {
        console.log('Call received from Child renderedCallback');
    }

    disconnectedCallback() {
        console.log('Call received from Child disconnectedCallback');
    }


}