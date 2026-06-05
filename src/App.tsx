import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useThemeStore } from './store/themeStore';
import { router } from './router';

export function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <RouterProvider router={router} />;
}
