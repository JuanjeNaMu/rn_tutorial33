import { View } from 'react-native'
import React from 'react'
import { Text } from 'react-native-paper'
import { useLocalSearchParams } from 'expo-router'

export default function error() {

    //OpciónA
    const params = useLocalSearchParams<{mensaje:string; detalle:string}>()
    //OpciónB
    const {mensaje} = useLocalSearchParams<{mensaje:string; detalle:string}>()

  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Se ha producido un error</Text>
      {/* OpciónA */}
      <Text variant="bodyMedium">Resultado A:{params.mensaje}</Text>
      {/* OpciónB */}
      <Text variant="bodyMedium">Resultado B:{mensaje}</Text>
      <Text variant="bodySmall">{params.detalle}</Text>
    </View>
  )
}