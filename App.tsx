import React from "react"
import AppNavigator from "./AppNavigator"
import { SaldoProvider } from "./context/SaldoContext"
import { StyleSheet, Text, View } from 'react-native'

export default function App() {
  return (
     <SaldoProvider>
      <AppNavigator/>
    </SaldoProvider>
  )}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }}
)