import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import CartItems from './CartItems';

const Cart = () => {
  const { cartItems, deleteCart } = useContext(CartContext);

  return (
    <section className="cartContainer">
      <CartItems editable />
      {cartItems.length > 0 && (
        <div className="d-flex gap-2">
          <Button as={Link} to="/checkout" variant="primary">
            Ir a pagar
          </Button>
          <Button variant="outline-secondary" onClick={deleteCart}>
            Vaciar carrito
          </Button>
        </div>
      )}
    </section>
  );
};

export default Cart;
