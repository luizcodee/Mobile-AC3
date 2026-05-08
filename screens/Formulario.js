import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Formulario({ navigation, route }) {
  const { gastos, setGastos } = route.params;
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState('');

  const salvar = () => {
    if (!descricao.trim()) {
      setErro('A descrição não pode estar vazia.');
      return;
    }
    const num = parseFloat(valor.replace(',', '.'));
    if (!num || num <= 0) {
      setErro('Informe um valor maior que zero.');
      return;
    }

    setGastos([...gastos, { id: Date.now().toString(), descricao: descricao.trim(), valor: num }]);
    navigation.goBack();
  };

  return (
    <View style={s.container}>
      <Text style={s.label}>Descrição</Text>
      <TextInput
        style={s.input}
        placeholder="Ex: Almoço, Uber..."
        value={descricao}
        onChangeText={(t) => { setDescricao(t); setErro(''); }}
      />

      <Text style={s.label}>Valor (R$)</Text>
      <TextInput
        style={s.input}
        placeholder="Ex: 25.90"
        keyboardType="decimal-pad"
        value={valor}
        onChangeText={(t) => { setValor(t); setErro(''); }}
      />

      {erro ? <Text style={s.erro}>{erro}</Text> : null}

      <TouchableOpacity style={s.btn} onPress={salvar}>
        <Text style={s.btnTxt}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  label: { fontSize: 15, fontWeight: '600', marginBottom: 6, color: '#333' },
  input: {
    backgroundColor: '#fff', borderRadius: 8, padding: 12,
    fontSize: 16, marginBottom: 16, borderWidth: 1, borderColor: '#ddd',
  },
  erro: { color: '#e53935', marginBottom: 12, fontSize: 14 },
  btn: {
    backgroundColor: '#1976D2', padding: 16, borderRadius: 8, alignItems: 'center',
  },
  btnTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
