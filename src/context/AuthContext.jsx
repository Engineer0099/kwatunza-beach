import React, { createContext, useContext, useEffect, useState } from 'react';
import { account, appwriteConfig, databases } from '../services/appwrite';
import { ID, Query } from 'appwrite';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState('customer');

  useEffect(() => {
    checkUserStatus();
  }, []);

  const checkUserStatus = async () => {
    try {
      const session = await account.get();
      if (session) {
        // Fetch extra user info from database for role
        try {
          const userDoc = await databases.getDocument(
            appwriteConfig.databaseId,
            appwriteConfig.usersCollectionId,
            session.$id
          );
          setRole(userDoc.role || 'customer');
          setUser({ ...session, ...userDoc });
        } catch (dbError) {
          console.error("Error fetching user profile:", dbError);
          setUser(session);
          setRole('customer');
        }
      }
    } catch (error) {
      console.log('No active session');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      await account.createEmailPasswordSession(email, password);
      await checkUserStatus();
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, fullName, phoneNumber) => {
    setLoading(true);
    try {
      const userId = ID.unique();
      await account.create(userId, email, password, fullName);
      
      // Create user document in database
      await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.usersCollectionId,
        userId,
        {
          fullName,
          email,
          phoneNumber,
          role: 'customer',
        }
      );
      
      await login(email, password);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await account.deleteSession('current');
      setUser(null);
      setRole('customer');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, role, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
