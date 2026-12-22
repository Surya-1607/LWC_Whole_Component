trigger AccountTrigger on Account (before insert, after insert) {
    if(trigger.isBefore){
        if(trigger.isInsert){
            AccountHelper.BeforeInsert(Trigger.new);
        }
        }
     
    else if(trigger.isAfter){
        if(trigger.isInsert){
           AccountHelper.AfterInsert(Trigger.new); 
        }
    }
}