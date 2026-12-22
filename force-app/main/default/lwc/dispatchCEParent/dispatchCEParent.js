import { LightningElement, track } from 'lwc';

export default class DispatchCEParent extends LightningElement {
     @track childFNmae;
     @track childLName;
    handleUpload(event) {
        console.log(event.detail.firstName);
        console.log(event.detail.lastName);
        this.childFNmae=event.detail.firstName;
        this.childLName=event.detail.lastName;
    }
}