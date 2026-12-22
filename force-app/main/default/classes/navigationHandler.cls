public with sharing class navigationHandler {
    @AuraEnabled
    public static List<Opportunity> getOpportunities(Integer pageNumber, Integer pageSize) {
        Integer offset = (pageNumber - 1)*pageSize;
        return [SELECT Id, Name, StageName, Amount, CloseDate FROM Opportunity LIMIT :pageSize OFFSET :offset];

    }
}