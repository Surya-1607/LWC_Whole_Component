public class Batch_Example1 implements Database.Batchable<sObject>{
    
    public Database.QueryLocator start(Database.BatchableContext bc){
        return Database.getQueryLocator([Select Name, Rating,
                                         Ownership From Account]);
    }
    
    public void execute(Database.BatchableContext bc, List<Account>acclist){
        for(Account acc:acclist){
            acc.Rating='Cold';
            acc.Ownership='Private';
        }
        update acclist;
    }
    
    public void finish(Database.BatchableContext bc){
        
    }
    

}