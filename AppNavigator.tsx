import React from "react"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { NavigationContainer } from "@react-navigation/native"
import InicioScreen from "./pantallas/Inicio"
import HistorialScreen from "./pantallas/Historial"
import TransferenciasScreen from "./pantallas/Transferencias"

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Inicio" component={InicioScreen} />
        <Tab.Screen name="Transferencias" component={TransferenciasScreen} />
        <Tab.Screen name="Historial" component={HistorialScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  )}