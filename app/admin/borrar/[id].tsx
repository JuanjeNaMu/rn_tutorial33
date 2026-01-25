import { View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Text } from 'react-native-paper'
import { useLocalSearchParams } from 'expo-router'
import { borrarCoche } from '@/helpers/CrudCoches'

export default function borradoCoche() {

  const params = useLocalSearchParams<{id:string}>()
  const id = parseInt(params.id)
  const [borradoCorrecto, setBorradoCorrecto] = useState<boolean|undefined>(undefined)
  useEffect(accionBorrarCoche,[])

  function accionBorrarCoche(){
    borrarCoche(id)
      .then(()=> setBorradoCorrecto(true))
      .catch(()=> setBorradoCorrecto(false))
  }

  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Borrado de Coches</Text>
      {
        borradoCorrecto === undefined ? <ActivityIndicator size="large"/> :
        borradoCorrecto === true ? <Text variant="titleLarge">Coche borrado correctamente</Text>:
                                   <Text variant="titleLarge">No se puede borrar el coche</Text> 
      }
    </View>
  )
}