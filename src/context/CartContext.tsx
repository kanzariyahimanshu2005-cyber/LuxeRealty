import React, { createContext, useContext, useState } from 'react';
import { Property } from '../data/properties';

interface CartContextType {
  cart: Property[];
  addToCart: (property: Property) => void;
  removeFromCart: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Property[]>([]);

  const addToCart = (property: Property) => {
    setCart((prev) => (prev.find((p) => p.id === property.id) ? prev : [...prev, property]));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
