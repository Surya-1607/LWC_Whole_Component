public class FutureMethod {
    
    @future
    public static void call(){
        system.debug('Call One');
        system.debug('Call Two');
        system.debug('Call Three');
    }
    @future
    public static void invoke(){
        system.debug('invoke One');
        system.debug('invoke Two');
        system.debug('invoke Three');
    }
    
    public static void show(){
        system.debug('show One');
        system.debug('show Two');
        call();
        system.debug('show Three');
        system.debug('show Four');
        invoke();
        system.debug('show Five');
        system.debug('show Six');
    }

}