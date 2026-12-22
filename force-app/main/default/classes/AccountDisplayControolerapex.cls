public class AccountDisplayControolerapex {
    public list<Account> accountlist{get;set;}
    public AccountDisplayControolerapex(){
        accountlist=[select Id, Name, AccountNumber,
                     BillingCountry,BillingState From Account];
    }

}