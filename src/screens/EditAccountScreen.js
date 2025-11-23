import React, { useContext, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function EditAccountScreen() {
  const { user, updateAccount } = useContext(AuthContext);
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleSave = async () => {
    if (!username || !email) return Alert.alert('Erro', 'Preencha todos os campos.');
    if (!email.includes('@')) return Alert.alert('Erro', 'E-mail inválido.');
    const res = await updateAccount({ username, email });
    if (res.ok) Alert.alert('Sucesso', 'Dados atualizados.');
    else Alert.alert('Erro', res.message || 'Não foi possível atualizar.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Conta</Text>
      <TextInput value={username} onChangeText={setUsername} style={styles.input} />
      <TextInput value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar Alterações</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: 20, backgroundColor: '#faf8f5' },
  title: { fontSize: 24, marginBottom: 12 },
  input: { width: '100%', backgroundColor:'#fff', padding: 12, borderRadius: 8, borderWidth:1, borderColor:'#eee', marginTop: 8 },
  button: { marginTop: 16, backgroundColor: '#f0b429', padding: 12, borderRadius: 8, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' }
});
