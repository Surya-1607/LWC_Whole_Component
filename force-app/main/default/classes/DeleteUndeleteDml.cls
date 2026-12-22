public class DeleteUndeleteDml {
    public static void del(){
        //Account a = new Account(Name='Ravi');
        //insert a;
        
        /*list<Account> acclist = new list<Account>();
            Account b=new Account(Name='Amit', Rating='Cold', Type='Prospecting');
            acclist.add(b);
        insert acclist;*/
        
        // Account[] unde=[SELECT Name from Account WHERE Name = 'Ravi'];
         //delete unde;
         Account unde=[SELECT Name from Account WHERE Name = 'Ravi'];
         undelete unde;
    }
}