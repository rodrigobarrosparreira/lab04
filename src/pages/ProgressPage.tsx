import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { usePlatform } from '../services/platformService';
import { dataPtBr } from '../utils/format';

export function ProgressPage() {
  const {
    dbCertificados,
    dbCursos,
    dbMatriculas,
    dbUsuarios,
    errorMessage,
    isLoading,
    emitirCertificado,
  } =
    usePlatform();

  const matriculasAtivas = dbMatriculas.filter((matricula) => matricula.dataConclusao === null);

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm mb-4" border="success">
            <Card.Header className="bg-success text-white">
              <Card.Title as="h4" className="mb-0">Conclusao e Certificado</Card.Title>
            </Card.Header>
            <Card.Body>
              {matriculasAtivas.length === 0 && <Alert variant="info">Sem matriculas em andamento.</Alert>}
              <Form
                onSubmit={async (event) => {
                  event.preventDefault();
                  const formData = new FormData(event.currentTarget);
                  const idMatricula = String(formData.get('matriculaPendente') || '');
                  await emitirCertificado(idMatricula);
                  window.alert('Certificado gerado com sucesso.');
                }}
              >
                <Form.Group className="mb-3" controlId="matriculaPendente">
                  <Form.Label>Matricula Pendente *</Form.Label>
                  <Form.Select name="matriculaPendente" required disabled={matriculasAtivas.length === 0} defaultValue="">
                    <option value="">Selecione um curso em andamento...</option>
                    {matriculasAtivas.map((matricula) => {
                      const aluno = dbUsuarios.find((usuario) => usuario.id_Usuario === matricula.id_Usuario);
                      const curso = dbCursos.find((item) => item.id_Curso === matricula.id_Curso);
                      return (
                        <option key={matricula.id_Matricula} value={matricula.id_Matricula}>
                          {`${aluno?.nomeCompleto ?? ''} - ${curso?.titulo ?? ''}`}
                        </option>
                      );
                    })}
                  </Form.Select>
                </Form.Group>
                <Button type="submit" variant="success" className="w-100" disabled={matriculasAtivas.length === 0}>
                  Marcar como Concluido
                </Button>
              </Form>
            </Card.Body>
          </Card>

          <h4 className="mt-5 mb-3 text-center">Mural de Certificados</h4>
          <Row>
            {dbCertificados.length === 0 ? (
              <Col xs={12}>
                <p className="text-center text-muted">Nenhum certificado emitido.</p>
              </Col>
            ) : (
              dbCertificados.map((certificado) => {
                const aluno = dbUsuarios.find((usuario) => usuario.id_Usuario === certificado.id_Usuario);
                const curso = dbCursos.find((item) => item.id_Curso === certificado.id_Curso);

                return (
                  <Col md={6} className="mb-3" key={certificado.id_Certificado}>
                    <Card border="warning" className="h-100 shadow-sm">
                      <Card.Body className="text-center">
                        <Card.Title as="h5" className="text-warning fw-bold">CERTIFICADO</Card.Title>
                        <p className="mb-1">Certificamos que</p>
                        <h4 className="mb-2"><strong>{aluno?.nomeCompleto ?? ''}</strong></h4>
                        <p className="mb-2">concluiu o curso de</p>
                        <h6 className="fw-bold mb-3">{curso?.titulo ?? ''}</h6>
                        <hr />
                        <div className="d-flex justify-content-between text-muted certificado-meta">
                          <span>{`Data: ${dataPtBr(certificado.dataEmissao)}`}</span>
                          <span>{`Cod: ${certificado.codigoVerificacao}`}</span>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })
            )}
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
