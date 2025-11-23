import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Erro', 'Preencha e-mail e senha.');
    const res = await signIn({ username: email, password });
    if (!res.ok) Alert.alert('Falha', res.message || 'Erro');
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Bem vindo de volta!</Text>

      <Text style={styles.label}>ENDEREÇO DE E-MAIL:</Text>
      <TextInput style={styles.input} placeholder="seu@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" />

      <Text style={styles.label}>SENHA:</Text>
      <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{ marginTop: 12 }}>
        <Text style={{ color: '#333' }}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#faf8f5' },
  logo: { width: 96, height: 96, marginBottom: 18 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 24 },
  label: { alignSelf: 'flex-start', marginLeft: 6, color: '#666', marginTop: 8 },
  input: { width: '100%', backgroundColor: '#eee', padding: 12, borderRadius: 28, marginTop: 8 },
  button: { marginTop: 20, backgroundColor: '#f0b429', padding: 14, borderRadius: 28, width: '60%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' }
});
