public class HttpCalloutCtrl {
    public static Map<String, Object> getCalloutResponseContents(String url){
        Http h=new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint(url);
        req.setMethod('GET');
        HttpResponse res = h.send(req);
        system.debug('Response : '+ res.getBody());
        Map<String,object> resultsMap =  (Map<String,object>)JSON.deserializeUntyped(res.getBody());
        system.debug('resultsMap: '+resultsMap);
        return resultsMap;
    }
}