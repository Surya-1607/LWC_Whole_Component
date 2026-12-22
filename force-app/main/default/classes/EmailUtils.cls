public class EmailUtils {
    public static void sendEmailWithResult() {
        // Create a SingleEmailMessage instance
        Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
        // Set the recipient
        String[] toAddresses = new String[] {'surykant.singh@capgemini.com'};
        mail.setToAddresses(toAddresses);
        // Set email subject and body
        mail.setSubject('Welcome to Our Service!');
        mail.setPlainTextBody('Hello, welcome to our service. We are glad to have you!');
        // Send the email and capture the result
        Messaging.SendEmailResult[] results = Messaging.sendEmail(new Messaging.SingleEmailMessage[] {mail});
        
        }
    }