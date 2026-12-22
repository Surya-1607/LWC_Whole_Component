public class ConHelper {
    
    public static void beforeInsert(list<contact> conlist){
        for(Contact con:conlist){
            con.LastName=con.LastName+'inserted';
        }
    }
    public static void BeforeUpdate(list<contact> conlist){
        for(contact con : conlist){
            con.LastName = con.LastName+'updated';
        }
    }

}