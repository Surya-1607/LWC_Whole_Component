trigger stageUpdatedToClosedWon on Opportunity (before update) {
    
    for(opportunity opp: trigger.new){
        
        opportunity oldOpp = trigger.oldMap.get(opp.Id);
        Boolean oldOppIsWon = oldOpp.StageName.equals('Closed won');
        Boolean newOppIsWon =opp.StageName.equals('Closed won');
        if(!oldOppIsWon && newOppIsWon )
        {
            opp.IsValueCorrect__c=true;
        }
    }
}