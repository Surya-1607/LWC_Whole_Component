import { LightningElement, track } from 'lwc';
export default class LwcCalculator extends LightningElement {
     @track firstValue = '';
    @track secondValue = '';
    @track isAdded = false;

    handleInputChange(event) {
        this.firstValue = event.target.value;
    }

    handleAdd() {
        if (this.firstValue) {
            this.secondValue = this.firstValue;
            this.firstValue = '';
            this.isAdded = true;
        }
    }
}