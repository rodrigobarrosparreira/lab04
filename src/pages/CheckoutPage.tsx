import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { usePlatform } from '../services/platformService';
import { dataPtBr, moeda } from '../utils/format';

export function CheckoutPage() {
  const {
    dbAssinaturas,
    dbPagamentos,
    dbPlanos,
    dbUsuarios,
    errorMessage,
    isLoading,
    processarCheckout,
  } =
    usePlatform();
  const podeComprar = dbUsuarios.length > 0 && dbPlanos.length > 0;

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Header className="bg-dark text-white text-center py-3">
              <Card.Title as="h4" className="mb-0">Checkout</Card.Title>
            </Card.Header>
            <Card.Body className="bg-light">
              {!podeComprar && <Alert variant="warning">Cadastre 1 usuario e 1 plano.</Alert>}
              <Form
                onSubmit={async (event) => {
                  event.preventDefault();
                  const formData = new FormData(event.currentTarget);
                  const transacao = await processarCheckout({
                    idUsuario: String(formData.get('usuarioCheckout') || ''),
                    idPlano: String(formData.get('planoCheckout') || ''),
                    metodo: String(formData.get('metodoCheckout') || ''),
                  });

                  if (!transacao) {
                    return;
                  }

                  window.alert(`Pagamento aprovado!\n\nTransacao: ${transacao}`);
                }}
              >
                <Form.Group className="mb-3" controlId="usuarioCheckout">
                  <Form.Label>Cliente</Form.Label>
                  <Form.Select name="usuarioCheckout" required disabled={!podeComprar} defaultValue="">
                    <option value="">Selecione...</option>
                    {dbUsuarios.map((usuario) => (
                      <option key={usuario.id_Usuario} value={usuario.id_Usuario}>
                        {usuario.nomeCompleto}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3" controlId="planoCheckout">
                  <Form.Label>Plano</Form.Label>
                  <Form.Select name="planoCheckout" required disabled={!podeComprar} defaultValue="">
                    <option value="">Selecione...</option>
                    {dbPlanos.map((plano) => (
                      <option key={plano.id_Plano} value={plano.id_Plano}>
                        {`${plano.nome} - ${moeda(plano.preco)}`}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-4" controlId="metodoCheckout">
                  <Form.Label>Metodo</Form.Label>
                  <Form.Select name="metodoCheckout" required disabled={!podeComprar} defaultValue="">
                    <option value="">Selecione...</option>
                    <option value="Cartao">Cartao de Credito</option>
                    <option value="PIX">PIX</option>
                    <option value="Boleto">Boleto Bancario</option>
                  </Form.Select>
                </Form.Group>
                <Button type="submit" variant="success" size="lg" className="w-100 shadow" disabled={!podeComprar}>
                  Pagar
                </Button>
              </Form>
            </Card.Body>
          </Card>

          <h4 className="mt-4">Transacoes</h4>
          <Table bordered size="sm" responsive>
              <thead>
                <tr>
                  <th>Transacao</th>
                  <th>Cliente</th>
                  <th>Vencimento</th>
                  <th>Metodo</th>
                </tr>
              </thead>
              <tbody>
                {dbPagamentos.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      Nenhuma transacao.
                    </td>
                  </tr>
                ) : (
                  dbPagamentos.map((pagamento) => {
                    const assinatura = dbAssinaturas.find((item) => item.id_Assinatura === pagamento.id_Assinatura);
                    const usuario = assinatura
                      ? dbUsuarios.find((item) => item.id_Usuario === assinatura.id_Usuario)
                      : null;

                    return (
                      <tr key={pagamento.id_Pagamento}>
                        <td><span className="text-muted">{pagamento.id_Transacao_Gateway}</span></td>
                        <td><strong>{usuario?.nomeCompleto ?? ''}</strong></td>
                        <td>{assinatura ? dataPtBr(assinatura.dataFim) : ''}</td>
                        <td><Badge bg="success">{pagamento.metodoPagamento}</Badge></td>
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
