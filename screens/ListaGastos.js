import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function ListaGastos({ navigation, route }) {
  const gastos = route.params?.gastos ?? [];
  const setGastos = route.params?.setGastos;

  const total = gastos.reduce((acc, g) => acc + g.valor, 0);

  const excluir = (id) => {
    setGastos(gastos.filter((g) => g.id !== id));
  };

  return (
    <View style={s.container}>
      <Text style={s.total}>Total: R$ {total.toFixed(2)}</Text>

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={s.vazio}>Nenhum gasto ainda.</Text>}
        renderItem={({ item }) => (
          <View style={s.item}>
            <View>
              <Text style={s.desc}>{item.descricao}</Text>
              <Text style={s.valor}>R$ {item.valor.toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={() => excluir(item.id)}>
              <Text style={s.del}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={s.btn}
        onPress={() => navigation.navigate('Formulario', { gastos, setGastos })}
      >
        <Text style={s.btnTxt}>+ Adicionar Gasto</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  total: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#333' },
  vazio: { textAlign: 'center', color: '#999', marginTop: 40 },
  item: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 10,
    elevation: 2,
  },
  desc: { fontSize: 16, color: '#333' },
  valor: { fontSize: 14, color: '#666', marginTop: 2 },
  del: { fontSize: 20 },
  btn: {
    backgroundColor: '#4CAF50', padding: 16, borderRadius: 8,
    alignItems: 'center', marginTop: 10,
  },
  btnTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
