trigger copyaccountbillingAddress on Contact (before insert) {
    Set<Id> accIds = new Set<Id>();
    List<Contact> conL = new List<Contact>();
    if(Trigger.isInsert & Trigger.isBefore){
        for(Contact con :Trigger.New){
            if(con.Role__c == 'Accountant' && con.AccountId != null){
                accIds.add(con.AccountId);
                conL.add(con);
           }
        }
    }
       
    List<Account> accList = [SELECT ID, BillingStreet, BillingCity, BillingState, BillingPostalCode FROM Account Where Id IN :accIds];
    Map<Id,Account> accMap = new Map<Id,Account>();
    for(Account acc : accList){
        accMap.put(acc.Id,acc);
    }
    for(Contact con :conL){
                    con.MailingStreet = accMap.get(con.AccountId).BillingStreet;
                    con.MailingCity = accMap.get(con.AccountId).BillingCity;
                    con.MailingState = accMap.get(con.AccountId).BillingState;
                    con.MailingPostalCode = accMap.get(con.AccountId).BillingPostalCode; 
    }
}