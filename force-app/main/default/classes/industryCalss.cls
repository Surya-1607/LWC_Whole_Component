public class industryCalss {
    public static void assignIndustry (List<Account> iAccount){
        for(Account acc : iAccount){
            if(acc.Industry == 'Agriculture'){
              acc.AnnualRevenue = 5000000;
            }
            else if(acc.Industry == 'Apparel'){
              acc.AnnualRevenue = 6000000;
            }
        }
    }
}