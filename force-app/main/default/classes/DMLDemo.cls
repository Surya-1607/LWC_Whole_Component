public class DMLDemo {
    public static void ins(){
        Account a = new Account(Name='Ravi');
        insert a;
        
        list<Account> acclist = new list<Account>();
        for(integer i=1; i<=20; i++){
            Account b=new Account(Name='Amit'+i, Rating='Cold', Type='Prospecting');
            acclist.add(b);
        }
        insert acclist;
    }

}