"use client"

import { createContext, useContext, useReducer, useEffect } from "react"

const CartContext = createContext(null)

function cartReducer(state, action) {
  let newState

  switch (action.type) {
    case "LOAD_CART": {
      const items = action.payload
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
      newState = { items, total, itemCount, isLoaded: true }
      break
    }

    case "ADD_ITEM": {
      const existingItemIndex = state.items.findIndex((item) => item.id === action.payload.id)

      let updatedItems
      if (existingItemIndex >= 0) {
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: item.quantity + 1 } : item,
        )
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }]
      }

      const total = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)

      newState = { ...state, items: updatedItems, total, itemCount }
      break
    }

    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter((item) => item.id !== action.payload)
      const total = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)

      newState = { ...state, items: updatedItems, total, itemCount }
      break
    }

    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_ITEM", payload: action.payload.id })
      }

      const updatedItems = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item,
      )
      const total = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)

      newState = { ...state, items: updatedItems, total, itemCount }
      break
    }

    case "CLEAR_CART":
      newState = { items: [], total: 0, itemCount: 0, isLoaded: state.isLoaded }
      break

    default:
      return state
  }

  // Save to localStorage if loaded
  if (newState.isLoaded && typeof window !== "undefined") {
    try {
      localStorage.setItem("cart", JSON.stringify(newState.items))
    } catch (error) {
      console.error("Failed to save cart to localStorage:", error)
    }
  }

  return newState
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    itemCount: 0,
    isLoaded: false,
  })

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedCart = localStorage.getItem("cart")
        if (savedCart) {
          const items = JSON.parse(savedCart)
          dispatch({ type: "LOAD_CART", payload: items })
        } else {
          dispatch({ type: "LOAD_CART", payload: [] })
        }
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error)
        dispatch({ type: "LOAD_CART", payload: [] })
      }
    }
  }, [])

  // Helper functions
  const addItem = (item) => {
    dispatch({ type: "ADD_ITEM", payload: item })
  }

  const removeItem = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id })
  }

  const updateQuantity = (id, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <CartContext.Provider value={{ state, dispatch, addItem, removeItem, updateQuantity, clearCart }}>
        {children}
      </CartContext.Provider>
    </div>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
