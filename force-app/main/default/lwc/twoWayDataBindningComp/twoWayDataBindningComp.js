import { LightningElement } from 'lwc';

export default class TwoWayDataBindningComp extends LightningElement {
    fullname= "Saleforce Surya"
    title = "Salesforce Developer"
    changeHandler(event){
         this.title = event.target.value.toUpperCase();
    }
    

}