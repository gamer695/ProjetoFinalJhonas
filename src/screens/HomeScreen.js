import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import IMCCard from '../components/IMCCard';
import TodoCard from '../components/TodoCard';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user, signOut } = useContext(AuthContext);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Olá, {user?.username || 'Usuário'}</Text>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity onPress={() => navigation.navigate('EditAccount')} style={styles.smallBtn}><Text>Editar</Text></TouchableOpacity>
          <TouchableOpacity onPress={signOut} style={[styles.smallBtn, {marginLeft:8}]}><Text>Sair</Text></TouchableOpacity>
        </View>
      </View>

      <IMCCard />
      <TodoCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40, backgroundColor: '#faf8f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  welcome: { fontSize: 18, fontWeight: '600' },
  smallBtn: { padding: 8, borderRadius: 8, backgroundColor: '#eee' }
});
