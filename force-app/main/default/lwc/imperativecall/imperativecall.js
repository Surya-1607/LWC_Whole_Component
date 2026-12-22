import { LightningElement } from 'lwc';
import battles from '@salesforce/apex/BattleStation.battles';

const col=[
    {label:'Name',fieldName:'Name__c',type:'text'},
    {label:'Enrollment',fieldName:'Enrollment__c',type:'Number'},
    {label:'Phone',fieldName:'Mobile_No__c',type:'phone'},
    {label:'Email',fieldName:'Email__c',type:'	Email'}
];
export default class Imperativecall extends LightningElement {

    columns=col;
    impdata=[];
    imperror;

    fetchbattleStation(){
        {
            battle()// once apex class has run
            .then(data =>{
                this.impdata=data;
            }) //receiving the response- returned from class
            .catch(error =>{
                this.imperror=error; 
            }) //any issue will be capture by catch
        }
    }
           
        
        
    }