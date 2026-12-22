import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'

export default class NavigateToRelatedRelationship extends NavigationMixin(LightningElement) {

    navigateToRelatedList(){
        this[NavigationMixin.Navigate]({
            type:'standard_recordRelationshipPage',
            attributes:{
                recordId:'0015g00000qQO6sAAG',
                objectApiName:'Account',
                relationshipApiName:'Contacts',
                actionName:'view'
            }
        })
    }
}