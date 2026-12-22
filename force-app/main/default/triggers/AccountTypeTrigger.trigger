trigger AccountTypeTrigger on Account (before insert) {
    
    for(Account a : Trigger.new)
    {
     if(a.Type=='Prospect')  
     {
         a.Industry='Banking';
     }
     else if(a.Type=='Installation Partner')  
     {
         a.Industry='Energy';
     }
     else if(a.Type=='Technology Partner')  
     {
         a.Industry='Education';
     }
        else{
            a.Industry='It';
        }
    }

}