import { LightningElement,track } from 'lwc';

export default class Parentcmp extends LightningElement {
    @track searchValue;
    handleSearchValue(event){
        this.searchValue=event.detail;
    }
}