import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const stored = await AsyncStorage.getItem('@safecall_user');
      if (stored) setUser(JSON.parse(stored));
    } catch (e) {
      console.log('Erro ao carregar usuário:', e);
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email, password) {

    if (!email || !password) throw new Error('Preencha todos os campos.');
    const userData = {
      id: '1',
      name: 'Ana Silva',
      email,
      phone: '11999999999',
      emergencyContacts: [
        { name: 'Mãe - Maria', phone: '11988888888' },
        { name: 'Irmã - Paula', phone: '11977777777' },
      ],
    };
    await AsyncStorage.setItem('@safecall_user', JSON.stringify(userData));
    setUser(userData);
  }

  async function signUp(data) {

    const userData = { id: Date.now().toString(), ...data, emergencyContacts: [] };
    await AsyncStorage.setItem('@safecall_user', JSON.stringify(userData));
    setUser(userData);
  }

  async function signOut() {
    await AsyncStorage.removeItem('@safecall_user');
    setUser(null);
  }

  async function updateUser(data) {
    const updated = { ...user, ...data };
    await AsyncStorage.setItem('@safecall_user', JSON.stringify(updated));
    setUser(updated);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
