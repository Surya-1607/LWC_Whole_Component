public with sharing class lazyLoadingOppController {
    @AuraEnabled
    public static List<Opportunity> getOpportunities(Integer offset, Integer limitSize) {

        return [SELECT Id, Name, StageName, Amount, CloseDate FROM Opportunity LIMIT :limitSize OFFSET :offset];


    }
}