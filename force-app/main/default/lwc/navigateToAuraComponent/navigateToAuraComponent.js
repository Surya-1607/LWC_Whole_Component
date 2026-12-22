import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'

export default class NavigateToAuraComponent extends NavigationMixin(LightningElement) {

    navigateToAura(){
        this[NavigationMixin.Navigate]({
            type:"standard__component",
            attribute:{
                componentName:"c__auraNavigation"
            },
            state:{
                "c__id":"454684355436"
            }
        })
    }
}