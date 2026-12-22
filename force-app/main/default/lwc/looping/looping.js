import { LightningElement } from 'lwc';

export default class Looping extends LightningElement {
    carList =["Ford", "RangRover", "Bugati", "BMW"]

    
    //Iterator
    //array of boject
    ceoList = [
        {
            id :1,
            company : "Google",
            name : "Sunadr Pichai"
        },
        {
            id :2,
            company : "Apple",
            name : "Tim Cook"
        },
        {
            id :3,
            company : "Facebook",
            name : "Mark Zukerberg"
        },
        {
            id :4,
            company : "Amazon",
            name : "Jeff Bezos"
        },
    ]
}