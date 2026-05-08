import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaGastos from './screens/ListaGastos';
import Formulario from './screens/Formulario';

const Stack = createNativeStackNavigator();

export default function App() {
  const [gastos, setGastos] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Lista"
          options={{ title: 'Meus Gastos 💸' }}
        >
          {(props) => <ListaGastos {...props} route={{ ...props.route, params: { gastos, setGastos } }} />}
        </Stack.Screen>
        <Stack.Screen
          name="Formulario"
          component={Formulario}
          options={{ title: 'Novo Gasto' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
