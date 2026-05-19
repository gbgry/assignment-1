import { useContext } from "react"
import OrderContext from "../context/OrderContext"

export const useOrderContext = () => {
  
  const orderContextData = useContext(OrderContext)

  return {
    ...orderContextData
  }
}