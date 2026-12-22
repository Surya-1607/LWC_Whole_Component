trigger trigger4 on Certification_Request__c (before insert) {

        if((Trigger.isBefore) && (Trigger.isInsert))
        {
            DuplicateCertificationHandlers.checkDuplicateRecord(Trigger.new);
            DuplicateCertificationHandlers.checkDuplicateEmployee(Trigger.new);
       

}
}