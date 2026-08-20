import React, { createContext, useContext, useEffect, useState } from 'react';

// Extensible theme configuration structure for future theme additions
export const AVAILABLE_THEMES = [
  { id: 'dark', name: 'Professional Dark', isDefault: true },
  { id: 'light', name: 'Professional Light', isDefault: false },
  // Future theme hooks ready for expansion (e.g., 'spiderman', 'cyberpunk', 'terminal')
];

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  setThemeId: () => {},
  availableThemes: AVAILABLE_THEMES,
});

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    const savedTheme = localStorage.getItem('aman_portfolio_theme');
    if (savedTheme && AVAILABLE_THEMES.some((t) => t.id === savedTheme)) {
      return savedTheme;
    }
    return 'dark'; // Professional dark theme default
  });

  useEffect(() => {
    const root = document.documentElement;
    // Remove existing theme classes
    root.classList.remove('dark', 'light', 'theme-spiderman', 'theme-cyberpunk', 'theme-terminal');
    
    // Apply selected theme class & data attribute
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);

    localStorage.setItem('aman_portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const setThemeId = (newThemeId) => {
    setThemeState(newThemeId);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setThemeId,
        availableThemes: AVAILABLE_THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
