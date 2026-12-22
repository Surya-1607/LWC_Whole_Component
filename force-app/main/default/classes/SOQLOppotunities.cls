public class SOQLOppotunities {
     public static void main(){
        
         list<Opportunity> listo=[SELECT Name, Amount from Opportunity ORDER by amount DESC];
        system.debug('Apportunities:'+listo);
        
    }

}