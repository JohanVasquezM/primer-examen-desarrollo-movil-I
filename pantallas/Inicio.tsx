import React from "react"
import { View, Text, Button, FlatList } from "react-native"
import { useSaldo } from "../context/SaldoContext"

export default function InicioScreen(){
  const { saldo, depositar, transacciones } = useSaldo()
  return (
    <View>
      <Text>Bienvenido Usuario</Text>
      <Text>Saldo Actual: L. {saldo}</Text>
      <Button title="Depositar L.500" onPress={depositar} />

      <Text>Transacciones:</Text>
      <FlatList
        data={transacciones}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>
            {item.tipo} de L.{item.monto}
          </Text>
        )}/></View>
  )}