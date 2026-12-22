import { LightningElement } from 'lwc';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import NAME_FIELD from '@salesforce/schema/Contact.Name';
import TITLE_FIELD from '@salesforce/schema/Contact.Title';
import PHONE_FIELD from '@salesforce/schema/Contact.Phone';
import EMAIL_FIELD from '@salesforce/schema/Contact.Email';
import ACCOUNT_FIELD from '@salesforce/schema/Contact.AccountId';

export default class RecordEditFormDemo extends LightningElement {
    objectName = CONTACT_OBJECT;
    fields ={
        nameField: NAME_FIELD,
        titleField: TITLE_FIELD,
        phoneField: PHONE_FIELD,
        emailField: EMAIL_FIELD,
        accountField: ACCOUNT_FIELD
    }

    handleReset(){
        const inputFields = this.template.querySelectorAll('lightning-input-field');// this is a Array of nodelist of all the input fields in the form in 
        if(inputFields){
            Array.from(inputFields).forEach(field => { //converting the nodelist to an array and then iterating over each field and calling the reset method on it
                field.reset();
            });
        }
    }
}