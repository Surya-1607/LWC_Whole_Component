public class voucher1 {
    
    public static List<Voucher__c> fetchVoucher()
    {
        
        return [select id,Voucher_Cost__c,Validity__c,Comments__c,Certification__r.Name from Voucher__c];
    }
    
   

}