import { LightningElement } from 'lwc';

export default class LifeCycleChild extends LightningElement {
    constructor(){
        super()
        //this.template //but you can't query anything even if there is div
        //you can call only event listener
        console.log("Child Constructor called")
    }
     connectedCallback(){
        console.log("Child connectedCallback called")
        //window.addEventListener('click', this.handleClick)
        //const interval = window.setInterval()
        throw new Error('Loading of Child component failed')
     }

     renderedCallback(){
        console.log("Child renderedCallback called")
     }

     disconnectedCallback(){
         alert('Child disconnectedCallak called !!')
         window.removeEventListener('click', this.handleClick)
         window.clearInterval(interval)
     }
}