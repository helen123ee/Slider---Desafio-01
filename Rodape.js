import { Text, View } from 'react-native';
import estilos from './estilos';

export default function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Text style={estilos.rodapeText}>Helen Tais</Text>
      <Text style={estilos.rodapeText}>08/05/2026</Text>
    </View>
  );
}
