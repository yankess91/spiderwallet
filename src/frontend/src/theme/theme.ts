import { useMemo, useState } from 'react';
import { createTheme } from '@mui/material';

export const useThemeMode = () => {
  const [darkMode, setDarkMode] = useState(true);
  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode: darkMode ? 'dark' : 'light' },
        shape: { borderRadius: 12 }
      }),
    [darkMode]
  );

  return { theme, darkMode, toggleTheme: () => setDarkMode((x) => !x) };
};
