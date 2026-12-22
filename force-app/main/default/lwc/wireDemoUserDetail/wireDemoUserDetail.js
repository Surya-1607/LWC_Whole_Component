import { LightningElement, wire } from 'lwc';
import USER_ID from '@salesforce/user/Id';
import {getRecord} from 'lightning/uiRecordApi';
import NAME_FIELD from '@salesforce/schema/User.Name';
import EMAIL_FIELD from '@salesforce/schema/User.Email';
const FIELDS=[NAME_FIELD,EMAIL_FIELD];

export default class WireDemoUserDetail extends LightningElement {
    userId=USER_ID;
    userDetail;
    @wire(getRecord,{
        recordId: '$userId',
        fields: FIELDS
    })
    userDetailHAndler({data,error}){
        if(data){
            this.userDetail=data.fields;
            console.log('User Name: '+this.userDetail.Name.value);
            console.log('User Email: '+this.userDetail.Email.value);
        }
        if(error){
            console.error(error);
        }
    }

    @wire(getRecord,{
        recordId: '$userId',
        fields: FIELDS
    })
    userDetailProperty;

}
