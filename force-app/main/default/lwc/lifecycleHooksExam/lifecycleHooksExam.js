import { LightningElement } from 'lwc';

export default class LifecycleHooksExam extends LightningElement {
    isvisible = true;

    constructor() {
        super();
        console.log('Call received from Constructor');
    }

    connectedCallback() {
        console.log('Call received from connectedCallback');
    }

    renderedCallback() {
        console.log('Call received from renderedCallback');
    }

    errorCallback() {
        console.log('Call received from errorCallback');
    }

    handleClick() {
        // Toggle visibility
        this.isvisible = !this.isvisible;
        console.log(this.isvisible);
        console.log('Show/hide button clicked');
    }
}
