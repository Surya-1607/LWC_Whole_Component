public class FirstClass {
    public static void demo(){
        //system.debug('Hello world');
        
        /*---integer a=22;
        Double d=50.123;
        decimal dc=23.34;-----*/
         
        // Date DATATYPE//
        // Declarartion a value
       /* Date d1;
        // Assigning a value
        d1=Date.today();
        system.debug('Today Date='+date);*/
       /* String Name;
        Name='Surykant_Singh';
        String Email;
        Email='surykantvns43@gamil.com';
        Date DOB;
        DOB= Date.newInstance(1999, 07, 02); //YYYY/MM/DD
        Long Phone_Number;
        Phone_Number=9998098987L;
        system.debug('Name='+Name+ 'Email='+Email+'DOB='+DOB+'Phone Number='+Phone_Number);*/
        
        Date d1=Date.today();
        Date d2=Date.newInstance(2022,09,21);
        system.debug(d2.toStartofMonth());
        system.debug(d2.toStartofWeek());
        system.debug(d1.addDays(5));
        
        //Time DataType
        Time t1=Time.newInstance(12, 36, 50, 59);// HH,MM,SS,MS
        system.debug('Time='+t1);
        system.debug(t1.addHours(4));
        system.debug(t1.addMinutes(4));
        
        //DateTime DataType
        datetime dt1=datetime.newInstance(2021,09,21, 6,6,5);//
        system.debug(dt1);
        system.debug(datetime.now());
        
        
        
        
    }

}