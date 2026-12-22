import { api, LightningElement, track } from 'lwc';

export default class AcChild extends LightningElement {
    //properties list of contact
    @track lstContacts =["Arya", "Sumit"];

    //method to add contact in contact list which will be called by parent component
    @api addContactToList(contactName){
        this.lstContacts.push(contactName);
    }
}