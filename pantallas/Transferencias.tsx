import React, { useState } from "react"
import { View, Text, TextInput, Button, Alert} from "react-native"
import { useSaldo } from "../context/SaldoContext"

export default function TransferenciasScreen() {
  const {transferir } = useSaldo()
  const [cuenta, setCuenta] = useState("")
  const [nombre, setNombre] = useState("")
  const [monto, setMonto] = useState("")

  const realizarTransferencia = () => {
    const montoNum = parseFloat(monto);

    if (!cuenta || !nombre || isNaN(montoNum) || montoNum <= 0) {
      Alert.alert("Error", "Complete todos los campos con valores válidos")
      return}

    const exito = transferir(montoNum)
    if (exito) {
      Alert.alert("Éxito", "Transferencia realizada correctamente")
      setCuenta("")
      setNombre("")
      setMonto("")
    } else {
      Alert.alert("Error", "No cuenta con el saldo para completar la transacción")
    }}

  return (
    <View>
      <Text>Transferencia</Text>
      <TextInput
        placeholder="Número de Cuenta"
        value={cuenta}
        onChangeText={setCuenta}
        keyboardType="numeric"/>
      <TextInput
        placeholder="Nombre del Destinatario"
        value={nombre}
        onChangeText={setNombre}/>
      <TextInput
        placeholder="Monto a Transferir"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"/>
      <Button title="Transferir Saldo" onPress={realizarTransferencia}/>
    </View>)}