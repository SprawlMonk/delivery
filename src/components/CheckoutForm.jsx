import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import db from '../db/db';
import { CartContext } from '../context/CartContext';
import CartItems from './CartItems';

const emptyForm = {
  name: '',
  lastName: '',
  phoneNumber: '',
  emailPrimary: '',
  emailSecondary: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9 +()-]{8,20}$/;

const validate = (data) => {
  const errors = {};
  if (!data.name.trim()) errors.name = 'Escribe tu nombre.';
  if (!data.lastName.trim()) errors.lastName = 'Escribe tu apellido.';
  if (!PHONE_RE.test(data.phoneNumber.trim()))
    errors.phoneNumber = 'Escribe un teléfono válido.';
  if (!EMAIL_RE.test(data.emailPrimary.trim()))
    errors.emailPrimary = 'Escribe un correo válido.';
  if (data.emailPrimary.trim() !== data.emailSecondary.trim())
    errors.emailSecondary = 'Los correos no coinciden.';
  return errors;
};

const fields = [
  { name: 'name', label: 'Nombre', type: 'text', autoComplete: 'given-name' },
  {
    name: 'lastName',
    label: 'Apellido',
    type: 'text',
    autoComplete: 'family-name',
  },
  { name: 'phoneNumber', label: 'Teléfono', type: 'tel', autoComplete: 'tel' },
  {
    name: 'emailPrimary',
    label: 'Correo',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'emailSecondary',
    label: 'Confirma tu correo',
    type: 'email',
    autoComplete: 'off',
  },
];

const CheckoutForm = () => {
  const { cartItems, totalAmount, deleteCart } = useContext(CartContext);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const saveInputData = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveOrder = async (e) => {
    e.preventDefault();
    const found = validate(formData);
    setErrors(found);
    if (Object.keys(found).length > 0 || cartItems.length === 0) return;

    setSending(true);
    setSendError('');
    try {
      const buyer = {
        name: formData.name.trim(),
        lastName: formData.lastName.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        emailPrimary: formData.emailPrimary.trim(),
      };
      const order = {
        buyer,
        items: cartItems.map(({ id, title, price, quantity }) => ({
          id,
          title,
          price,
          quantity,
        })),
        total: totalAmount(),
        date: serverTimestamp(),
      };
      const ref = await addDoc(collection(db, 'orders'), order);
      setOrderId(ref.id);
      deleteCart();
    } catch {
      setSendError(
        'No se pudo enviar la orden. Revisa tu conexión e inténtalo otra vez.'
      );
    } finally {
      setSending(false);
    }
  };

  if (orderId) {
    return (
      <div className="IdOrder">
        <h1 className="h3">¡Orden recibida!</h1>
        <p>{`Número de orden: ${orderId}`}</p>
        <Button as={Link} to="/" variant="primary">
          Volver a la tienda
        </Button>
      </div>
    );
  }

  return (
    <div className="checkout">
      <CartItems />
      {cartItems.length > 0 && (
        <Container className="mt-4 px-0">
          <Form className="form-checkout" onSubmit={saveOrder} noValidate>
            <Row className="g-3">
              {fields.map((field) => (
                <Col
                  md={field.name.startsWith('email') ? 6 : 4}
                  key={field.name}
                >
                  <Form.Group controlId={`checkout-${field.name}`}>
                    <Form.Label>{field.label}</Form.Label>
                    <Form.Control
                      type={field.type}
                      name={field.name}
                      autoComplete={field.autoComplete}
                      value={formData[field.name]}
                      onChange={saveInputData}
                      isInvalid={Boolean(errors[field.name])}
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors[field.name]}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              ))}
            </Row>
            {sendError && (
              <p className="text-danger mt-3" role="alert">
                {sendError}
              </p>
            )}
            <Button className="sendOrder mt-3" type="submit" disabled={sending}>
              {sending ? 'Enviando…' : 'Enviar orden'}
            </Button>
          </Form>
        </Container>
      )}
    </div>
  );
};

export default CheckoutForm;
