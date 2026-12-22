public with sharing class BattleStation {
    
    @AuraEnabled
    public static List<Battle_Station__c> battles(){
        List<Battle_Station__c> bs=[Select Name, Project_Status__c, Weapons_Status__c from Battle_Station__c];
        return bs;
       
    }
}