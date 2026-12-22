public class InSERTUpdateRECORD {
    public static void inup(){
        
        list<Contact> acclist = new list<Contact>();
        /*list<String> fname=new list<String>();
        list<String> lname=new list<String>();
        //['Rohit Sharma', 'KL Rahul', 'Virat Kohli', 'Bhuvneshwar Kumar', 'Ravindra Jadeja'];
        fname.add('Rohit');
        lname.add('Sharma');
        fname.add('KL');
        lname.add('Rahul');
        fname.add('Virat');
        lname.add('Kohli');
        fname.add('Bhuvneshwar');
        lname.add('Kumar');
        fname.add('Ravindra');
        lname.add('Jadeja');
        for(integer i=0; i<fname.size(); i++){
            Contact b=new Contact(FirstName=fname(i),LastName=lname(i), LeadSource='Web', Description='Record has been successfully inserted', Languages__c='English', Level__c='Primary');
            acclist.add(b);
        }
        insert acclist;*/
        
        Contact c1=new Contact();
        c1.FirstName='Rohit';
        c1.LastName='Sharma';
        c1.LeadSource='Web';
        c1.Description='Record has been successfully inserted';
        c1.Languages__c='English';
        c1.Level__c='Primary';
        acclist.add(c1);
        
        Contact c2=new Contact();
        c2.FirstName='KL';
        c2.LastName='Rahul';
        c2.LeadSource='Web';
        c2.Description='Record has been successfully inserted';
        c2.Languages__c='English';
        c2.Level__c='Primary';
        acclist.add(c2);
        
        Contact c3=new Contact();
        c3.FirstName='Virat';
        c3.LastName='Kohli';
        c3.LeadSource='Web';
        c3.Description='Record has been successfully inserted';
        c3.Languages__c='English';
        c3.Level__c='Primary';
        acclist.add(c3);
        
        Contact c4=new Contact();
        c4.FirstName='Virat';
        c4.LastName='Kohli';
        c4.LeadSource='Web';
        c4.Description='Record has been successfully inserted';
        c4.Languages__c='English';
        c4.Level__c='Primary';
        acclist.add(c4);
        
        Contact c5=new Contact();
        c5.FirstName='Bhuvneshwar';
        c5.LastName='Kumar';
        c5.LeadSource='Web';
        c5.Description='Record has been successfully inserted';
        c5.Languages__c='English';
        c5.Level__c='Primary';
        acclist.add(c5);
        
        Contact c6=new Contact();
        c6.FirstName='Ravindra';
        c6.LastName='Jadeja';
        c6.LeadSource='Web';
        c6.Description='Record has been successfully inserted';
        c6.Languages__c='English';
        c6.Level__c='Primary';
        acclist.add(c6);
        
        insert acclist;
        
        List<Contact> ulist=[select Name, LeadSource, Description, Level__c from Contact where Name='Rohit Sharma' or Name='KL Rahul' or Name='Virat Kohli' or Name='Bhuvneshwar Kumar' or Name='Ravindra Jadeja'];
        for(Contact c:ulist){
        c.LeadSource='Other';
        c.Description='Record has been successfully updated';
        c.Languages__c='Hindi';
        c.Level__c='Secondary';
        }
        update ulist;
        
        
            
    }

}