public class UpsertDML {
    public static void main(){
        /*List<Account> aclist=[select Name, rating from Account];
        for(Account a:aclist)
        {
            a.name=a.name+'16';
        }
        
        Account acc=new Account();
        acc.Name='Arun';
        acc.Rating='Hot';
        aclist.add(acc);
        
        upsert aclist;*/
        
        Account delacc=[SELECT Name from Account WHERE Name = 'Arun'];
        delete delacc;
        
    }

}