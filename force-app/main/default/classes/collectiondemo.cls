public class collectiondemo {
    public static void main(){
        
        // Collection
        // List
        // syntax= list<Datatype> list1=new list<Datatype>();
        list<Integer> l1=new list<Integer>();
        l1.add(2);
        l1.add(3);
        l1.add(6);
        l1.add(2);
        system.debug(l1);
        
        
        
        //Set
        //Syntax=Set<Datatype> s1=new Set<Datatype>();
        Set<String> s1=new Set<String>();
        s1.add('apple');
        s1.add('Mango');
        s1.add('Graps');
        s1.add('a');
        s1.add('graps');
        system.debug('set values='+s1);
        
        Set<integer> i1=new Set<integer>();
        i1.add(4);
        i1.add(2);
        i1.add(3);
        i1.add(14);
        system.debug(i1);
        
        
        //Map
        // Map<Integer, List<Integer>> m = new Map<Integer, List<Integer>>();
        // Syntex: map<Datataype key, DataType value> map1=new map<Datataype key, DataType value>();
        map<integer, String> map1=new map<Integer, String>();
        map1.put(1, 'Kl Rahul');
        map1.put(2, 'Atul');
        map1.put(3, 'Surya');
        map1.put(4, 'Anil');
        map1.put(5, 'Surya');
        map1.put(3, 'Potula');
        system.debug(map1);
        
      
        
        /*l1.addAll(s1);
        
        l1.add(map1.value(1));
        
        s1.addAll(map1.key());*/
        
        set<integer> sn=map1.keySet();
        system.debug(sn);
        
    }

}