import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function IMCCard() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const w = parseFloat(weight.replace(',', '.'));
    const h = parseFloat(height.replace(',', '.')) / 100;
    if (!w || !h) return Alert.alert('Erro', 'Preencha peso e altura válidos.');
    const imc = w / (h * h);
    let category = '';
    if (imc < 18.5) category = 'Magreza';
    else if (imc < 25) category = 'Normal';
    else if (imc < 30) category = 'Sobrepeso';
    else category = 'Obesidade';
    setResult({ imc: imc.toFixed(2), category });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Calculadora de IMC</Text>
      <TextInput placeholder="Peso (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Altura (cm)" value={height} onChangeText={setHeight} keyboardType="numeric" style={styles.input} />
      <TouchableOpacity style={styles.button} onPress={calculate}>
        <Text style={styles.buttonText}>Calcular IMC</Text>
      </TouchableOpacity>
      {result && (
        <View style={{ marginTop: 12 }}>
          <Text>IMC: {result.imc}</Text>
          <Text>Categoria: {result.category}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#fff', marginBottom: 16, elevation: 2 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 10, borderRadius: 8, marginTop: 8 },
  button: { marginTop: 12, backgroundColor: '#f0b429', padding: 10, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
