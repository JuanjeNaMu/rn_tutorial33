import { View } from 'react-native'
import React, { useState } from 'react'
import { Button, Text, TextInput } from 'react-native-paper'
import { router, useRouter } from 'expo-router'

export default function inicio() {

const [id, setId] = useState("")
const router = useRouter()

  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Inicio</Text>
      <View>
        <TextInput style={{flex:1}}
          value={id} onChangeText={setId}
          mode="outlined" label="Id"/>
        <Button mode='contained' onPress={() => router.push(`/admin/borrar/${id}`)}>Borrar</Button>
      </View>
      <Button
      mode="contained"
      onPress={()=> router.replace("/")}>Cerrar Sesión</Button>
    </View>
  )
}