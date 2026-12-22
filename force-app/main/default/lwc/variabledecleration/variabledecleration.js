import { LightningElement } from 'lwc';

export default class Variabledecleration extends LightningElement {
     myTitle="Saleseforce Surya";

     connectedCallback(){
        
        if(this.myTitle){
            var name="Surya";
            
        }
        window.alert("var Name:"+name)
     }
}