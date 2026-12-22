import { LightningElement } from 'lwc';

const col=[
    {label:'Name', type:'text'},
    {label:'Phone', type:'phone'}
]
export default class PersonTable extends LightningElement {
data=phone;
columns=col;
}