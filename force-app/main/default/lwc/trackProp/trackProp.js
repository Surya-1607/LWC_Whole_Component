import { LightningElement, track } from 'lwc';

export default class TrackProp extends LightningElement {
       @track address={
        city:"Varanasi",
        pinCode:221011,
        Country:"India" // without using @track if we changes
        // the value one key then it won't get rendered
    }

    trackHandler(event){
        this.address.city = event.target.value
   }

    // Without track Instead of updating object we can create
    // new copy of object and update the address object using spread operator

    address1={
        city:"Varanasi",
        pinCode:221011,
        Country:"India" 
    }

    trackHandlerC(event){
        this.address1= {...this.address1, "Country":event.target.value}
   }

}