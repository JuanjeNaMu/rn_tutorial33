import { View } from 'react-native'
import React, { useState } from 'react'
import { Button, Divider, Text, TextInput } from 'react-native-paper'
import { Link, router, useRouter } from 'expo-router'
import { navegarError } from '@/nav/Navegation'

export default function index() {

    const router = useRouter()
    const [contrasena, setContrasena] = useState("")

    function login(){
        if (contrasena==="1234"){router.replace("/admin/inicio")}
        else{
          navegarError(router,"Contraseña Incorrecta")
        }
        }

  return (
    <View className='p-4 gap-4'>
      <Text variant="titleLarge">Index</Text>

     <Button
        mode="contained"
        onPress={()=> router.push("/invitados/catalogo")}>Acceso invitados</Button>

    <Divider/>

      <TextInput
      mode='outlined'
      label="Introduce tu Contraseña"
      secureTextEntry={true}
      value={contrasena}
      onChangeText={setContrasena}/>

    <Button
    mode="contained"
    onPress={login}>Acceso Administrador</Button>

      <Link href={"/about"}>
        <Text style={{textDecorationLine:"underline"}}>Acerca de</Text>
      </Link>
    </View>
  )
}