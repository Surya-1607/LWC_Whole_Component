import { LightningElement, wire } from 'lwc';
import {getPicklistValuesByRecordType, getObjectInfo} from 'lightning/uiObjectInfoApi'
import ACCOUNT_OBJECT from '@salesforce/schema/Account';

export default class GetPicklistVlauesByRecordTypeDemo extends LightningElement {
    ratingOptions = [];
    industryOptions = [];
    selectedRating = '';
    selectedIndustry = '';

    @wire(getObjectInfo, {objectApiName : ACCOUNT_OBJECT})
    accountInfo;

    @wire(getPicklistValuesByRecordType, {objectApiName : ACCOUNT_OBJECT, recordTypeId : '$accountInfo.data.defaultRecordTypeId'})
    picklistHandler({data,error}){
        if(data){
            console.log(data);
            this.ratingOptions= [...this.picklistGenerator(data.picklistFieldValues.Rating)];
            this.industryOptions= [...this.picklistGenerator(data.picklistFieldValues.Industry)];
        }
        if(error){
            console.log(error);
        }
    }

    picklistGenerator(data){
        return data.values.map(item=>({label: item.label, value: item.value}));
    
    }
    handleChange(event){
        const {name, value} = event.target;
        console.log(name, value);
        if(name === 'rating'){
            this.selectedRating=value;
            console.log('Selected Rating:', this.selectedRating);
        }
        if(name === 'industry'){
            this.selectedIndustry=value;
            console.log('Selected Industry:', this.selectedIndustry);
        }
    }
}