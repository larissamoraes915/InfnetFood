import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    async function loadStorageData() {
      const storagedUser = await AsyncStorage.getItem('@InfnetFood:user');
      
      if (storagedUser) {
        setUser(JSON.parse(storagedUser));
        setIsLoggedIn(true);
      }
      setLoading(false);
    }
    loadStorageData();
  }, []);

  const login = async (email, password) => {
    const userData = { id: '1', name: 'Otavio Valim', email: email };
    
    setUser(userData);
    setIsLoggedIn(true);
    await AsyncStorage.setItem('@InfnetFood:user', JSON.stringify(userData));
  };

  const logout = async () => {
    await AsyncStorage.clear();
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);