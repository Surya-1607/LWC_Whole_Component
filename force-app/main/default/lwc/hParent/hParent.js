import { LightningElement,api , track } from 'lwc';

export default class HParent extends LightningElement {

    @track msg;
    handleClick(){
       const childObj= this.template.querySelector("c-h-child");
       console.log("abcd");
       childObj.handleValue();
       console.log("efgh");

    }
    handleCustomEvent(event) {
        const textVal = event.detail;
        this.msg = textVal;
    }
}