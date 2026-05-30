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

export function CategoriesPage() {
  const { dbCategorias, errorMessage, isLoading, saveCategoria } = usePlatform();
  const [editingId, setEditingId] = useState<string | null>(null);

  const categoriaEmEdicao = dbCategorias.find((cat) => cat.id_Categoria === editingId);

  async function handleSubmit(formData: FormData) {
    const error = await saveCategoria(
      {
        nome: String(formData.get('nomeCategoria') || '').trim(),
        descricao: String(formData.get('descCategoria') || '').trim(),
      },
      editingId ?? undefined,
    );

    if (error) {
      window.alert(error);
      return false;
    }

    setEditingId(null);
    window.alert(categoriaEmEdicao ? 'Categoria atualizada com sucesso!' : 'Categoria salva com sucesso!');
    return true;
  }

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <FormCard
            title={categoriaEmEdicao ? 'Cadastro de Categoria' : 'Cadastro de Categoria'}
            headerClassName="bg-primary text-white"
            variant="primary"
          >
            <Form
              onSubmit={async (event) => {
                event.preventDefault();
                const sucesso = await handleSubmit(new FormData(event.currentTarget));
                if (sucesso) {
                  event.currentTarget.reset();
                }
              }}
            >
              <Form.Group className="mb-3" controlId="nomeCategoria">
                <Form.Label>Nome da Categoria *</Form.Label>
                <Form.Control
                  type="text"
                  name="nomeCategoria"
                  defaultValue={categoriaEmEdicao?.nome ?? ''}
                  required
                  key={`nome-${editingId ?? 'novo'}`}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="descCategoria">
                <Form.Label>Descricao</Form.Label>
                <Form.Control
                  as="textarea"
                  name="descCategoria"
                  rows={3}
                  defaultValue={categoriaEmEdicao?.descricao ?? ''}
                  key={`desc-${editingId ?? 'novo'}`}
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="success" className="flex-grow-1">
                  {categoriaEmEdicao ? 'Atualizar Categoria' : 'Salvar Categoria'}
                </Button>
                {categoriaEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </Form>
          </FormCard>

          <h4 className="mt-4">Categorias Cadastradas</h4>
          <Table striped hover responsive>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Descricao</th>
                  <th className="text-center">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {dbCategorias.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="text-center">
                      Nenhuma categoria cadastrada.
                    </td>
                  </tr>
                ) : (
                  dbCategorias.map((cat) => (
                    <tr key={cat.id_Categoria}>
                      <td>{cat.nome}</td>
                      <td>{cat.descricao}</td>
                      <td className="text-center">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline-primary"
                          onClick={() => setEditingId(cat.id_Categoria)}
                        >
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
