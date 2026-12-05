import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import cartLogo from '../assets/cartWidget.png';

const CartWidget = () => {
  const { cartItemsQuantity } = useContext(CartContext);
  const quantity = cartItemsQuantity();

  return (
    <span className="cartWidget">
      <img src={cartLogo} alt="" width="24" height="24" />
      <span className="visually-hidden">Productos en el carrito:</span>
      {quantity > 0 && <span className="badge bg-dark ms-1">{quantity}</span>}
    </span>
  );
};

export default CartWidget;
