import { LightningElement, wire, api } from 'lwc';
import { getRecordUi } from 'lightning/uiRecordApi';

export default class GetRecordUiDemo extends LightningElement {
    formFields =[
        //{fieldName:'AccountNumber', label:'Account Number'},
        {fieldName:'AnnualRevenue', label:'AnnualRevenue'},
        {fieldName:'Name', label:'Name'},
        {fieldName:'Phone', label:'Phone'}
    ]
    @api recordId
    @wire(getRecordUi, {
        recordIds: '$recordId',
        layoutTypes: 'Full',
        modes: 'Edit'
    })
    accountRecordUiHandler({ data, error }){
        if(data){
            console.log(data)
            const record = data.records[this.recordId];
            console.log('recordId:', this.recordId);
            console.log('record keys:', Object.keys(data.records));
            console.log('field keys:', record ? Object.keys(record.fields) : 'record not found');

            this.formFields = this.formFields.map(item=>{
                return {...item, value:data.records[this.recordId].fields[item.fieldName].value}

            })
            console.log('formFields', this.formFields)
        }
        if(error){
            console.log(error)
        }
    }
}