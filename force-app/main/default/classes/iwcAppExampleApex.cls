public with sharing class iwcAppExampleApex {
 
    /*Using multiple parameter in apex  controller */
    @AuraEnabled
    public static Employee__c createEmployee(string cardName, string cardEmail, string cardExperience, string cardPrimary_Skill, string cardSecondary_Skill){
        Employee__c employeeObj = new Employee__c();
        employeeObj.Name=cardName;
        employeeObj.Email__c=cardEmail;
        employeeObj.Experience__c=cardExperience;
        employeeObj.Primary_Skill__c=cardPrimary_Skill;
        employeeObj.Secondary_Skill__c=cardSecondary_Skill;
 
        insert employeeObj;
        return employeeObj;
    }
}