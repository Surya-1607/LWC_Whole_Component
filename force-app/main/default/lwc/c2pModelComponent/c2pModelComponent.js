import { LightningElement } from 'lwc';

export default class C2pModelComponent extends LightningElement {
    
    closeHandler(event){
        const myEvent = new CustomEvent('close', { //Created an event for Child to parent communication
            bubbles:true, // This event will bubble and it will got top of the page and if find 
            //any event in between then it will call that event(even in parent component)
            detail :
            {msgc: "Model Closed Successfully(data from child) "}// passing data along with event
            
        }) 
        this.dispatchEvent(myEvent)// on click of ok passing data to parent to show or remove component
    }

    footerHandler(){
        console.log("footerHandler is called due to bubble event(on clicking ok)")
    }
}