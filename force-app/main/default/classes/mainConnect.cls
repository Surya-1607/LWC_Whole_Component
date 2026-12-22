public with sharing class mainConnect {
    // public mainConnect() {

    // }

    @AuraEnabled(cacheable=true)
    public static List<Car_Model__c> fetchCarModel(){
        List<Car_Model__c> li = [select Id, Name,Car_Model_Name__c,Engine__c,Stage__c,Total_Price__c,Car_Name__c from Car_Model__c where Stage__c = 'Launched'];
        return li;
    }

    @AuraEnabled(Cacheable = true)
    public static List<Contact> fetchContact()
    {
        return [Select Id,AccountId,Name,Phone,Email,Account.Name from Contact];
    }
}