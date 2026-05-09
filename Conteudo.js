import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Slider from '@react-native-community/slider';
import estilos from './estilos';

function geraCorAleatoria() {
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);
  return `rgb(${red}, ${green}, ${blue})`;
}

export default function Conteudo() {
  const [nome, setNome] = useState('');
  const [valor1, setValor1] = useState(20);
  const [valor2, setValor2] = useState(40);
  const [corSlider1, setCorSlider1] = useState('#218b63');
  const [corSlider2, setCorSlider2] = useState('#1f78b4');
  const [mensagem, setMensagem] = useState('');

  function deslizaSlider1(novoValor) {
    setValor1(novoValor);
    setCorSlider1(geraCorAleatoria());
    setMensagem('');
  }

  function deslizaSlider2(novoValor) {
    setValor2(novoValor);
    setCorSlider2(geraCorAleatoria());
    setMensagem('');
  }

  function verifica() {
    setMensagem('');
  }

  return (
    <View style={estilos.conteudoArea}>
      <Text style={estilos.conteudoTitulo}>
        O componente Slider permite que o usuário escolha um valor de um intervalo predefinido de valores, arrastando um botão ao longo de uma linha do controle deslizante.
      </Text>
      <Text style={estilos.conteudoTexto}>Digite seu nome:</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite seu nome"
        placeholderTextColor="#777"
        value={nome}
        onChangeText={setNome}
      />

      <View style={estilos.sliderArea}>
        <Text style={estilos.conteudoTexto}>Deslize o slider 1:</Text>
        <Slider
          style={estilos.slider}
          minimumValue={0}
          maximumValue={100}
          step={5}
          value={valor1}
          onValueChange={deslizaSlider1}
          minimumTrackTintColor={corSlider1}
          maximumTrackTintColor="#d32f2f"
          thumbTintColor="#2a6a9b"
        />
        <Text style={estilos.textoValor}>{valor1.toFixed(0)}</Text>
      </View>

      <View style={estilos.sliderArea}>
        <Text style={estilos.conteudoTexto}>Deslize o slider 2:</Text>
        <Slider
          style={estilos.slider}
          minimumValue={0}
          maximumValue={100}
          step={10}
          value={valor2}
          onValueChange={deslizaSlider2}
          minimumTrackTintColor={corSlider2}
          maximumTrackTintColor="#d32f2f"
          thumbTintColor="#2a6a9b"
        />
        <Text style={estilos.textoValor}>{valor2.toFixed(0)}</Text>
      </View>

      <TouchableOpacity style={estilos.botao} onPress={verifica}>
        <Text style={estilos.botaoTexto}>CLIQUE AQUI</Text>
      </TouchableOpacity>

      <Text style={estilos.resultado}>{mensagem}</Text>
    </View>
  );
}
