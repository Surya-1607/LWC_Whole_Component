public class PreventContactDeleteonHelper {
    public static void throwerror(List<Account> accList){
         Set<Id> accountId = new Set<Id>();
        for(Account acc : accList){
            accountId.add(acc.Id);
        }
        
        Map<Id, List<Contact>> accountstoUndeleteMap = new Map<Id, List<Contact>>();
        
    }
}