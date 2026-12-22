public with sharing class ContactController {
    
    @AuraEnabled(cacheable=true)// By this we can either use imperative or wire
    public static List<Contact> getContacts()
    {
        
        return [select id,FirstName,LastName,email from Contact];
    }
}