import { LightningElement } from 'lwc';

export default class FirstLwc extends LightningElement {

    greeting = 'Hellow Good Morning';//Variable
    textValue;
    
    handleButtonClick()
    {
        
        if(this.greeting === 'Hellow Good Morning')
        this.greeting = 'Hellow Good Afternoon';
        else
        this.greeting = 'Hellow Good Morning';
        //alert('Button is pressed');
    }
    
    handleInputEvent(event)//parameteised function variable parameter=event
    {
       this.textValue = event.target.value; //target will target the input get the value out of this
       //console.log(this.textValue);
    }

}