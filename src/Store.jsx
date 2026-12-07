import React, { useState, useCallback, createContext } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Toaster, toast } from 'sonner';

const theme = createTheme({
  palette: {
    primary: { main: 'rgb(49, 54, 57)' },
    // WCAG 2.2 AA: #0b6e36 achieves 6.37:1 contrast against #ffffff (up from 2.13:1)
    secondary: { main: '#0b6e36' },
  },
});

// Safe shape-consistent fallback defaults when components mount outside <Store>
export const IsLogged = createContext([localStorage.isLogged, () => {}]);
export const Loading = createContext([true, () => {}]);
export const Notification = createContext(() => {});
export const ImageToSave = createContext(['', () => {}]);
export const VideoInfoContext = createContext([{}, () => {}]);

function Store({ children }) {
  const [isLogged, setIsLogged] = useState(localStorage.isLogged);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState('');
  const [videoInfo, setVideoInfo] = useState({});

  const addNotification = useCallback((message, title = '', type = 'success') => {
    if (type === 'danger' || type === 'error') {
      toast.error(title ? `${title}: ${message}` : message);
    } else {
      toast.success(message);
    }
  }, []);

  return (
    <Loading.Provider value={[loading, setLoading]}>
      <IsLogged.Provider value={[isLogged, setIsLogged]}>
        <Toaster position="top-right" richColors />
        <Notification.Provider value={addNotification}>
          <ImageToSave.Provider value={[image, setImage]}>
            <VideoInfoContext.Provider value={[videoInfo, setVideoInfo]}>
              <ThemeProvider theme={theme}>{children}</ThemeProvider>
            </VideoInfoContext.Provider>
          </ImageToSave.Provider>
        </Notification.Provider>
      </IsLogged.Provider>
    </Loading.Provider>
  );
}

export default Store;
