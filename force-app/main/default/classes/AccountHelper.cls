public class AccountHelper {
    
    public static void BeforeInsert(list<Account> acclist){
        for(Account a: acclist){
            if(a.Industry=='Technology'){
                a.Rating='Hot';
                a.Ownership='Public';
                a.Type='Technology Partner';
            }
            else{
                a.Rating='Cold';
                a.Ownership='Private';
                a.Type='Other';
            }
        }
    }
    public static void AfterInsert(list<Account> acclist){
        List<Opportunity> opplist = new List<Opportunity>();
        For(Account acc: acclist){
        Opportunity opp = new Opportunity();
            opp.Name='Vinay';
            opp.AccountId=acc.Id;
            opp.CloseDate=date.today();
            opp.StageName='Qualification';
            opplist.add(opp);
            
        }
        if(opplist.size()>0){
            insert opplist;
        }
    }
        
    

}