import React, { createContext, useContext, useState, useRef } from 'react';

const AppModeContext = createContext({});

const SECRET_PIN = '1234';

export function AppModeProvider({ children }) {
  const [mode, setMode] = useState('disguise');
  const [pinError, setPinError] = useState('');
  const logoHoldTimer = useRef(null);

  function startHoldLogo() {
    logoHoldTimer.current = setTimeout(() => {

      setMode('pin_entry');
    }, 3000);
  }

  function cancelHoldLogo() {
    if (logoHoldTimer.current) clearTimeout(logoHoldTimer.current);
  }

  function enterPin(pin) {
    if (pin === SECRET_PIN) {
      setPinError('');
      setMode('real');
    } else {
      setPinError('PIN incorreto. Tente novamente.');
    }
  }

  function goToDisguise() {
    setMode('disguise');
  }

  function goToReal() {
    setMode('real');
  }

  return (
    <AppModeContext.Provider value={{
      mode, pinError,
      startHoldLogo, cancelHoldLogo,
      enterPin, goToDisguise, goToReal,
    }}>
      {children}
    </AppModeContext.Provider>
  );
}

export const useAppMode = () => useContext(AppModeContext);
