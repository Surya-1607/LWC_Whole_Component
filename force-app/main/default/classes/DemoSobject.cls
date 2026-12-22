public class DemoSobject {

    public void myMethod(){
        
        //******sObject(Salesforce Object)****
        
        Account a1=new Account();
        Contact c1=new Contact();
        
        //using Dot Notation Method
        a1.Name='Demo Account';
        a1.NumberOfEmployees=5;
        system.debug('New Account'+a1);
        
        c1.FirstName='Ravi';
        c1.LastName='Kumar';
        c1.Languages__c='Hindi';
        system.debug('New Contact'+c1);
        
        //Through Constructor
        Account a2=new Account(Name='Amazon');
        Contact c2=new Contact(firstName='Ashok',lastName='Singh', Languages__c='English');
    }
}