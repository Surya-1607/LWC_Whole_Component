public class imdbGetCallout {
    @AuraEnabled(cacheable=true)
    public static String getmovies(String searchText) {
        System.debug('Lightning Studio');
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint('https://api.collectapi.com/imdb/imdbSearchByName?query=' + searchText));
        request.setMethod('GET');
        request.setHeader('Authorization', 'apikey 3BXf3C0fdU8wPd1C26h8bR:5TCqPb5uelCtvbWZI3VzK7');
        request.setHeader('content-type', 'application/json');
        HttpResponse response = http.send(request);
        if (response.getStatusCode() == 200) {
            Map<String, Object> results = (Map<String, Object>) JSON.deserializeUntyped(response.getBody());
            List<Object> movies = (List<Object>) results.get('imdbID');
            System.debug('Received the following Movies:' + response);
            System.debug( response.getBody());
            //for (Object Title : movies) {
              //System.debug(Title);
            //}
            return response.getBody();
        } else {
            System.debug('The status code returned was not expected: ' + response.getStatusCode() + ' ' + response.getStatus());
            return null; // Return null or an appropriate error message
        }
    }
}