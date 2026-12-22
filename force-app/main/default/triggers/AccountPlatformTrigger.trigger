trigger AccountPlatformTrigger on Account (after update) {
    if(Trigger.isAfter && Trigger.isUpdate){
        List<Account_Platform_Event__e> plEventList = new List<Account_Platform_Event__e>();
        for(Account a: Trigger.new){
            //Create an instance of the event and store it in the newsEvent variable
            Account_Platform_Event__e plEvent = new Account_Platform_Event__e();
            plEvent.Account_Name__c	= a.Name;
            plEvent.Phone__c = a.Phone;	
            plEvent.Salary__c = a.AnnualRevenue;
            plEventList.add(plEvent);
        }
        if(plEventList.size()>0){
            //Call method to publish events
            List<Database.SaveResult> srList =EventBus.publish(plEventList);
        }
    }
}