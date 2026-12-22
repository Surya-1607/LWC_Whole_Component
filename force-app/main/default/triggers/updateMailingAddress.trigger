trigger updateMailingAddress on Account (after update) {
    Map<Id,Account> accMap = new Map<Id,Account>();
    if(Trigger.isUpdate & Trigger.isAfter){
        for(Account acc : Trigger.New){
            if(acc.BillingAddress != trigger.oldMap.get(acc.Id).BillingAddress){
                accMap.put(acc.Id,acc);
            }
        }
    }
    List<Contact> conList = new List<Contact>();
        conList = [Select Id, AccountId, MailingStreet, MailingCity, MailingState, MailingPostalCode from Contact where AccountId IN :accMap.keySet()];
    List<Contact> conL = new List<Contact>();
    for(Contact con : conList){
        con.MailingStreet = accMap.get(con.AccountId).BillingStreet;
        con.MailingCity = accMap.get(con.AccountId).BillingCity;
        con.MailingState = accMap.get(con.AccountId).BillingState;
        con.MailingPostalCode = accMap.get(con.AccountId).BillingPostalCode;
        conL.add(con);
    }
    update conL;
}