import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'

export default class NavigateToVfPage extends NavigationMixin(LightningElement) {

    navigateToVfPage(){
        this[NavigationMixin.Navigate]({
            type:"standard__webPage",
            attribute:{
                url:"/apex/navigateVfPage"
            },
            state:{
                "c__id":"454684355436"
            }
        }).then(generatedUrl=>{ //this method return promise and generate a url, so we use then method
              console.log(generatedUrl)
              window.open(generatedUrl, "_blank")
        })    
    }
}