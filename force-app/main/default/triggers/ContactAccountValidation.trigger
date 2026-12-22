trigger ContactAccountValidation on Contact (before insert) {
    if(Trigger.New != null){
        insertAccountinContact.assignAccount(Trigger.New);
    }
}