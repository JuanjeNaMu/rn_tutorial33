import { FlatList, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Button, List, Text } from 'react-native-paper'
import { router, useRouter } from 'expo-router'
import { Coche, Coches } from '@/model/Types'
import { consultarCoches } from '@/helpers/CrudCoches'
import { navegarError } from '@/nav/Navegation'
import { useCoche } from '@/store/CocheCompartido'

export default function catalogo() {

const [listaCoches, setListaCoches] = useState<Coches>([])
const router = useRouter()
useEffect(accionCargarCoches,[])
const {coche, setCoche} = useCoche()

function accionCargarCoches(){
  consultarCoches()
    .then(lista => setListaCoches(lista))
    .catch(error => navegarError(router, "Error al cargar la lista de coches", error.toString()))
}

function getFlatListItem(coche:Coche){
  return <List.Item 
          title={`${coche.marca} ${coche.modelo}`}
          left={() => <List.Icon icon="car"/>}
          onPress={()=> {
            setCoche(coche)
            router.push("/invitados/detalle")
          }}/>
}

  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Catálogo</Text>

      <FlatList
        data={listaCoches}
        keyExtractor={(coche) => coche.id.toString()}
        renderItem={({item}) => getFlatListItem(item)}/>

      <Button
        mode="contained"
        onPress={()=> router.back()}>Atrás</Button>
    </View>
  )
}