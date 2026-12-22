import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {
    isVisible = false
    handleClick(){
        this.isVisible = true
    }
    name
    changeHandler(event){
         this.name = event.target.value
    }
    helloMethod(){
        return this.name === 'Hellow'
    }

    // falsey value
    //x = 0, false, undefined, null, ""
}