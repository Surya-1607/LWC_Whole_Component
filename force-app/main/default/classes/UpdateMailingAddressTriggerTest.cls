@IsTest
private class UpdateMailingAddressTriggerTest {
    /**
     * Utility to create an Account with billing address and N contacts
     */
    private static Account createAccountWithContacts(Integer contactCount, String nameSuffix) {
        Account acc = new Account(
            Name = 'Acct ' + nameSuffix,
            BillingStreet = '100 Main St',
            BillingCity = 'Metropolis',
            BillingState = 'NY',
            BillingPostalCode = '10001'
        );
        insert acc;

        List<Contact> cons = new List<Contact>();
        for (Integer i = 0; i < contactCount; i++) {
            cons.add(new Contact(
                FirstName = 'FN' + i + nameSuffix,
                LastName = 'LN' + i + nameSuffix,
                AccountId = acc.Id,
                // Deliberately different than Account billing to verify change
                MailingStreet = 'Old ' + i,
                MailingCity = 'OldCity',
                MailingState = 'OS',
                MailingPostalCode = '0000' + i
            ));
        }
        if (!cons.isEmpty()) {
            insert cons;
        }
        return acc;
    }

    @IsTest
    static void test_updatesContactsWhenBillingChanges_single() {
        Account acc = createAccountWithContacts(2, 'S1');

        // Update billing address to trigger after update
        acc.BillingStreet = '200 Oak Ave';
        acc.BillingCity = 'Gotham';
        acc.BillingState = 'NJ';
        acc.BillingPostalCode = '07001';

        Test.startTest();
        update acc;
        Test.stopTest();

        // Query contacts and assert mailing matches account billing
        List<Contact> cons = [
            SELECT Id, AccountId, MailingStreet, MailingCity, MailingState, MailingPostalCode
            FROM Contact WHERE AccountId = :acc.Id ORDER BY CreatedDate
        ];
        System.assertEquals(2, cons.size(), 'Two contacts expected');

        for (Contact c : cons) {
            System.assertEquals('200 Oak Ave', c.MailingStreet, 'Street should be copied from Account BillingStreet');
            System.assertEquals('Gotham', c.MailingCity, 'City should be copied from Account BillingCity');
            System.assertEquals('NJ', c.MailingState, 'State should be copied from Account BillingState');
            System.assertEquals('07001', c.MailingPostalCode, 'Postal should be copied from Account BillingPostalCode');
        }
    }

    @IsTest
    static void test_noChangeWhenBillingUnchanged() {
        Account acc = createAccountWithContacts(1, 'N1');

        // Capture current mailing to ensure it doesn't change
        Contact beforeCon = [
            SELECT Id, MailingStreet, MailingCity, MailingState, MailingPostalCode
            FROM Contact
            WHERE AccountId = :acc.Id
            LIMIT 1
        ];
        String ms = beforeCon.MailingStreet;
        String mc = beforeCon.MailingCity;
        String mst = beforeCon.MailingState;
        String mp = beforeCon.MailingPostalCode;

        // Update a non-address field only
        acc.Name = acc.Name + ' - Updated';
        Test.startTest();
        update acc;
        Test.stopTest();

        // Verify mailing fields unchanged
        Contact afterCon = [
            SELECT Id, MailingStreet, MailingCity, MailingState, MailingPostalCode
            FROM Contact
            WHERE Id = :beforeCon.Id
            LIMIT 1
        ];
        System.assertEquals(ms, afterCon.MailingStreet, 'MailingStreet must remain unchanged when Billing not changed');
        System.assertEquals(mc, afterCon.MailingCity, 'MailingCity must remain unchanged when Billing not changed');
        System.assertEquals(mst, afterCon.MailingState, 'MailingState must remain unchanged when Billing not changed');
        System.assertEquals(mp, afterCon.MailingPostalCode, 'MailingPostalCode must remain unchanged when Billing not changed');
    }

    @IsTest
    static void test_bulkUpdateMultipleAccounts() {
        // Create 3 accounts with 2 contacts each
        List<Account> accs = new List<Account>();
        for (Integer i = 0; i < 3; i++) {
            accs.add(createAccountWithContacts(2, 'B' + i));
        }

        // Change billing on all to ensure bulk trigger path
        for (Account a : accs) {
            a.BillingStreet = 'Bulk ' + a.Name + ' St';
            a.BillingCity = 'BulkCity';
            a.BillingState = 'BC';
            a.BillingPostalCode = '99999';
        }

        Test.startTest();
        update accs;
        Test.stopTest();

        // Validate all related contacts updated
        Set<Id> accIds = new Set<Id>();
        for (Account a : accs) accIds.add(a.Id);

        Map<Id, Account> accMap = new Map<Id, Account>([
            SELECT Id, BillingStreet, BillingCity, BillingState, BillingPostalCode
            FROM Account WHERE Id IN :accIds
        ]);

        List<Contact> cons = [
            SELECT Id, AccountId, MailingStreet, MailingCity, MailingState, MailingPostalCode
            FROM Contact WHERE AccountId IN :accIds
        ];
        System.assertEquals(3 * 2, cons.size(), 'Each account should have 2 contacts');

        for (Contact c : cons) {
            Account a = accMap.get(c.AccountId);
            System.assertNotEquals(null, a, 'Related account must exist in map');
            System.assertEquals(a.BillingStreet, c.MailingStreet, 'Street should match account billing');
            System.assertEquals(a.BillingCity, c.MailingCity, 'City should match account billing');
            System.assertEquals(a.BillingState, c.MailingState, 'State should match account billing');
            System.assertEquals(a.BillingPostalCode, c.MailingPostalCode, 'Postal should match account billing');
        }
    }
}
