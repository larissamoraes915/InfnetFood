import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext({});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    async function loadTheme() {
      const savedTheme = await AsyncStorage.getItem('@InfnetFood:theme');
      if (savedTheme) setTheme(savedTheme);
    }
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await AsyncStorage.setItem('@InfnetFood:theme', newTheme);
  };

  const isDark = theme === 'dark';

  const colors = {
    bg: isDark ? '#0D1B2E' : '#FFFDF5',
    card: isDark ? '#162A45' : '#FFFFFF',
    text: isDark ? '#FFF4CC' : '#1B365D',
    subText: isDark ? '#A0A0A0' : '#666',
    border: isDark ? 'rgba(255, 244, 204, 0.1)' : 'rgba(27, 54, 93, 0.1)',
    primary: '#1B365D',
    accent: '#27AE60',
    butter: '#FFF4CC'
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);