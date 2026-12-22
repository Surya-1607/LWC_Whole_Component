import { LightningElement } from 'lwc';
import PRODUCT_OBJECT from '@salesforce/schema/Product2';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RecordEditFormCustomValidation extends LightningElement {
    objectName=PRODUCT_OBJECT;
    inputValue='';
    handleChange(event) {
        this.inputValue = event.target.value;
        console.log('Input Value: ' + this.inputValue);

    }
    handleSubmit(event){
        event.preventDefault();// stop the from refresh after submit
        const inputcmp=this.template.querySelector('lightning-input');
        const value = inputcmp.value;
        console.log('Input Value on Sumbit : ' + value);
        if(!value.includes('Salesforce')){
            inputcmp.setCustomValidity('Name must include "Salesforce"');
        }
        else{
            inputcmp.setCustomValidity("");
            const fields = event.detail.fields;
            fields.Name = value;
            this.template.querySelector('lightning-record-edit-form').submit(fields);
        }  
        inputcmp.reportValidity();
    }

    handleSuccess(event){
        const toastEvent = new ShowToastEvent({
            title: "Product created",
            message: "Record ID: "+ event.detail.id,
            variant: "success"
        });
        this.dispatchEvent(toastEvent);

    }
}