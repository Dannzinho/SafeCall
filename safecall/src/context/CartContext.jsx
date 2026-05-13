import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext({});

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});
  const [cartMenu, setCartMenu] = useState([]);
  const [cartRestaurant, setCartRestaurant] = useState(null);

  function addItem(item, restaurant) {

    if (cartRestaurant && cartRestaurant.id !== restaurant.id) {
      setCart({ [item.id]: 1 });
      setCartMenu(restaurant.menu);
      setCartRestaurant(restaurant);
      return;
    }
    setCart(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
    setCartMenu(restaurant.menu);
    setCartRestaurant(restaurant);
  }

  function removeItem(itemId) {
    setCart(prev => {
      const next = { ...prev };
      if (next[itemId] > 1) next[itemId]--;
      else delete next[itemId];
      return next;
    });
  }

  function clearCart() {
    setCart({});
    setCartMenu([]);
    setCartRestaurant(null);
  }

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = cartMenu.reduce(
    (acc, item) => acc + (cart[item.id] || 0) * item.price, 0
  );
  const cartItems = cartMenu.filter(item => (cart[item.id] || 0) > 0);

  return (
    <CartContext.Provider value={{
      cart, cartMenu, cartRestaurant, cartItems,
      totalItems, totalPrice,
      addItem, removeItem, clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
