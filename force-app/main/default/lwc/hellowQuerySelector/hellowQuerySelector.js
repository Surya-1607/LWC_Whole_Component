import { LightningElement } from 'lwc';

export default class HellowQuerySelector extends LightningElement {

    userNames = ["John", "Smith", "Mike", "Surya"]
    fetchDetailHandler(){
       const elem = this.template.querySelector('h1') //fetching h1 html tag
       elem.style.border="1px solid red";
       console.log(elem.innerText)


       const userElements = this.template.querySelectorAll('.name')//this will return node of elements
       const elements = Array.from(userElements)//converting node of elements in aaray
       elements.forEach(item=>{
        console.log(item.innerText)
        item.setAttribute("title", item.innerText)// providing dynamic properties to tag
       })

       // lwc:dom = "manual" demo
       const childElem = this.template.querySelector('.child')
       childElem.innerHTML='<p>Hey I am Child Element</p>'
    }
}