trigger AccountonCreationofContact on Contact (after insert) {
    
    List<Account>lacc=new List<Account>();
    for(Contact con: Trigger.New){
        if(con.AccountId==null){
            Account acc=new Account();
            acc.Name= 'Vipul';
            acc.Phone=con.Phone;
            lacc.add(acc);
        }
    }
    insert lacc;
}