import { LightningElement } from 'lwc';

export default class C2pParentComponent extends LightningElement {

    showModal = false
    msg
    clickHandler(event){
         this.showModal = true
    }

    closeHandlerp(event){
        this.showModal = false
        this.msg = event.detail.msgc
    }
}