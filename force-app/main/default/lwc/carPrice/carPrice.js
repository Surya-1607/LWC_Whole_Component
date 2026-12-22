import { LightningElement } from 'lwc';
import fetchCarModel from '@salesforce/apex/mainConnect.fetchCarModel';

import htmlone from './carPrice.html';
import htmltwo from './finalPrice.html';

const columns = [
    { label: 'Car Name', fieldName: 'Name', type: 'text' },
    { label: 'Engine Type', fieldName: 'Engine__c', type: 'text' },
    { label: 'Stage', fieldName: 'Stage__c', type: 'text' },

];

export default class CarPrice extends LightningElement {

    wiredResult;
    wiredError;
    columns=columns;
    carData=[];
    carVariantData=[
        { label: 'Alpha', value: 'Alpha', tax: 1.05},
        { label: 'Beta', value: 'Beta', tax: 1.10},
        { label: 'Gamma', value: 'Gamma', tax: 1.15},
    ];
    offRoadPrice=0;
    finalPrice=0;

    activePage=1;

    connectedCallback()
    {
        this.fetchTheCarModel();
    }


    findPrice()
    {
        if(this.value!='' && this.carVariant!='')
        {
            this.carData.forEach(Car_Model_Name__c=>{
                if(this.value==Car_Model_Name__c.label)
                {
                    this.carVariantData.forEach(variant=>{
                        if(this.carVariant==variant.value)
                        {
                            this.offRoadPrice=Car_Model_Name__c.Total_Price__c*variant.tax;
                            this.finalPrice = this.offRoadPrice*1.18;
                        }
                    });
                }
            });
        }
    }




    fetchTheCarModel()
    {
        fetchCarModel()
        .then(data=>{
            this.wiredResult=data;
            let result=[];
            data.forEach(dataItem => {
                let tempData = {};
                tempData.label=dataItem.Name;
                tempData.value=dataItem.Name;
                tempData.Total_Price__c=dataItem.Total_Price__c;
                result.push(tempData);
            });
            //console.log(result);
            this.carData=result;
            console.log(this.carData);
        })
        .catch(error=>{
            this.wiredError=error;
        });

    }



    value = '';

    get carModelOptions() {
        return this.carData;
    }

    handleChange(event) {
        this.value = event.detail.value;
    }


    carVariant = '';

    get options1() {
        return carVariantData;
    }

    handleCarVariantChange(event) {
        this.carVariant = event.detail.value;
    }


    getFinalPrice()
    {
        this.activePage=2;
        this.findPrice();

    }
    returnMainPage()
    {
        this.activePage=1;
    }

    render()
    {
        if(this.activePage===1)
        return htmlone;
        else if(this.activePage===2)
        return htmltwo;
    }

}