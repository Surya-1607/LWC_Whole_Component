trigger ContactWithoutAccountTrigger on Contact (after insert) {
    
    List<Account> acclistToInsert = new List<Account>();
    For(Contact con: Trigger.New){
        if(con.AccountId ==null){
            Account acc =new Account();
            acc.Name='Ramesh';
            acc.Phone=con.Phone;
            acclistToInsert.add(acc);
        }
    }
    if(!acclistToInsert.isEmpty()){
        insert acclistToInsert;
    }

}