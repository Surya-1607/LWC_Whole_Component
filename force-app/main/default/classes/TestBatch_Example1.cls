@istest
public class TestBatch_Example1 {

    testMethod static void testBatch(){
        //we
        //Bydefault we can not fetch data
        Account acc = new Account();
        acc.Name='Test';
        acc.Type='Prospecting';
        acc.Rating='Hot';
        acc.Ownership='Public';
        insert acc;
        Batch_Example1 b=new Batch_Example1();
        test.startTest();
        Id jobId = Database.executeBatch(b, 10);
        test.stopTest();
        Account acc1=[Select Id, Rating, Ownership From Account];
        system.assertEquals('Cold', acc1.Rating);
        system.assertEquals('Private', acc1.Ownership);
    }
}