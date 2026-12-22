trigger ApexTrigger on Account (before insert) {
    
    for(Account a : Trigger.new)
    {
        a.NumberofEmployees=100;
        a.Type='Prospect';
    }

}