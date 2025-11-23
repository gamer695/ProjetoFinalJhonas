import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const json = await AsyncStorage.getItem('@user');
        if (json) setUser(JSON.parse(json));
      } catch (e) {
        console.log(e);
      }
    }
    load();
  }, []);

  const signIn = async ({ username, password }) => {
    try {
      const json = await AsyncStorage.getItem('@user');
      if (!json) return { ok: false, message: 'Conta não encontrada.' };
      const saved = JSON.parse(json);
      if (saved.username === username && saved.password === password) {
        setUser(saved);
        return { ok: true };
      }
      return { ok: false, message: 'Usuário ou senha incorretos.' };
    } catch (e) {
      return { ok: false, message: e.message };
    }
  };

  const signUp = async (data) => {
    try {
      await AsyncStorage.setItem('@user', JSON.stringify(data));
      setUser(data);
      return { ok: true };
    } catch (e) {
      return { ok: false, message: e.message };
    }
  };

  const signOut = async () => {
    setUser(null);
  };

  const updateAccount = async (updates) => {
    try {
      const newUser = { ...user, ...updates };
      await AsyncStorage.setItem('@user', JSON.stringify(newUser));
      setUser(newUser);
      return { ok: true };
    } catch (e) {
      return { ok: false, message: e.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, updateAccount }}>
      {children}
    </AuthContext.Provider>
  );
};
