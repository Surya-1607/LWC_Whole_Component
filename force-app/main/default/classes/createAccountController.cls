public class createAccountController {
    public String AccName{get; set;}
    public Integer AccEmployees{get; set;}
    public String AccRating{get; set;}
    public String AccPhone{get; set;}
    public String AccType{get; set;}
    
    public void SavetheRecord(){
        Account a=new Account();
        a.Name=AccName;
        a.NumberOfEmployees=AccEmployees;
        a.Rating=AccRating;
        a.Phone=AccPhone;
        a.Type=AccType;
        insert a;
    }

}