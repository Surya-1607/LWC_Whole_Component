public class BatchDemo implements Database.Batchable<sObject>{
    
      public Database.QueryLocator start(Database.BatchableContext bc)
      {
         // string query ='Select id, Name, Type from Opportunity';
          return Database.getQueryLocator([select id, Name, Type from Opportunity]);
      }
    
    public void execute(Database.BatchableContext bc, List<Opportunity>scope){
        for(Opportunity opp:scope){
            opp.type='New Customer';
        }
        update scope;
    }
    
    public void finish(Database.BatchableContext bc){
        
    }
}