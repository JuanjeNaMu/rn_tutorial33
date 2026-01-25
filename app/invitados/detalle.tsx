import { View } from 'react-native'
import React from 'react'
import { DataTable, Text } from 'react-native-paper'
import { useCoche } from '@/store/CocheCompartido'

export default function detalle() {

const {coche} = useCoche()

  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Detalle</Text>
      <DataTable>
        <DataTable.Header>
          <DataTable.Title>Característica</DataTable.Title>
          <DataTable.Title>Valor</DataTable.Title>
        </DataTable.Header>
        <DataTable.Row>
          <DataTable.Cell>Marca</DataTable.Cell>
            <DataTable.Cell>{coche.marca}</DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell>Modelo</DataTable.Cell>
            <DataTable.Cell>{coche.modelo}</DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell>Año</DataTable.Cell>
            <DataTable.Cell>{coche.año}</DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell>Color</DataTable.Cell>
            <DataTable.Cell>{coche.color}</DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row>
          <DataTable.Cell>Precio</DataTable.Cell>
            <DataTable.Cell>{coche.precio}</DataTable.Cell>
        </DataTable.Row>
      </DataTable>
    </View>
  )
}