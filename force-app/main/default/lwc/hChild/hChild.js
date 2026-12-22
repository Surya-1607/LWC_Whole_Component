import { LightningElement, api } from 'lwc';

export default class HChild extends LightningElement {

    @api itemName= "HimanshuOrg";

    @api handleValue(event){
        
        event.preventDefault();
        this.itemName="Aman"
        const selectEvent = new CustomEvent('mycustomevent', {
            detail: itemName
        });
       this.dispatchEvent(selectEvent);
    
    }


    @api childName ="Surykant";
    @api mobilevalue= "000-000-0000";

    handleNameChange(event){
        this.childName = event.target.value;
    } 

    handleMobileChange(event){
        this.mobilevalue = event.target.value;
    } 

    handleNext() {

        alert('email '+ this.emailvalue);
        alert('Mobile '+ this.mobilevalue);
        
    }
}