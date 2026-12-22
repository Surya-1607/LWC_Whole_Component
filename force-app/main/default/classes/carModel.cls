public with sharing class carModel {
    @AuraEnabled(cacheable=true)// By this we can either use imperative or wire
    public static List<Account> fetchAccount(String search)
    {
        String searchItem = '%'+search+'%';
        return [select id,name,phone,Industry,AnnualRevenue from Account where name like : searchItem limit 1000];
    }

    @AuraEnabled(cacheable=true) 
    public static List<Car_Model__c> fetchCarModel()
    {
        
        return [select id, Car_Model_Name__c, Colours__c, Display__c, Engine__c, Stage__c, Sunroof__c, Transmission__c, Total_Price__c from Car_Model__c where Stage__c ='Ready'];
    }
}