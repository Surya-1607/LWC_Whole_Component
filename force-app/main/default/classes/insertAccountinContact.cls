public class insertAccountinContact {
    public static void assignAccount(List<Contact> conList){
        for(Contact con : ConList){
            if(con.AccountId == null){
                con.addError('Each Contact must be assocaited with Account');
            }
        }
    }
}