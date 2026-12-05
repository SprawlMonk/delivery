import { createContext, useState } from 'react';

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const isInCart = (itemId) => cartItems.some((item) => item.id === itemId);

  const addCartItem = (item, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCartItems((current) => {
      if (current.some((cartItem) => cartItem.id === item.id)) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      }
      return [...current, { ...item, quantity }];
    });
  };

  const deleteCartItem = (itemId) => {
    setCartItems((current) => current.filter((item) => item.id !== itemId));
  };

  const cartItemsQuantity = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  const totalAmount = () =>
    cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const deleteCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isInCart,
        addCartItem,
        deleteCartItem,
        deleteCart,
        cartItemsQuantity,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartProvider, CartContext };
