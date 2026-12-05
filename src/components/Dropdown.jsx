import { NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const categories = ['Comida', 'Farmacia', 'Tienda'];

const DropdownMenu = () => {
  return (
    <NavDropdown title="Categorías" id="categories-dropdown">
      {categories.map((category) => (
        <NavDropdown.Item as={Link} to={`/category/${category}`} key={category}>
          {category}
        </NavDropdown.Item>
      ))}
    </NavDropdown>
  );
};

export default DropdownMenu;
