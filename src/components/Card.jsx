import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { formatPrice, imagePath } from '../utils/format';

const BasicCard = ({ item }) => {
  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={imagePath(item.thumbnail)}
        alt={item.title}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{item.title}</Card.Title>
        <Card.Text>{formatPrice(item.price)}</Card.Text>
        <Button
          as={Link}
          to={`/item/${item.id}`}
          variant="primary"
          className="mt-auto"
        >
          Ver producto
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BasicCard;
