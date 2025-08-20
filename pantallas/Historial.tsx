import React from "react"
import { View, Text, StyleSheet } from "react-native"
import { useSaldo } from "../context/SaldoContext"

export default function HistorialScreen() {const { transacciones } = useSaldo()

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Historial de Transacciones</Text>
      <Text>Total de transacciones: {transacciones.length}</Text>
    </View>
  )}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 10 }})