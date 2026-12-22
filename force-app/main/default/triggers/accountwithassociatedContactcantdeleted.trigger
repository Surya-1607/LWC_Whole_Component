trigger accountwithassociatedContactcantdeleted on Account (before delete) {
    if(Trigger.isBefore && Trigger.isDelete)
    {
       Map<Id, Account> mapAcc = new Map<Id, Account>([select Id, (Select Id From Contacts) from Account where Id IN :Trigger.oldMap.keySet()]);
    
    
    for(Account acc : Trigger.old){
        if(!mapAcc.get(acc.Id).Contacts.isEmpty()){
            acc.addError(' Account with associated Contact can not be deleted');
        }
    }
    }

}