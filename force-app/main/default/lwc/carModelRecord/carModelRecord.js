import { LightningElement } from 'lwc';
import fetchCarModel from '@salesforce/apex/mainConnect.fetchCarModel';

const columns = [
    { label: 'Car Name', fieldName: 'CarName', type: 'text' },
    { label: 'Model', fieldName: 'RecordUrl',type:'url',typeAttributes:{label:{fieldName:'Name'}}},
    { label: 'Engine Type', fieldName: 'Engine__c', type: 'Picklist' },
    { label: 'Stage', fieldName: 'Stage__c', type: 'Picklist' },

];
const pageSize=2;


export default class CarModelLwc extends LightningElement {

    wiredResult;
    wiredError;
    columns=columns;
    fullResult;

    startSize=0;
    endSize=pageSize;

    connectedCallback()
    {
        console.log("Hello");
        this.fetchTheCarModel();

    }

    fetchTheCarModel()
    {
        fetchCarModel()
        .then(data=>{
            let result=[];
            data.forEach(dataItem => {
                let tempData ={};
                tempData.id=dataItem.id;
                tempData.Name=dataItem.Name;
                tempData.Fuel__c=dataItem.Fuel__c;
                tempData.CarName=dataItem.Car__r.Name;
                tempData.Stage__c = dataItem.Stage__c;
                tempData.RecordUrl='/detail/'+dataItem.Id;
                result.push(tempData);
            });
            this.fullResult=result;
            
            this.wiredResult =  this.fullResult.slice(this.startSize,this.endSize);
            this.template.querySelectorAll('lightning-button')[1].disabled= false;

            console.log(result);
        })
        .catch(error=>{
            this.wiredError=error;
        });

    }


    getPreviousData()
    {
        this.startSize = this.startSize - pageSize;
        this.endSize = this.endSize - pageSize;
        this.wiredResult =  this.fullResult.slice(this.startSize,this.endSize);
        
        if(this.startSize===0)
            this.template.querySelectorAll('lightning-button')[0].disabled= true;
        
        if(this.endSize<this.fullResult.length)
            this.template.querySelectorAll('lightning-button')[1].disabled= false;


    }

    getNextData()
    {
        this.startSize = this.startSize + pageSize;
        this.endSize = this.endSize + pageSize;
        this.wiredResult =  this.fullResult.slice(this.startSize,this.endSize);
        this.template.querySelectorAll('lightning-button')[0].disabled= false;
        
        if(this.endSize>=this.fullResult.length)
            this.template.querySelectorAll('lightning-button')[1].disabled= true;

    }
}