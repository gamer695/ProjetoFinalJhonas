import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TodoCard() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { loadTodos(); }, []);

  const loadTodos = async () => {
    try {
      const json = await AsyncStorage.getItem('@todos');
      if (json) setTodos(JSON.parse(json));
    } catch (e) { console.log(e); }
  };

  const saveTodos = async (newList) => {
    setTodos(newList);
    await AsyncStorage.setItem('@todos', JSON.stringify(newList));
  };

  const addOrEdit = async () => {
    if (!task.trim()) return Alert.alert('Erro', 'Digite uma tarefa.');
    if (editingId) {
      const updated = todos.map(t => (t.id === editingId ? { ...t, text: task } : t));
      await saveTodos(updated);
      setEditingId(null);
      setTask('');
      return;
    }
    const newTodo = { id: Date.now().toString(), text: task, done: false };
    await saveTodos([newTodo, ...todos]);
    setTask('');
  };

  const toggleDone = async (id) => {
    const updated = todos.map(t => (t.id === id ? { ...t, done: !t.done } : t));
    await saveTodos(updated);
  };

  const remove = async (id) => {
    const filtered = todos.filter(t => t.id !== id);
    await saveTodos(filtered);
  };

  const startEdit = (item) => { setEditingId(item.id); setTask(item.text); };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Lista de Tarefas</Text>
      <View style={{ flexDirection: 'row' }}>
        <TextInput placeholder="Nova tarefa" value={task} onChangeText={setTask} style={styles.input} />
        <TouchableOpacity onPress={addOrEdit} style={styles.addBtn}><Text style={{color:'#fff'}}>{editingId ? 'Salvar' : 'Adicionar'}</Text></TouchableOpacity>
      </View>

      <FlatList data={todos} keyExtractor={(item)=>item.id} style={{ marginTop: 12 }}
        renderItem={({item})=>(
          <View style={styles.todoRow}>
            <TouchableOpacity onPress={()=>toggleDone(item.id)} style={{flex:1}}>
              <Text style={{ textDecorationLine: item.done ? 'line-through' : 'none' }}>{item.text}</Text>
            </TouchableOpacity>
            <View style={{flexDirection:'row'}}>
              <TouchableOpacity onPress={()=>startEdit(item)} style={styles.actionBtn}><Text>Editar</Text></TouchableOpacity>
              <TouchableOpacity onPress={()=>remove(item.id)} style={[styles.actionBtn,{backgroundColor:'#f88'}]}><Text>Excluir</Text></TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#fff', marginBottom: 16, elevation: 2 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  input: { flex:1, borderWidth:1, borderColor:'#eee', padding:10, borderRadius:8 },
  addBtn: { backgroundColor:'#f0b429', padding:12, borderRadius:8, marginLeft:8, justifyContent:'center', alignItems:'center' },
  todoRow: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingVertical:8, borderBottomWidth:1, borderBottomColor:'#eee' },
  actionBtn: { padding:8, borderRadius:8, backgroundColor:'#eee', marginLeft:8 }
});
