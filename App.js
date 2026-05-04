import { Text, View } from 'react-native';
import {useEffect, useState} from 'react';

export default function App() {
  const [mensagem, setMensagem] = useState('carregando mensagem...')
  useEffect(() => 
    {setTimeout(()=>{setMensagem("O sucesso é a soma de pequenos esforços repetidos dia após dia.");
    },4000);
  },[]);

  return (
    <View style={{marginTop:50, fontSize: 80}}>
      <Text style={{alignItems: 'center', marginTop: 50, width: 100, textAlign:'center' }}>{mensagem}</Text>
    </View>
  );
}