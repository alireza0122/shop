"use client"
import { createContext, useContext, useState } from "react";

type ShoppingCartContextProviderType = {
    children: React.ReactNode
}

export type CartItems = {
    id: number
    qty: number
}

type TShoppingContext = {
    cartItems: CartItems[]
    handleIncreaseProductQty: (id: number) => void
    getProductQty: (id: number) => number
}

const ShoppingContext = createContext({} as TShoppingContext)

export const useShoppingContext = () => useContext(ShoppingContext)

export function ShoppingContextProvider({ children }: ShoppingCartContextProviderType) {

    const [cartItems, setCartItems] = useState<CartItems[]>([]);

    const getProductQty = (id: number) => {
        return cartItems.find(item => item.id === id)?.qty || 0
    }

    const handleIncreaseProductQty = (id: number) => {
        setCartItems(currentItems => {
            const isNewProduct = currentItems.find(item => item.id === id) == null;

            if (isNewProduct) {
                return [...currentItems, { id, qty: 1 }]
            }

            return currentItems.map(item =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        })
    }

    return (
        <ShoppingContext.Provider value={{ cartItems, handleIncreaseProductQty, getProductQty }}>
            {children}
        </ShoppingContext.Provider>
    )
}
