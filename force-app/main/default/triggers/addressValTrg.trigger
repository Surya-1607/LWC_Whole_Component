Trigger addressValTrg on Account (before Insert, before Update){
If(trigger.isBefore && (trigger.isInsert || trigger.isBefore)){
if(!trigger.new.isEmpty())
{
for(Account acc : trigger.new)
{
If(acc.BillingStreet != null ||  acc.BillingCity != null ||   acc.BillingState != null ||  acc.BillingPostalCode != null ||  acc.BillingCountry != null){
acc.ShippingStreet = acc.BillingStreet;
acc.ShippingCity= acc.BillingCity;
acc.ShippingState = acc.BillingState;
acc.ShippingPostalCode= acc.BillingPostalCode;
acc.ShippingCountry = acc.BillingCountry;
}
}}
}}