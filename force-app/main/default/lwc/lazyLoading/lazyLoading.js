import { LightningElement } from 'lwc';
import getopportunities from'@salesforce/apex/lazyLoadingOppController.getOpportunities';
const columns = [
    { label: 'Name', fieldName: 'Name'  },
    { label: 'StageName', fieldName: 'StageName'},
    { label: 'Amount', fieldName: 'Amount'},
    { label: 'CloseDate', fieldName: 'CloseDate' },
];

export default class LazyLoading extends LightningElement {
    column = columns;
    oppdata = [];
    rowoffset=0;
    rowlimit =10;
    isLoading =false;
    error;
    //@wire(getopportunities({offset : '$rowoffset', limitSize:'$limit'}))
    connectedCallback(){
        this.loadData();
    }

    loadData(){
        this.isLoading = true;
        getopportunities({offset : this.rowoffset, limitSize:this.rowlimit})
        .then(result => {
            console.log('apexResult :', result);
            if(result.length >0){
                this.oppdata=[...this.oppdata, ...result];
                this.rowoffset +=this.rowlimit;
            }
            

        }).catch((error) => {
            this.error = error;
            this.oppdata = undefined;
        });
        this.isLoading =false;
                
    }
    loadMoreData(event){
        const target = event.target;
        target.isLoading = true
        this.loadData();
        target.isLoading = false;
    }
}