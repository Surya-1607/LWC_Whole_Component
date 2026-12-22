import pubSub from 'c/pubSub'
import { api } from 'lwc';

export default class PubsubComponentA extends LightningElement {
    message
    inputHandler(event){
        this.message= event.target.value
    }

    publishHandler(){
        pubSub.publish('ComponentA', this.message)
    }

}