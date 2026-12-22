import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'
export default class NavigateToWebPage extends NavigationMixin(LightningElement) {

    navigateToWebPage(){
        /*this[NavigationMixin.Navigate]({
            type:"standard__webPage",
            attribute:{
                url:"https://www.salesforcetroop.com"
            }
        })*/
        window.open('https://www.salesforcetroop.com', '_blank')
    }
}