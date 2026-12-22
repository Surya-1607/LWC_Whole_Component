import { LightningElement } from 'lwc';

export default class AcParent extends LightningElement {
     contactName='';

    changeValue(event){
         this.contactName=event.target.value;
    }

    addContact(event){
        const objChild=this.template.querySelector('c-ac-child');
        objChild.addContactToList(this.contactName);
    }
}