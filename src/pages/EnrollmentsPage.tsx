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
import { dataPtBr } from '../utils/format';

export function EnrollmentsPage() {
  const { dbCursos, dbMatriculas, dbUsuarios, errorMessage, isLoading, saveMatricula } =
    usePlatform();
  const [editingId, setEditingId] = useState<string | null>(null);

  const matriculaEmEdicao = dbMatriculas.find((matricula) => matricula.id_Matricula === editingId);
  const podeMatricular = dbUsuarios.length > 0 && dbCursos.length > 0;

  return (
    <Container as="main">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <Row className="justify-content-center">
        <Col md={8}>
          <FormCard
            title={matriculaEmEdicao ? 'Editar Matricula' : 'Nova Matricula'}
            headerClassName="bg-info text-white"
            variant="info"
          >
            {!podeMatricular && <Alert variant="warning">Cadastre 1 usuario e 1 curso.</Alert>}
            <Form
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const error = await saveMatricula(
                  {
                    idUsuario: String(formData.get('alunoMatricula') || ''),
                    idCurso: String(formData.get('cursoMatricula') || ''),
                  },
                  editingId ?? undefined,
                );

                if (error) {
                  window.alert(error);
                  return;
                }

                setEditingId(null);
                window.alert(matriculaEmEdicao ? 'Matricula atualizada com sucesso!' : 'Matricula realizada com sucesso!');
              }}
            >
              <Form.Group className="mb-3" controlId="alunoMatricula">
                <Form.Label>Aluno *</Form.Label>
                <Form.Select name="alunoMatricula" required disabled={!podeMatricular} defaultValue={matriculaEmEdicao?.id_Usuario ?? ''} key={`matricula-user-${editingId ?? 'novo'}`}>
                  <option value="">Selecione...</option>
                  {dbUsuarios.map((usuario) => (
                    <option key={usuario.id_Usuario} value={usuario.id_Usuario}>
                      {usuario.nomeCompleto}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3" controlId="cursoMatricula">
                <Form.Label>Curso *</Form.Label>
                <Form.Select name="cursoMatricula" required disabled={!podeMatricular} defaultValue={matriculaEmEdicao?.id_Curso ?? ''} key={`matricula-curso-${editingId ?? 'novo'}`}>
                  <option value="">Selecione...</option>
                  {dbCursos.map((curso) => (
                    <option key={curso.id_Curso} value={curso.id_Curso}>
                      {curso.titulo}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="info" className="text-white flex-grow-1" disabled={!podeMatricular}>
                  {matriculaEmEdicao ? 'Atualizar Matricula' : 'Matricular'}
                </Button>
                {matriculaEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </Form>
          </FormCard>

          <h4 className="mt-4">Matriculas Ativas</h4>
          <Table striped responsive>
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Curso</th>
                  <th>Data</th>
                  <th>Status</th>
                  <th className="text-center">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {dbMatriculas.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center">
                      Nenhuma matricula.
                    </td>
                  </tr>
                ) : (
                  dbMatriculas.map((matricula) => {
                    const aluno = dbUsuarios.find((usuario) => usuario.id_Usuario === matricula.id_Usuario);
                    const curso = dbCursos.find((item) => item.id_Curso === matricula.id_Curso);
                    return (
                      <tr key={matricula.id_Matricula}>
                        <td><strong>{aluno?.nomeCompleto ?? ''}</strong></td>
                        <td>{curso?.titulo ?? ''}</td>
                        <td>{dataPtBr(matricula.dataMatricula)}</td>
                        <td>
                          {matricula.dataConclusao ? (
                            <Badge bg="success">Concluido</Badge>
                          ) : (
                            <Badge bg="primary">Em andamento</Badge>
                          )}
                        </td>
                        <td className="text-center">
                          <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingId(matricula.id_Matricula)}>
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
