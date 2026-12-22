public class SchedulableDemo implements Schedulable {
    
    public void execute(SchedulableContext sc){
        List<Account> accounts=[Select id from Account where CreatedDate= TODAY];
        delete accounts;
    }

}