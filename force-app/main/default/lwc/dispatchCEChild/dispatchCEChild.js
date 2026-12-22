import { LightningElement, api } from 'lwc';

export default class DispatchCEChild extends LightningElement {

    @api firstName;
    @api lastName;

    changeFirstName(event){
        this.firstName=event.target.value;
    }

    changeLastName(event){
        this.lastName=event.target.value;
    }

    btnHandler(event){
        var selectedEvent = new CustomEvent('uploadevent',{detail:{firstName, lastName }})

        this.dispatchEvent(selectedEvent);
    }
}