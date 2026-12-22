trigger ContactTrigger on Contact (before insert, before update) {
    
    if(trigger.isBefore){
        if(trigger.isInsert){
            ConHelper.beforeInsert(Trigger.new);
        }
        else if(trigger.isUpdate){
            ConHelper.beforeUpdate(Trigger.new);
        }
    }

}