import { View } from 'react-native'
import React from 'react'
import { Button, Text } from 'react-native-paper'
import { router } from 'expo-router'

export default function catalogo() {
  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Catálogo</Text>

      <Button
        mode="contained"
        onPress={()=> router.back()}>Atrás</Button>
    </View>
  )
}