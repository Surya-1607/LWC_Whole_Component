import { LightningElement } from 'lwc';

export default class LifeCycleParent extends LightningElement {

    constructor(){
        super()
        //this.template //but you can't query anything even if there is div
        //you can call only event listener
        console.log("Parent Constructor called")
    }
     connectedCallback(){
        console.log("Parent connectedCallback called")
     }

     renderedCallback(){
        console.log("Parent renderedCallback called")
     }
    
      isChildVisible = false
       handleClick(){
        this.isChildVisible = !this.isChildVisible //toggling the property()
     }

     errorCallback(error, stack){
     console.log(error.message)
     console.log(stack)
   }
}