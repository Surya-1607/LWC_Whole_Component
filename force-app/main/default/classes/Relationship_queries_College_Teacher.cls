public class Relationship_queries_College_Teacher {
    public static void main(){
        //Fetching data from parent to child
         list<College__c> listr1=[SELECT Name, College_old_name__c, Country__c, Pin_Code__c, (Select Name, Salary__c from Teachers__r) from College__c];
        system.debug('Apportunities:'+listr1);
        List<Teacher__c> Teahlist= new List<Teacher__c>();
        for(College__c col:listr1){
            system.debug('Account Name::'+col.Name);
            Teahlist.addAll(col.Teachers__r); 
        }
       /* for(Teachers__r teach:Teahlist){
            system.debug('Teacher Name:'+teach.Name);
            system.debug('Teacher Salary:'+teach.Salary__c);
        }*/
        
        //Fetching data from child to parent 
        /*list<Teacher__c> listr2=[SELECT Name, Salary__c, College__r.Name, College__r.Country__c, College__r.Pin_Code__c from Teacher__c];
        system.debug('Apportunities:'+listr2);*/
    }

}