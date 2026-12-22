import { LightningElement } from 'lwc';
import pubSub from 'c/pubSub'

export default class PubsubComponentB extends LightningElement {
    message
    connectedCallback(){
        this.callSubscriber()
    }
    callSubscriber(){
        pubSub.subscribe('ComponentA', (message)=>{
            this.message = message
        })
    }
}