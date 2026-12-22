public class StudentController {
    public list<Students__c> studentList{set;get;}
    
    public StudentController(){
        studentList=[select Name__c, Student_year__c,
                  College__c, X12th_Percentage__c from Students__c];
    }

}