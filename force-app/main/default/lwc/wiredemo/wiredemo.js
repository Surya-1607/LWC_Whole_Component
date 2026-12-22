import { LightningElement, wire, track } from 'lwc';
import getstudent from '@salesforce/apex/wiredemo.getstudent';


const col=[
    {label:'Name',fieldName:'Name__c',type:'text'},
    {label:'Enrollment',fieldName:'Enrollment__c',type:'Number'},
    {label:'Phone',fieldName:'Mobile_No__c',type:'phone'},
    {label:'Email',fieldName:'Email__c',type:'	Email'}
];
export default class Wiredemo extends LightningElement {
 @track columns=col;
 @track wiredata=[];


 @wire(getstudent)
 wiredstudent({data, error}){
    if(data){
        this.wiredata=data;
    }
    else if(error){
        console.log("error occured")
    }
 }
}