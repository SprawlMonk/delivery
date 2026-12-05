import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Button, Row, Col } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { formatPrice, imagePath } from '../utils/format';

// Shared list used by the cart page and the checkout page.
const CartItems = ({ editable = false }) => {
  const { cartItems, totalAmount, deleteCartItem } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <>
        <h1>El carrito está vacío</h1>
        <Button as={Link} to="/" variant="primary">
          Continuar comprando
        </Button>
      </>
    );
  }

  return (
    <div className="cart">
      {cartItems.map((item) => (
        <Row className="cartItem align-items-center" key={item.id}>
          <Col xs={12} sm>
            <p className="mb-0">{item.title}</p>
          </Col>
          <Col xs={4} sm>
            <img src={imagePath(item.thumbnail)} alt={item.title} />
          </Col>
          <Col xs={4} sm>
            <p className="mb-0">{`Unidades: ${item.quantity}`}</p>
          </Col>
          <Col xs={4} sm>
            <p className="mb-0">{formatPrice(item.price * item.quantity)}</p>
          </Col>
          {editable && (
            <Col xs={12} sm="auto">
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => deleteCartItem(item.id)}
              >
                Quitar
              </Button>
            </Col>
          )}
        </Row>
      ))}
      <p className="fw-bold mt-3">{`Total: ${formatPrice(totalAmount())}`}</p>
    </div>
  );
};

export default CartItems;
