import { LightningElement, wire } from 'lwc';
import {subscribe, messageContext} from 'lightning/messageService';
import MY_CHANNEL from '@salesforce/messageChannel/componentCommunication__c';

export default class LmsCmpB extends LightningElement {

    @wire(messageContext)
    context;

    messageReceived;
    connectedCallback() {
        this.subscription = subscribe(
            this.context,
            MY_CHANNEL,
            (message) => {
                this.messageReceived = message.data;
            }
        );
    }
}