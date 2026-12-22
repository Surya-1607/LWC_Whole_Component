import { LightningElement, api, track } from 'lwc';

export default class DataFiller extends LightningElement {
    @track name;
    @track phone;

    handleChange(event) {
        this.name = event.target.value;
    }

    passData(event){
         this.phone=event.target.value;
    }
}