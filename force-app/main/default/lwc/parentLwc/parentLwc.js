import { LightningElement } from 'lwc';

export default class ParentLwc extends LightningElement {

    connectedCallback()
    {
        console.log('Child Data Called');
        console.log(this.template.querySelector('c-child-lwc').message1);
    }
}