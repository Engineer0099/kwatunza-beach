import { Client, Account, Databases, Storage } from 'appwrite';

const client = new Client();
client
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID || 'mock_project_id'); // Mock fallback

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export const appwriteConfig = {
    databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID || 'mock_database_id',
    usersCollectionId: import.meta.env.VITE_APPWRITE_USERS_COLLECTION_ID || 'mock_users_collection_id',
    bookingsCollectionId: import.meta.env.VITE_APPWRITE_BOOKINGS_COLLECTION_ID || 'mock_bookings_collection_id',
    eventsCollectionId: import.meta.env.VITE_APPWRITE_EVENTS_COLLECTION_ID || 'mock_events_collection_id',
    galleryCollectionId: import.meta.env.VITE_APPWRITE_GALLERY_COLLECTION_ID || 'mock_gallery_collection_id',
    menuCollectionId: import.meta.env.VITE_APPWRITE_MENU_COLLECTION_ID || 'mock_menu_collection_id',
    messagesCollectionId: import.meta.env.VITE_APPWRITE_MESSAGES_COLLECTION_ID || 'mock_messages_collection_id',
    storageId: import.meta.env.VITE_APPWRITE_STORAGE_ID || 'mock_storage_id'
};

export default client;
