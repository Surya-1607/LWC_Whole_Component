public class createAccount {
    
    public static List<Account> insertNewAccount(){
        List<Account> lacc = new List<Account>();
        for(Integer i=0; i<10; i++){
        Account acc= new Account();
        acc.Name='surya'+i;
        acc.BillingState='uttar Pradesh';
            lacc.add(acc);
        }
        insert lacc;
        return lacc;
    }

}