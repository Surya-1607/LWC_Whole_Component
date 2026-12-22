public class DemoSobjectstudent {
    public static void entry(){
        Students__c s1=new Students__c();
        s1.Name__c='Ravi';
        s1.English_Marks__c=56;
        s1.Hindi_Marks__c=67;
        //s1.Avg_Marks__c=59;
        //s1.College__c='Hbtu';
        
        system.debug(s1);
        
    }
}