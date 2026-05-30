import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { FormCard } from '../components/ui/Form';
import { usePlatform } from '../services/platformService';

export function TrailsPage() {
  const { dbCategorias, dbTrilhas, errorMessage, isLoading, saveTrilha } = usePlatform();
  const [editingId, setEditingId] = useState<string | null>(null);

  const trilhaEmEdicao = dbTrilhas.find((trilha) => trilha.id_Trilha === editingId);
  const podeCriarTrilha = dbCategorias.length > 0;

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <FormCard
            title={trilhaEmEdicao ? 'Editar Trilha' : 'Cadastro de Trilha'}
            headerClassName="bg-info text-white"
            variant="info"
          >
            {!podeCriarTrilha && <Alert variant="warning">Cadastre uma categoria primeiro.</Alert>}
            <Form
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                await saveTrilha(
                  {
                    titulo: String(formData.get('tituloTrilha') || '').trim(),
                    descricao: String(formData.get('descTrilha') || '').trim(),
                    id_Categoria: String(formData.get('catTrilha') || ''),
                  },
                  editingId ?? undefined,
                );
                setEditingId(null);
                window.alert(trilhaEmEdicao ? 'Trilha atualizada com sucesso!' : 'Trilha salva!');
              }}
            >
              <Form.Group className="mb-3" controlId="tituloTrilha">
                <Form.Label>Titulo da Trilha *</Form.Label>
                <Form.Control name="tituloTrilha" required disabled={!podeCriarTrilha} defaultValue={trilhaEmEdicao?.titulo ?? ''} key={`trilha-titulo-${editingId ?? 'novo'}`} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="catTrilha">
                <Form.Label>Categoria *</Form.Label>
                <Form.Select name="catTrilha" required disabled={!podeCriarTrilha} defaultValue={trilhaEmEdicao?.id_Categoria ?? ''} key={`trilha-cat-${editingId ?? 'novo'}`}>
                  <option value="">Selecione uma categoria...</option>
                  {dbCategorias.map((cat) => (
                    <option key={cat.id_Categoria} value={cat.id_Categoria}>
                      {cat.nome}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3" controlId="descTrilha">
                <Form.Label>Descricao</Form.Label>
                <Form.Control as="textarea" name="descTrilha" rows={2} disabled={!podeCriarTrilha} defaultValue={trilhaEmEdicao?.descricao ?? ''} key={`trilha-desc-${editingId ?? 'novo'}`} />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="info" className="text-white flex-grow-1" disabled={!podeCriarTrilha}>
                  {trilhaEmEdicao ? 'Atualizar Trilha' : 'Salvar Trilha'}
                </Button>
                {trilhaEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </Form>
          </FormCard>

          <h4 className="mt-4">Trilhas Disponiveis</h4>
          <Table striped responsive>
              <thead>
                <tr>
                  <th>Titulo</th>
                  <th>Categoria</th>
                  <th>Descricao</th>
                  <th className="text-center">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {dbTrilhas.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      Nenhuma trilha.
                    </td>
                  </tr>
                ) : (
                  dbTrilhas.map((trilha) => {
                    const categoria = dbCategorias.find((cat) => cat.id_Categoria === trilha.id_Categoria);
                    return (
                      <tr key={trilha.id_Trilha}>
                        <td><strong>{trilha.titulo}</strong></td>
                        <td><Badge bg="secondary">{categoria?.nome ?? ''}</Badge></td>
                        <td>{trilha.descricao}</td>
                        <td className="text-center">
                          <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingId(trilha.id_Trilha)}>
                            Editar
                          </Button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </Table>
        </Col>
      </Row>
    </Container>
  );
}
