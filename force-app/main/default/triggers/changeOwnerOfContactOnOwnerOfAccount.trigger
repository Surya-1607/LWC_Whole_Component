trigger changeOwnerOfContactOnOwnerOfAccount on Account (after insert) {
    
    if((Trigger.isAfter)&&(Trigger.isAfter)) {
        List<Id> accountIds = new List<Id>();
        
        for(Account acc : Trigger.new){
            if(acc.ownerId != Trigger.oldMap.get(acc.Id).OwnerId){
                accountIds.add(acc.Id);
            }
        }
        if(accountIds.size() !=0) {
            List<Contact> lcon = [Select Id, OwnerId, AccountId from Contact Where AccountId In : accountIds];
            for(Contact con:lcon ){
                con.OwnerId= Trigger.newMap.get(con.AccountId).OwnerId;
            }
            update lcon;
        }
    }

}