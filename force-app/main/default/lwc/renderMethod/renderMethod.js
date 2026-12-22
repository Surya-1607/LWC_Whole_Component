import { LightningElement } from 'lwc';
import signInTemplate from './signInTemplate.html'
import signUpTemplate from './signUpTemplate.html'
import renderTemplate from './renderMethod.html'

export default class RenderMethod extends LightningElement {

    selectedButton=''
    render(){
        return this.selectedButton ==='SignUp' ? signUpTemplate :// we can return reference template in render method 
               this.selectedButton ==='SignIn' ? signInTemplate :
               renderTemplate
    }

    handleClick(event){
         this.selectedButton=event.target.label
    }

    sumbitHandler(event){
        console.log(`${event.target.label} Successfully!!`) // String interpolation
    }
}