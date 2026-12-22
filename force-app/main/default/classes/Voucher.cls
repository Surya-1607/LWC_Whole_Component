public with sharing class Voucher {
     @AuraEnabled // then only imperative can be utilised
    public static List<Voucher__c> fetchVoucher()
    {
        
        return [select id,Name,Voucher_Cost__c,Validity__c,Comments__c,Certification__r.Name from Voucher__c];
    }

}