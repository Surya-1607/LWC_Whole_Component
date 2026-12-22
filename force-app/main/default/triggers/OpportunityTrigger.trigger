trigger OpportunityTrigger on Opportunity (before update) {
    
    for(Opportunity oldopp : Trigger.old)
    {
        for(Opportunity newopp : Trigger.new)
        {
            if(oldopp.id== newopp.id && oldopp.LeadSource !=newopp.LeadSource)
            {
                newopp.LeadSource.adderror('Lead Source Cannot be Changed');
            }
        }
    }

}