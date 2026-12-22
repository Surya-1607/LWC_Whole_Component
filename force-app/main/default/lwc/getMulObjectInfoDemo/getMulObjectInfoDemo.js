import { LightningElement, wire } from 'lwc';
import { getObjectInfo, getObjectInfos } from 'lightning/uiObjectInfoApi'
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import OPPORTUNITY_OBJECT from '@salesforce/schema/Opportunity';

export default class GetMulObjectInfoDemo extends LightningElement {

    @wire(getObjectInfo, {objectApiName : ACCOUNT_OBJECT})
    accountInfo;

    
    objectApiNames= [ACCOUNT_OBJECT, OPPORTUNITY_OBJECT];
    accountOpportunityInfos;
    //console.log('Multiple Object Info:', accountOpportunityInfos);
    @wire(getObjectInfos, {objectApiName : '$objectApiNames'})
    objectInfoHandler({data,error}){
        if(data){
            console.log('Multiple Object Info:', data);
            this.accountOpportunityInfos= data.results;
            console.log('Multiple Object Info on population:', this.accountOpportunityInfos);
        }
        if(error){
            console.log(error);
        }
    }

    
}