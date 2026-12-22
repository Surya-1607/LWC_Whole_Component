import { LightningElement, api, track } from 'lwc';
export default class NewCalculator extends LightningElement {
    mAdd = false;
    mSub = false;
    mMul = false;
    mDiv = false;
    isAdd = false;
    isSub = false;
    isMul = false;
    isDiv = false;
    @track res;
    @track summary;
    @track oldSummary;
    onchangeHandler(event){
        if(this.isAdd == true){
         this.summary = event.target.value;
          this.res = parseFloat(this.res) + parseFloat(this.summary);
         this.isAdd = false;
        }

        else if(this.isSub == true){
            this.summary = event.target.value;
            this.res = parseFloat(this.res) - parseFloat(this.summary);
            this.isSub = false;
            console.log(this.summary, this.res, this.isSub, this.oldSummary);
       }
       else if(this.isMul == true){
        this.summary = event.target.value;
        this.res = parseFloat(this.res) * parseFloat(this.summary);
        this.isMul = false;
        console.log(this.summary, this.res, this.isMul, this.oldSummary);
       }

       else if(this.isDiv == true){
        this.summary = event.target.value;
        this.res = parseFloat(this.res) / parseFloat(this.summary);
        this.isDiv = false;
        console.log(this.summary, this.res, this.isDiv, this.oldSummary);
       }
       else{
        this.summary = event.target.value;
        this.res = this.summary;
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
            
            this.oldSummary = this.res;
            this.summary = null;
            this.mAdd = true;
            this.mSub = false;
            this.mMul = false;
            this.mDiv = false;
            console.log('button :', op )
        }

        else if(op == 'SUB'){
            this.isSub= true;
            this.oldSummary = this.res;
            this.summary = null;
            this.mAdd = false;
            this.mSub = true;
            this.mMul = false;
            this.mDiv = false;
            console.log('button :', op )
        }
        else if(op == 'MUL'){
            this.isMul= true;
            this.oldSummary = this.res;
            this.summary = null;
            this.mAdd = false;
            this.mSub = false;
            this.mMul = true;
            this.mDiv = false;
            console.log('button :', op )
        }
        else if(op == 'DIV'){
            this.isDiv = true;
            this.oldSummary = this.res;
            this.summary = null;
            this.mAdd = false;
            this.mSub = false;
            this.mMul = false;
            this.mDiv = true;
            console.log('button :', op )
        }


     }
}