public class SOQLExample {
    public void main(){
        list<Account> list1 = [SELECT id, Name, Numberofemployees from Account Limit 2];
        system.debug('Account Detail:'+list1);
        list<Account> list2 = [SELECT Name, Numberofemployees, Rating from Account where Rating='Hot'];
        system.debug('Account Detail:'+list2);
        
        
        list<College__c> list3 =[SELECT Name, College__c, College_old_name__c, Pin_Code__c, Total_Salary_Paid__c, Girls_Parcentile__c,CreatedDate
                                 from College__c where CreatedDate >=LAST_N_DAYS:10];
        system.debug('College Deatil:'+list3);
    }

}