import { useContext, useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { CartContext } from '../context/CartContext';

const ItemQuantityForm = ({ item }) => {
  const { addCartItem } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addCartItem(item, quantity);
    setAdded(true);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Label htmlFor={`quantity-${item.id}`}>Cantidad</Form.Label>
      <Form.Select
        id={`quantity-${item.id}`}
        value={quantity}
        onChange={(e) => {
          setQuantity(Number(e.target.value));
          setAdded(false);
        }}
        className="mb-2"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </Form.Select>
      <Button type="submit">Agregar al carrito</Button>
      {added && (
        <p className="text-success mt-2 mb-0" role="status">
          Agregado al carrito.
        </p>
      )}
    </Form>
  );
};

export default ItemQuantityForm;
