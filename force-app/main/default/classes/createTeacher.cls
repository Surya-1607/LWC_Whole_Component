public class createTeacher {
    public String TeaName{get; set;}
    public double TeaSalary{get; set;}
    
    
    public void SavetheRecord(){
        Teacher__c a=new Teacher__c();
        a.Name=TeaName;
        a.Salary__c=TeaSalary;
        //a.College__c=TeaCollege;
        insert a;
    }

}