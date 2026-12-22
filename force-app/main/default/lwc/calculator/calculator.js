import { LightningElement, api, track } from 'lwc';
export default class Calculator extends LightningElement {
     
    @track isAdd = false;
    isSub = false;
    isMul = false;
    isDiv = false;
    @track res;
    @track summary;
    @track oldSummary;
    onchangeHandler(event){
        //console.log('event>>'+JSON.stringify(event));
        if(this.isAdd == true){
         this.summary = event.target.value;

        console.log('summ in add',this.summary);
        console.log('oldsumm in add',this.oldSummary);
        console.log('sum of two is',(this.oldSummary + this.summary));
          this.res = parseFloat(this.oldSummary) + parseFloat(this.summary);
         this.isAdd = false;
        console.log('is add in change handler');
        console.log(event.target.value);
        console.log('res',this.res);
        }

        else if(this.isSub == true){
            this.summary = event.target.value;
            this.res = parseFloat(this.oldSummary) - parseFloat(this.summary);
            this.isSub = false;
            console.log(this.summary, this.res, this.isSub, this.oldSummary);
       }
       else if(this.isMul == true){
        this.summary = event.target.value;
        this.res = parseFloat(this.oldSummary) * parseFloat(this.summary);
        this.isMul = false;
        console.log(this.summary, this.res, this.isMul, this.oldSummary);
       }

       else if(this.isDiv == true){
        this.summary = event.target.value;
        this.res = parseFloat(this.oldSummary) / parseFloat(this.summary);
        this.isDiv = false;
        console.log(this.summary, this.res, this.isDiv, this.oldSummary);
       }
       else{
        this.summary = event.target.value;
        console.log('in else of onchange handler');
        console.log(event.target.value);
        console.log('Summary',this.summary);

    }
    }

     opHandler(event){
        let op= event.target.name;
        console.log('op',op);
        if(op == 'ADD'){
            this.isAdd = true;
            this.oldSummary = this.summary;
            this.summary = null;
            console.log('button :', op )
        }

        else if(op == 'SUB'){
            this.isSub= true;
            this.oldSummary = this.summary;
            this.summary = null;
            console.log('button :', op )
        }
        else if(op == 'MUL'){
            this.isMul= true;
            this.oldSummary = this.summary;
            this.summary = null;
            console.log('button :', op )
        }
        else if(op == 'DIV'){
            this.isDiv = true;
            this.oldSummary = this.summary;
            this.summary = null;
            console.log('button :', op )
        }


     }
}