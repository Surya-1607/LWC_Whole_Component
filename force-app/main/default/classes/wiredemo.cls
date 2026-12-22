public with sharing class wiredemo {
    
    @AuraEnabled(cacheable=true)
    Public static List<Studentb__c> getstudent(){
        List<Studentb__c> student= [Select Name__c, Enrollment__c, Total_Marks__c, Email__c, Mobile_No__c from Studentb__c];
        return student;

    }
}