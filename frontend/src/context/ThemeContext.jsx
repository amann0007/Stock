import React, { createContext } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Static light theme, toggle functionality removed
  const theme = {
    bg: 'bg-white',
    text: 'text-black',
    border: 'border-gray-300',
    card: 'bg-gray-50'
  };

  return <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>;
};

export default ThemeContext;
