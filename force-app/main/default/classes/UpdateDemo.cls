public class UpdateDemo {
    public static void updat(){
        list<Account> acclist= [Select Name from Account where CreatedDate=Today];
        
        for(Account a:acclist){
            a.Name=a.Name+'Updated';
        }
        Update acclist;
    }

}