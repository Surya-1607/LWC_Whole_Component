public class DuplicateCertificationHandlers {
     public static void checkDuplicateEmployee(List<Certification_Request__c> certiRequestList){
        try{
            set<string> certification=new set<string>();
            for( 
                Certification_Request__c c:certiRequestList){
                    if(c.Status__c=='Draft'){
                        certification.add(c.Certification__c);
                    } 
                }
            List<Certification_Request__c>newEmployee=[Select Certification__c from Certification_Request__c where Certification__c IN:certification];
            if(newEmployee.size()>0){
                certiRequestList[0].addError('This certification has already selected');
            }
        }catch(exception ex){
            
        }
     }
    
    public static void checkDuplicateRecord(List<Certification_Request__c> certiRequestList){
        try{
            set<string> certification=new set<string>();
            for( 
                Certification_Request__c c:certiRequestList){
                    if(c.Status__c=='Draft'){
                        certification.add(c.Certification__c);
                    } 
                }
            List<Certification_Request__c>newRecord=[Select Certification__c from Certification_Request__c where Certification__c IN:certification];
            if(newRecord.size()>0){
                certiRequestList[0].addError('This certification has already selected');
            }
        }catch(exception ex){
            


}
    }
}