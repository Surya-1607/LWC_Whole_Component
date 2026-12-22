import { LightningElement, wire } from 'lwc';
import getmovies from "@salesforce/apex/imdbGetCallout.getmovies";

export default class ImdbMoive extends LightningElement {
   
   movies = [];
   searchText;
   error;
   
   @wire(getmovies, {searchText :'$imdbText'} )     
    wiredgetmovies({ error, data }) {
        if (data) {
            this.movies = data.JSON.parse(data);;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.movies = undefined;
        }
    }

    onchangeHandler(event){
        this.searchText = event.target.value;
    }

    

   
}