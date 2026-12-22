import { LightningElement } from 'lwc';

export default class QuizzApp extends LightningElement {

    selected ={} // for storing answers
    correctAnswers = 0 //to show the result
    isSubmitted = false // to show the number of correct answer untill sumbit action
    myQuestions=[
        {
            id:"Question:1",
            question:"which one of the following is not a template loop?",
            answers:{
                a:"for:each",
                b:"iterator",
                c:"map loop"
            },
            correct_Answer:"c"
        },
        {
            id:"Question:2",
            question:"which of the file is invalid in LWC component folder?",
            answers:{
                a:".svg",
                b:".apex",
                c:".js"
            },
            correct_Answer:"b"
        },
        {
            id:"Question:3",
            question:"which one of the following is not a directive?",
            answers:{
                a:"for:each",
                b:"if:true",
                c:"@track"
            },
            correct_Answer:"c"
        }
    ]
    //changehandler get's called on every click on the options
    changeHandler(event){
          console.log("name", event.target.name)
          console.log("value", event.target.value)
          const {name, value} = event.target
          //const name =event.target.name
          //const value =event.target.value
          this.selected ={...this.selected, [name]:value}
          //this.selected={"question1:"a"}
    }
    // used for disabling the sumbit button
    get allNotSelected(){
        return !(Object.keys(this.selected).length ===this.myQuestions.length)
    }
    //form sumbit answer
    sumbitHandler(event){
          event.preventDefault()
          let correct = this.myQuestions.filter(item=>this.selected[item.id] ===item.correct_Answer)
          // filtering corrct answers
          this.correctAnswers = correct.length
          this.isSubmitted =true //his will display the answer
          console.log(this.correctAnswers)
    }
    // for applying dynamic styling to our result
    get isScoreFull(){
        return `slds-text-heading_large ${this.myQuestions.length === this.correctAnswers?
        "slds-text-color_success":"slds-test-color_error"}`  //we are using string interpolation 
        //and ternary operator to chage the color based on comparision
    } 
    //form reset handler
    rejectHandler(){
        this.selected = {}
        this.correctAnswers = 0
        this.isSubmitted =false //his will remove the displayed answer
    }
    
}