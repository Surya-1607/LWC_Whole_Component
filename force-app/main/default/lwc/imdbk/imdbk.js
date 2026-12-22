import { LightningElement, wire } from 'lwc';
import getmovies from "@salesforce/apex/imdbGetCallout.getmovies";

export default class Imdbk extends LightningElement {
   movies = [];
   searchText ='';
   error;
   //we use a wire adapter with an attribute to create a reactive connection between the component and Salesforce data. This allows the component to automatically update when the attribute (parameter) changes.
   /*@wire(getmovies, {searchText :'$searchText'} )     
    wiredgetmovies({ error, data }) {
        console.log('reached line 11');
        if (data) {
            console.log('reached line 13');
            this.movies = JSON.parse(data).result;
            //this.movies = data;
            console.log('data',data);
            console.log('movies', this.movies);
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.movies = [];
        }
    }*/

    searchHandler(event) {
        this.searchText = this.refs.searchInput?.value;
        //lwc:ref is used to receive value from input field in other action 
        console.log(this.searchText);
        
        getmovies({searchText :this.searchText}).then((data) => {
            console.log('reached line 11');
            if (data) {
                console.log('reached line 13');
                this.movies = JSON.parse(data).result;
                //this.movies = data;
                console.log('data',data);
                console.log('movies', this.movies);
                this.error = undefined;
            } else if (error) {
                this.error = error;
                this.movies = [];
            }
        }
        )

    }
}