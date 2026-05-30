import Container from 'react-bootstrap/Container';
import NavBootstrap from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { Dropdown } from './Dropdown';

const academicOptions = [
  { label: 'Categorias', to: '/categorias' },
  { label: 'Cursos e Modulos', to: '/cursos' },
  { label: 'Trilhas de Conhecimento', to: '/trilhas' },
];

const studentOptions = [
  { label: 'Cadastro de Usuarios', to: '/usuarios' },
  { label: 'Matriculas', to: '/matriculas' },
  { label: 'Progresso e Certificados', to: '/progresso' },
];

const financeOptions = [
  { label: 'Planos', to: '/planos' },
  { label: 'Checkout e Pagamentos', to: '/checkout' },
];

export function Nav() {
  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="mb-4" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Plataforma - Cursos
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <NavBootstrap className="ms-auto">
            <Dropdown button="Academico" options={academicOptions} />
            <Dropdown button="Alunos" options={studentOptions} />
            <Dropdown button="Financeiro" options={financeOptions} />
          </NavBootstrap>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
