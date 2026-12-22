import { LightningElement } from 'lwc';
import fetchContact from '@salesforce/apex/AccountLWC.fetchContact';
import fetchVoucher from '@salesforce/apex/Voucher.fetchVoucher';

/*const col=[
    {label:'Name',fieldName:'ContactUrl',type:'url',typeAttributes:{label:{fieldName: 'Name'}}},
    {label:'Account',fieldName:'AccountName',type:'text'},
    {label:'Email',fieldName:'Email',type:'email'},
    {label:'Phone',fieldName:'Phone',type:'phone'}
];*/

const vcol=[
    {label:'Name',fieldName:'ContactUrl',type:'url',typeAttributes:{label:{fieldName: 'Name'}}},
    {label:'Certification',fieldName:'Certification__c',type:'text'},
    {label:'Email',fieldName:'Voucher_Cost__c',type:'Currency'},
    {label:'Validity',fieldName:'Validity__c',type:'Date'}
    ];
export default class Voucher extends LightningElement {
contactData;
contactError;
columns=vcol;
 connectedCallback()
 {
     this.getVoucher();
 } 
 
 getVoucher()
 {
    fetchVoucher()
      .then(data =>{
        let result = [];
        data.forEach(dataItem => {
            let tempData = {...dataItem};
           // tempData=dataItem;
            //tempData.AccountName= dataItem.Account.Name;
            //tempData.AccountUrl= '/'+dataItem.AccountId;
            tempData.ContactUrl = '/'+dataItem.Id;

            result.push(tempData);
            //console.table(tempData);
        });
        this.contactData=result;
        console.table(result);
      })
      .catch(error =>{
        this.contactError=error;
      })
 }
}