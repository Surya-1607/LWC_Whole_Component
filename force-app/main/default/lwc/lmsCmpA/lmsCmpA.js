import { LightningElement, wire } from 'lwc';
import {publish, messageContext, createMessageContext} from 'lightning/messageService';
import MY_CHANNEL from '@salesforce/messageChannel/componentCommunication__c';

export default class LmsCmpA extends LightningElement {

   @wire(messageContext)
   context;

   message = {data : 'DBMS'}; 
   
   handleInputChange(event) {this.message = { data: event.target.value }}
   sendMessage() {
      publish(this.context, MY_CHANNEL, this.message);
   }
}