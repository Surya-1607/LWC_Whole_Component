import { LightningElement } from 'lwc';
import getoppoortunities from '@salesforce/apex/navigationHandler.getOpportunities';
import { updateRecord} from 'lightning/uiRecordApi';

const columns = [
    { label: 'Name', fieldName: 'Name'  },
    { label: 'StageName', fieldName: 'StageName', editable: true},
    { label: 'Amount', fieldName: 'Amount', editable: true},
    { label: 'CloseDate', fieldName: 'CloseDate' },
];

export default class OppPagination extends LightningElement {
    columns = columns;
    opportunities = [];
    error;
    pageSize=20;
    pageNumber=1;
    draftValues;
    allDraftValues;
    connectedCallback() {
        this.loadOpportunities();
    }

    loadOpportunities() {
        getoppoortunities({ pageNumber: this.pageNumber, pageSize: this.pageSize })
            .then((data) => {
                this.opportunities = data;
                this.error = undefined;
                console.log('opportunities:', data);
            })
            .catch((error) => {
                this.error = error;
                this.opportunities = undefined;
                 console.log('errer..............############:', error);
            });
    }

    nextPageHandler(){
        this.pageNumber = this.pageNumber + 1;
        this.loadOpportunities();
    }

    previousPageHandler(){
        this.pageNumber = this.pageNumber - 1;
        this.loadOpportunities();
    }

    get isPreviousDisabled(){
        return this.pageNumber <= 1;
    }

    onsaveHandler(event){
        const drafts = event.detail.draftValues;
          console.log('recordInput:', drafts);
        try{
            Promise.all(drafts.map(record => updateRecord({ fields: { ...record } })));
            console.log('Updated records:', drafts);
            this.draftValues = [];
            this.loadOpportunities();
        }
        catch(error){
            console.error('Error updating records:', error);
        }
        
    }
}
    
    