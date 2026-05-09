import { Text, View } from 'react-native';
import estilos from './estilos';

export default function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <View style={estilos.logoBox}>
        <Text style={estilos.logoIcon}>⚙️</Text>
      </View>
      <Text style={estilos.cabecalhoTitulo}>Componente Slider</Text>
    </View>
  );
}
