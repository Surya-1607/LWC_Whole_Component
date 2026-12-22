import { LightningElement, wire } from 'lwc';
import {getPicklistValues} from 'lightning/uiObjectInfoApi';
import {getObjectInfo} from 'lightning/uiObjectInfoApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';

export default class GetPicklistValuesDemo extends LightningElement {
    industryOptions = [];
    selectedIndustry = '';
    
    @wire(getObjectInfo, {objectApiName : ACCOUNT_OBJECT})
    accountInfo;

    @wire(getPicklistValues, {recordTypeId : '$accountInfo.data.defaultRecordTypeId', fieldApiName : INDUSTRY_FIELD})
    industryPicklist({data,error}){
        if(data){
            console.log('Picklist Values:', data);
            this.industryOptions = [...this.generatePicklist(data)];
        }
        if(error){
            console.log(error);
        }
    }

    // Defining Combobox
    // value = 'inProgress';

    // get options() {
    //     return [
    //         { label: 'New', value: 'new' },
    //         { label: 'In Progress', value: 'inProgress' },
    //         { label: 'Finished', value: 'finished' },
    //     ];
    // }

    // handleChange(event) {
    //     this.value = event.detail.value;
    // }
    
    generatePicklist(data){
        return data.values.map(item =>({label: item.label, value: item.value}));
    }

    handleChange(event) {
        this.selectedIndustry = event.detail.value;
    }

}