import { LightningElement, wire } from 'lwc';
import getContacts from '@salesforce/apex/ContactController.getContacts';

const col=[
    {label:'FirstName',fieldName:'FirstName',type:'text'},
    {label:'LastName',fieldName:'LastName',type:'text'},
    {label:'Email',fieldName:'Email',type:'email'}
];
export default class ContactList extends LightningElement {
    wiredResult;
    wiredError;
    columns=col;
    @wire(getContacts)
    ContactsDataFetch({error,data})
{
    if(data)
    {
        this.wiredResult=data;
        console.table(data);
        this.wiredError=undefined;
    }
    else if(error)
    {
        this.wiredResult=undefined;
        this.wiredError=error; 
    }
}
}