public with sharing class RequestController {
    public RequestController() {

    }

    @AuraEnabled(cacheable=true)
    public static List<Certification_Request__c> getRequestsList() {
        return [ SELECT Id, Name, Certification__r.Name, Employee__r.Name,  Voucher__r.Name, Due_Date__c, Status__c, Comments__c FROM Certification_Request__c ORDER BY Id LIMIT 10];
    }

    @AuraEnabled(cacheable=true)
    public static List<Certification_Request__c> getRequest(String searchTerm) {
        String searchTermLike = '%'+searchTerm+'%';
        return [ SELECT Id, Name, Certification__r.Name, Employee__r.Name, Comments__c FROM Certification_Request__c WHERE (Employee__r.Name LIKE :searchTermLike OR Certification__r.Name LIKE :searchTermLike)];
    }
}