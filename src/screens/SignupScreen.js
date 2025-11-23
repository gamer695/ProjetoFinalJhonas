import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function SignupScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signUp } = useContext(AuthContext);

  const handleCreate = async () => {
    if (!username || !email || !password) return Alert.alert('Erro', 'Preencha todos os campos.');
    if (!email.includes('@')) return Alert.alert('Erro', 'E-mail inválido');
    const res = await signUp({ username: email, email, password });
    if (!res.ok) Alert.alert('Erro', res.message || 'Não foi possível criar a conta.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>
      <TextInput placeholder="Nome" value={username} onChangeText={setUsername} style={styles.input} />
      <TextInput placeholder="E-mail" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
      <TextInput placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={handleCreate}>
        <Text style={styles.buttonText}>Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#faf8f5' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: { width: '100%', backgroundColor: '#eee', padding: 12, borderRadius: 28, marginTop: 8 },
  button: { marginTop: 16, backgroundColor: '#f0b429', padding: 12, borderRadius: 28, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' }
});
