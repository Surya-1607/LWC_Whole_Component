import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'

export default class NavigateTwoLwc extends NavigationMixin(LightningElement) {

    navigateToLwcPage(){
        var defination={
            componentDef:'c:navigationLwcTarget', //Calling LWC cmp in js
            attributes: {
                recordId:'4543764096546'// sending this recordid to navigationLwcTarget cmp
            }
        }
        this[NavigationMixin.Navigate]({
            type:'standard_webPage',
            attributes:{
                url:'/one/one.app#'+btoa(JSON.stringify(defination)), //converting object to string then to binary for url 
            }
        })
    }
}