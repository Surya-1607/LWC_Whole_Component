import { LightningElement } from 'lwc';
import htmlone from './lifeCycleHook.html';
import htmltwo from './LCH2.html';
import htmlthree from './LCH3.html';

export default class LifeCycleHook extends LightningElement {
    greeting = 'Hellow Good Morning';//Variable
    textValue;
    activePage=1;

    constructor()
    {
       super();
       console.log('Constructor Called');
    }

    connectedCallback()
    {
        console.log('connectedCallback Called')
    }

    renderedCallback()
    {
        console.log('renderedCallback Called')
    }

    
    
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

    handlePageone()
    {
      this.activePage = 2;
    }
    handlePagetwo()
    {
        this.activePage = 3;
    }
    handlePagethree()
    {
        this.activePage = 1;
    }

    render()
    {
        if(this.activePage ===1)
        return htmlone;
        else if(this.activePage === 2)
        return htmltwo;
        else if(this.activePage === 3)
        return htmlthree;
    }
}