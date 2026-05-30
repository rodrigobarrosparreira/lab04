import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { FormCard } from '../components/ui/Form';
import { usePlatform } from '../services/platformService';
import { dataPtBr } from '../utils/format';

export function UsersPage() {
  const { dbUsuarios, errorMessage, isLoading, saveUsuario } = usePlatform();
  const [editingId, setEditingId] = useState<string | null>(null);

  const usuarioEmEdicao = dbUsuarios.find((usuario) => usuario.id_Usuario === editingId);

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <FormCard
            title={usuarioEmEdicao ? 'Editar Usuario' : 'Cadastro de Usuario'}
            headerClassName="bg-warning text-dark"
            variant="warning"
          >
            <Form
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const error = await saveUsuario(
                  {
                    nomeCompleto: String(formData.get('nomeUsuario') || '').trim(),
                    email: String(formData.get('emailUsuario') || '').trim(),
                    senhaHash: String(formData.get('senhaUsuario') || ''),
                  },
                  editingId ?? undefined,
                );

                if (error) {
                  window.alert(error);
                  return;
                }

                setEditingId(null);
                window.alert(usuarioEmEdicao ? 'Usuario atualizado com sucesso!' : 'Usuario cadastrado!');
              }}
            >
              <Form.Group className="mb-3" controlId="nomeUsuario">
                <Form.Label>Nome Completo *</Form.Label>
                <Form.Control name="nomeUsuario" required defaultValue={usuarioEmEdicao?.nomeCompleto ?? ''} key={`user-nome-${editingId ?? 'novo'}`} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="emailUsuario">
                <Form.Label>E-mail *</Form.Label>
                <Form.Control type="email" name="emailUsuario" required defaultValue={usuarioEmEdicao?.email ?? ''} key={`user-email-${editingId ?? 'novo'}`} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="senhaUsuario">
                <Form.Label>{`Senha ${usuarioEmEdicao ? '' : '*'}`}</Form.Label>
                <Form.Control type="password" name="senhaUsuario" required={!usuarioEmEdicao} minLength={usuarioEmEdicao ? undefined : 6} />
                {usuarioEmEdicao && <Form.Text>Deixe em branco para manter a senha atual.</Form.Text>}
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="warning" className="flex-grow-1 fw-bold">
                  {usuarioEmEdicao ? 'Atualizar Usuario' : 'Cadastrar'}
                </Button>
                {usuarioEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </Form>
          </FormCard>

          <h4 className="mt-4">Usuarios Cadastrados</h4>
          <Table striped responsive>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Data</th>
                  <th className="text-center">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {dbUsuarios.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      Nenhum usuario.
                    </td>
                  </tr>
                ) : (
                  dbUsuarios.map((usuario) => (
                    <tr key={usuario.id_Usuario}>
                      <td><strong>{usuario.nomeCompleto}</strong></td>
                      <td>{usuario.email}</td>
                      <td>{dataPtBr(usuario.dataCadastro)}</td>
                      <td className="text-center">
                        <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingId(usuario.id_Usuario)}>
                          Editar
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
        </Col>
      </Row>
    </Container>
  );
}
