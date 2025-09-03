'use client'
import React , { useState, createContext, useCallback } from 'react'

export default function CartProvider({ children }) {

    const [items, setItems] = useState([])
    const [isOpen, setIsOpen] = useState(false)

    const CartContext = createContext(undefined)
    const addItems = useCallback ((product)=>{
        setItems((prevItems)=>{
            const existingItm = prevItems.find((item)=>item.id == product.id)
            if(existingItm){
                return prevItems.map((item)=>(item.id == product.id ? {...item, quantity: item.quantity+1} : item ))
            }
            return [...prevItems, {...product, quatity:1} ]
        })
        setIsOpen(true)
    },[])

    const removeItems = useCallback ((product)=>{
        setItems((prevItems)=> prevItems.filter((item)=>items.id !== product.id))
        setIsOpen(true)
    },[])

    const updateQuantity = useCallback ((productId, quantity)=>{
       if(quantity < 1){
        removeItems(productId)
        return
       }
       setItems(prevItems.map((item)=>(item.id == productId ? {...item, quantity} : item )))
    },[])

    const clearCart = useCallback (()=>{
      
       setItems([])
    },[])

    const cartTotal = items.reduce((item)=>total+item.price*item.quantity,0)
    


    return <CartContext.Provider value={{items,addItems, removeItems ,updateQuantity, clearCart, setItems, cartTotal}}>{children}</CartContext.Provider>
  return (
    <>
      {children}
    </>
  )
}

export const CartContext  = createContext | undefined
