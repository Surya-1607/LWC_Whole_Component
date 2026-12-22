public class MergeDemo {
    public static void main(){
     List<Account> alist=[select Name from Account Limit 2];
        Account a=alist[0];
        Account b=alist[1];
        merge a b;
    }

}