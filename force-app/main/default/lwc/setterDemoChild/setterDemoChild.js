import { LightningElement, api } from 'lwc';

export default class SetterDemoChild extends LightningElement {
    userDetail
    @api 
    get detail(){
        return this.userDetail
    } 
    set detail(data){
        // data.age = data.age*2  (to mutate the object we have to create a shallow copy of data)
        let newAge = data.age*2 
        this.userDetail = {...data, age:newAge, "location":"Pune"}// spread operator
    }
}