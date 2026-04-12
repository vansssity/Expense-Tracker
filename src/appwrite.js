import { Client, Databases, Account, ID, Query } from 'appwrite';

export const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject('69b96dc2000f0da4de6a'); // Replace with actual project ID later

export const databases = new Databases(client);
export const account = new Account(client);

// Replace these with your actual Appwrite Database and Collection IDs
export const DATABASE_ID = '69db7e1400372b0d4e52';
export const COLLECTION_ID = 'transactions';

export { ID, Query };

