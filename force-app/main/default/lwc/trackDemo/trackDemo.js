import { LightningElement, track } from 'lwc';

export default class TrackDemo extends LightningElement {
    @track fullname={firstname:"", lastname:""};

    handleChange(event){
        const field=event.target.name;

        if(field==="FirstName"){
            this.fullname.firstname=event.target.value;
        }
        else if(field==="LastName"){
            this.fullname.lastname=event.target.value;
        }
        
    }
}