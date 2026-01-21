import { View } from 'react-native'
import React from 'react'
import { Button, Text } from 'react-native-paper'
import { router } from 'expo-router'

export default function inicio() {
  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Inicio</Text>
      <Button
      mode="contained"
      onPress={()=> router.replace("/")}>Cerrar Sesión</Button>
    </View>
  )
}