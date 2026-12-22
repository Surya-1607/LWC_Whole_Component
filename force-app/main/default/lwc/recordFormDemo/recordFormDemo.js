import { LightningElement } from 'lwc';
import PRODUCT_OBJECT from '@salesforce/schema/Product2';
import NAME_FIELD from '@salesforce/schema/Product2.Name';
import SKU_FIELD from '@salesforce/schema/Product2.StockKeepingUnit';
import COST_FIELD from '@salesforce/schema/Product2.Cost_Price__c';
import ORDERTYPE_FIELD from '@salesforce/schema/Product2.Order_Type__c';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class RecordFormDemo extends LightningElement {
    objectApiName = PRODUCT_OBJECT;
    fields = [NAME_FIELD, SKU_FIELD, COST_FIELD, ORDERTYPE_FIELD];

    handleSuccess(event) {
        console.log(event.detail.id);
        const evt = new ShowToastEvent({
            title: "Product created",
            message: "Record ID: "+ event.detail.id,
            variant: "success"
        });
        this.dispatchEvent(evt);
    }

}