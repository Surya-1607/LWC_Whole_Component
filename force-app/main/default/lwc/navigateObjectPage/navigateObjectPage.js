import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'
import {encodeDefaultFieldValues} from 'lightning/pageReferenceUtils'

export default class NavigateObjectPage extends NavigationMixin(LightningElement) {
    navigateNewRecord(){
        this[NavigationMixin.Navigate]({
             type:'standard__objectPage',
             attributes:{
                objectApiName:'Contact',
                actionName:'new'
             }
        })
    }

    navigateNewRecordDefault(){
        const defaultValue = encodeDefaultFieldValues({
            FirstName:'Surya',
            LastName:'Singh',
            LeadSource:'Web'
        })
        this[NavigationMixin.Navigate]({
             type:'standard__objectPage',
             attributes:{
                objectApiName:'Contact',
                actionName:'new'
             },
             state:{
                defaultFieldValues: defaultValue
             }
        })
    }

    navigateListView(){
        this[NavigationMixin.Navigate]({
             type:'standard__objectPage',
             attributes:{
                objectApiName:'Contact',
                actionName:'list'
             },
             state:{
                filterName:'Recent'
             }
        })
    }

    navigateToFiles(){
        this[NavigationMixin.Navigate]({
             type:'standard__objectPage',
             attributes:{
                objectApiName:'ContentDocument',
                actionName:'home'
             }
        })
    }
}