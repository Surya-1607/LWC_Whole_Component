public class certification {
     
    @AuraEnabled(cacheable=true)// By this we can either use imperative or wire
    public static List<Account> fetchAccount(String search)
    {
        String searchItem = '%'+search+'%';
        return [select id,name,phone,Industry,AnnualRevenue from Account where name like : searchItem limit 1000];
    }

    @AuraEnabled(cacheable=true) // then only imperative can be utilised
    public static List<Contact> fetchContact()
    {
        
        return [select id,name,phone,email,account.name,accountid from Contact limit 1000];
    }

}