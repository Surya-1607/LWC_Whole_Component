import { LightningElement } from 'lwc';

export default class Childcmp extends LightningElement {
    searchkey;
    handleChange(event){
        this.searchkey=event.target.value;

        //create event
        const searchEvent=new CustomEvent("getsearchvalue", {detail:this.searchkey});

        //dispatch the event
        this.dispatchEvent(searchEvent);
    }
}