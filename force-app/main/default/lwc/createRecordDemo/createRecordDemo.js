import { LightningElement } from 'lwc';
import {createRecord} from 'lightning/uiRecordApi';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import {ShowToastEvent} from 'lightning/platformShowToastEvent'

export default class CreateRecordDemo extends LightningElement {
    formFields 
    handleChange(event){
        const {name, value} = event.target
        this.formFields[name] = value;
    }
    createContact(){
        const recordInput = {
            apiName:CONTACT_OBJECT.objectApiName,
            fields:this.formFields
        }
        createRecord(recordInput).then(result=>{
            console.log('Contact Created:', result.id)
            this.showToastEvent('Success', `Contact Created Successfully with ID ${result.id}`, 'success')
        }).catch(error=>{
            console.error('Error creating contact:', error)
            this.showToastEvent('Error creating contact', error.body.message, 'error')
            this.template.querySelector('form.createForm').reset()
            this.formFields = {}
        })
    }
        showToastEvent(title, message, variant){
            this.dispatchEvent(new ShowToastEvent({
                title: title,
                message: message,
                variant: variant || 'success'
            }))
        }
    
        
}