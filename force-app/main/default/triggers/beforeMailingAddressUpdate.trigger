trigger beforeMailingAddressUpdate on Contact (before update) {
    Set<Id> accSet = new Set<Id>();
    if(trigger.isBefore & trigger.isUpdate){
        for(Contact con :Trigger.New){
            if(con.Role__c =='Accountant' && con.Role__c != trigger.oldMap.get(con.Id).Role__c && con.AccountId !=null){
                accSet.add(con.AccountId);
            }
        }
    }
    Map<Id,Account> accMap = new Map<Id,Account>();
    List<Account> accL = [SELECT Id, BillingStreet, BillingCity, BillingState, BillingPostalCode FROM Account Where Id IN :accSet];
    for(Account acc: accL){
        accMap.put(acc.Id,acc);
    }
    for(Contact con :Trigger.New){
        con.MailingStreet = accMap.get(con.AccountId).BillingStreet;
                    con.MailingCity = accMap.get(con.AccountId).BillingCity;
                    con.MailingState = accMap.get(con.AccountId).BillingState;
                    con.MailingPostalCode = accMap.get(con.AccountId).BillingPostalCode;
                    
    }
}