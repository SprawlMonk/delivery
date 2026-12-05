import Card from 'react-bootstrap/Card';
import ItemQuantityForm from './ItemQuantityForm';
import { formatPrice, imagePath } from '../utils/format';

const ItemDetailCard = ({ item }) => {
  return (
    <Card className="itemDetail">
      <Card.Img
        variant="top"
        src={imagePath(item.thumbnail)}
        alt={item.title}
      />
      <Card.Body>
        <Card.Title>{item.title}</Card.Title>
        <Card.Text>{item.description}</Card.Text>
        <Card.Text>{`Precio: ${formatPrice(item.price)}`}</Card.Text>
        <ItemQuantityForm item={item} />
      </Card.Body>
    </Card>
  );
};

export default ItemDetailCard;
