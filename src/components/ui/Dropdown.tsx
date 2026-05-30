import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom';

type DropdownOption = {
  label: string;
  to: string;
};

type DropdownProps = {
  button: string;
  options: DropdownOption[];
};

export function Dropdown({ button, options }: DropdownProps) {
  return (
    <NavDropdown title={button} menuVariant="light">
      {options.map((option) => (
        <NavDropdown.Item
          as={NavLink}
          key={option.to}
          to={option.to}
        >
          {option.label}
        </NavDropdown.Item>
      ))}
    </NavDropdown>
  );
}
