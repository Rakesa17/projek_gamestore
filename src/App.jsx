import React, { createContext, useCallback, useEffect, useRef, useState } from 'react';
import Main from './pages/Main.jsx';

export const AppContext = createContext();

const STORAGE_KEYS = {
  library: 'rakesaplay_library',
  bag: 'rakesaplay_bag',
};

const readStoredArray = (key) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

function App() {
  const [library, setLibrary] = useState(() => readStoredArray(STORAGE_KEYS.library));
  const [bag, setBag] = useState(() => readStoredArray(STORAGE_KEYS.bag));
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.library, JSON.stringify(library));
    } catch {
      // Ignore storage quota errors
    }
  }, [library]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 2600);
  }, []);

  return (
    <AppContext.Provider
      value={{
        library,
        setLibrary,
        bag,
        setBag,
        showToast,
      }}
    >
      <Main />
      <div
        className={`app-toast ${toast.show ? 'show' : ''} app-toast-${toast.type}`}
        role="status"
        aria-live="polite"
      >
        <i
          className={`bi ${
            toast.type === 'warning'
              ? 'bi-exclamation-circle-fill'
              : toast.type === 'info'
                ? 'bi-info-circle-fill'
                : 'bi-check-circle-fill'
          }`}
        ></i>
        <span>{toast.message}</span>
      </div>
    </AppContext.Provider>
  );
}

export default App;
