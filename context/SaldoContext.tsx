import React, { createContext, useContext, useState } from "react"

type Transaccion = {
  id: number
  tipo: string
  monto: number
}
type SaldoContextType = {
  saldo: number
  transacciones: Transaccion[]
  depositar: () => void
  transferir: (monto: number) => boolean
}

const SaldoContext = createContext<SaldoContextType | undefined>(undefined)
export const SaldoProvider: React.FC<{ children: React.ReactNode}> = ({children}) => {
  const [saldo, setSaldo] = useState<number>(10000)
  const [transacciones, setTransacciones] = useState<Transaccion[]>([])

  const depositar = () => {
    setSaldo((prev) => prev + 500)
    setTransacciones((prev) => [...prev,{id: prev.length + 1, tipo: "Depósito", monto: 500}])}

  const transferir = (monto: number) => {
    if (monto <= saldo) {
      setSaldo((prev) => prev - monto)
      setTransacciones((prev) => [...prev,{id: prev.length + 1, tipo: "Transferencia", monto }])
      return true}
    return false}

  return (
<SaldoContext.Provider value={{saldo, transacciones, depositar, transferir}}>{children}</SaldoContext.Provider>)}

export const useSaldo = () => {
  const context = useContext(SaldoContext)
  if (!context) throw new Error("useSaldo debe usarse dentro de SaldoProvider")
  return context
}