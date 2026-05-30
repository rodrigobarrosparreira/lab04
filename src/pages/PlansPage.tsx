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
import { moeda } from '../utils/format';

export function PlansPage() {
  const { dbPlanos, errorMessage, isLoading, savePlano } = usePlatform();
  const [editingId, setEditingId] = useState<string | null>(null);

  const planoEmEdicao = dbPlanos.find((plano) => plano.id_Plano === editingId);

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <FormCard
            title={planoEmEdicao ? 'Editar Plano' : 'Cadastrar Plano'}
            headerClassName="bg-primary text-white"
            variant="primary"
          >
            <Form
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                await savePlano(
                  {
                    nome: String(formData.get('nomePlano') || '').trim(),
                    preco: Number(formData.get('precoPlano') || 0),
                    duracaoMeses: Number(formData.get('duracaoPlano') || 0),
                  },
                  editingId ?? undefined,
                );
                setEditingId(null);
                window.alert(planoEmEdicao ? 'Plano atualizado com sucesso!' : 'Plano cadastrado!');
              }}
            >
              <Row>
                <Col md={8}>
                  <Form.Group className="mb-3" controlId="nomePlano">
                    <Form.Label>Nome do Plano *</Form.Label>
                    <Form.Control name="nomePlano" required defaultValue={planoEmEdicao?.nome ?? ''} key={`plano-nome-${editingId ?? 'novo'}`} />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3" controlId="duracaoPlano">
                    <Form.Label>Duracao (Meses) *</Form.Label>
                    <Form.Control type="number" name="duracaoPlano" min={1} required defaultValue={planoEmEdicao?.duracaoMeses ?? ''} key={`plano-duracao-${editingId ?? 'novo'}`} />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3" controlId="precoPlano">
                <Form.Label>Preco Total (R$) *</Form.Label>
                <Form.Control type="number" name="precoPlano" step="0.01" min={0} required defaultValue={planoEmEdicao?.preco ?? ''} key={`plano-preco-${editingId ?? 'novo'}`} />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="primary" className="flex-grow-1">
                  {planoEmEdicao ? 'Atualizar Plano' : 'Salvar Plano'}
                </Button>
                {planoEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </Form>
          </FormCard>

          <h4 className="mt-4">Planos</h4>
          <Table striped responsive>
              <thead>
                <tr>
                  <th>Plano</th>
                  <th>Duracao</th>
                  <th>Preco</th>
                  <th className="text-center">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {dbPlanos.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      Nenhum plano.
                    </td>
                  </tr>
                ) : (
                  dbPlanos.map((plano) => (
                    <tr key={plano.id_Plano}>
                      <td><strong>{plano.nome}</strong></td>
                      <td>{`${plano.duracaoMeses} meses`}</td>
                      <td>{moeda(plano.preco)}</td>
                      <td className="text-center">
                        <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingId(plano.id_Plano)}>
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
