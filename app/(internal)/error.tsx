import { View } from 'react-native'
import React from 'react'
import { Text } from 'react-native-paper'

export default function error() {
  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Error</Text>
    </View>
  )
}