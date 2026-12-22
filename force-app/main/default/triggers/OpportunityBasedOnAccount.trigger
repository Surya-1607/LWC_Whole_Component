trigger OpportunityBasedOnAccount on Account (after insert, after update) {
    
    if((Trigger.isInsert)&&(Trigger.isAfter)){
        List<Opportunity> lopp = new List<Opportunity>();
        for(Account acc : Trigger.new){
            if(acc.Industry == 'Agriculture'){
            Opportunity opp= new Opportunity(Name= acc.Name + 'opp', AccountId =acc.Id, StageName= 'Prospecting', 	Amount= 0,
                                          CloseDate = System.today() + 90 );
                lopp.add(opp);
                }
        }
        if(lopp.isEmpty() == false){
        insert lopp;
            }
    }
        
        if((Trigger.isUpdate) && (Trigger.isInsert)){
            List<Opportunity> lopp = new List<Opportunity>();
            for(Account accc : Trigger.new){
                if(accc.Industry != Trigger.oldMap.get(accc.Id).Industry && accc.Industry =='Agriculture'){
                   Opportunity opp= new Opportunity(Name= accc.Name + 'opp',StageName= 'Prospecting', 	Amount= 0,
                                          CloseDate = System.today() + 90  );
                lopp.add(opp); 
                }
            }
            if(lopp.isEmpty() == false){
        insert lopp;
            
        }

}
}