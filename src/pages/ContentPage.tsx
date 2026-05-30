import { Fragment, useEffect, useState } from 'react';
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

export function ContentPage() {
  const {
    dbAulas,
    dbCategorias,
    dbCursos,
    dbModulos,
    dbUsuarios,
    errorMessage,
    isLoading,
    ensureDefaultInstructor,
    saveAula,
    saveCurso,
    saveModulo,
  } = usePlatform();
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editingModuleId, setEditingModuleId] = useState<string | null>(null);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [filtroCategoria, setFiltroCategoria] = useState('TODOS');

  useEffect(() => {
    if (!isLoading && dbUsuarios.length === 0) {
      void ensureDefaultInstructor();
    }
  }, [dbUsuarios.length, ensureDefaultInstructor, isLoading]);

  const cursoEmEdicao = dbCursos.find((curso) => curso.id_Curso === editingCourseId);
  const moduloEmEdicao = dbModulos.find((modulo) => modulo.id_Modulo === editingModuleId);
  const aulaEmEdicao = dbAulas.find((aula) => aula.id_Aula === editingLessonId);
  const cursosFiltrados =
    filtroCategoria === 'TODOS'
      ? dbCursos
      : dbCursos.filter((curso) => curso.id_Categoria === filtroCategoria);

  return (
    <Container as="main" className="pb-5">
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {isLoading && <Alert variant="secondary">Carregando dados...</Alert>}
      <h3 className="mb-4 text-center">Gestao de Conteudo</h3>

      <FormCard
        title={cursoEmEdicao ? 'Editar Curso' : '1. Cadastrar Novo Curso'}
        headerClassName="bg-success text-white"
        variant="success"
      >
        <Form
          onSubmit={async (event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            await saveCurso(
              {
                titulo: String(formData.get('tituloCurso') || '').trim(),
                descricao: String(formData.get('descCurso') || '').trim(),
                id_Instrutor: String(formData.get('instCurso') || ''),
                id_Categoria: String(formData.get('catCurso') || ''),
                nivel: String(formData.get('nivelCurso') || ''),
                totalAulas: Number(formData.get('aulasCurso') || 0),
                totalHoras: Number(formData.get('horasCurso') || 0),
              },
              editingCourseId ?? undefined,
            );
            setEditingCourseId(null);
            window.alert(cursoEmEdicao ? 'Curso atualizado com sucesso!' : 'Curso salvo!');
          }}
        >
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="tituloCurso">
                <Form.Label>Titulo do Curso *</Form.Label>
                <Form.Control name="tituloCurso" required defaultValue={cursoEmEdicao?.titulo ?? ''} key={`curso-titulo-${editingCourseId ?? 'novo'}`} />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3" controlId="nivelCurso">
                <Form.Label>Nivel *</Form.Label>
                <Form.Select name="nivelCurso" required defaultValue={cursoEmEdicao?.nivel ?? ''} key={`curso-nivel-${editingCourseId ?? 'novo'}`}>
                <option value="">Selecione...</option>
                <option value="Iniciante">Iniciante</option>
                <option value="Intermediario">Intermediario</option>
                <option value="Avancado">Avancado</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-3" controlId="catCurso">
                <Form.Label>Categoria *</Form.Label>
                <Form.Select name="catCurso" required disabled={dbCategorias.length === 0} defaultValue={cursoEmEdicao?.id_Categoria ?? ''} key={`curso-cat-${editingCourseId ?? 'novo'}`}>
                <option value="">{dbCategorias.length > 0 ? 'Selecione uma categoria...' : 'Cadastre uma categoria!'}</option>
                {dbCategorias.map((cat) => (
                  <option key={cat.id_Categoria} value={cat.id_Categoria}>
                    {cat.nome}
                  </option>
                ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Instrutor *</label>
              <select className="form-select" name="instCurso" required defaultValue={cursoEmEdicao?.id_Instrutor ?? ''} key={`curso-inst-${editingCourseId ?? 'novo'}`}>
                <option value="">Selecione um instrutor...</option>
                {dbUsuarios.map((user) => (
                  <option key={user.id_Usuario} value={user.id_Usuario}>
                    {user.nomeCompleto}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2 mb-3">
              <label className="form-label">Total Aulas</label>
              <input type="number" className="form-control" name="aulasCurso" min={1} required defaultValue={cursoEmEdicao?.totalAulas ?? ''} key={`curso-aulas-${editingCourseId ?? 'novo'}`} />
            </div>
            <div className="col-md-2 mb-3">
              <label className="form-label">Total Horas</label>
              <input type="number" className="form-control" name="horasCurso" min={1} required defaultValue={cursoEmEdicao?.totalHoras ?? ''} key={`curso-horas-${editingCourseId ?? 'novo'}`} />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Descricao</label>
              <input className="form-control" name="descCurso" defaultValue={cursoEmEdicao?.descricao ?? ''} key={`curso-desc-${editingCourseId ?? 'novo'}`} />
            </div>
          </div>
          <div className="d-flex gap-2">
            <Button type="submit" variant="success" className="flex-grow-1" disabled={dbCategorias.length === 0}>
              {cursoEmEdicao ? 'Atualizar Curso' : 'Salvar Curso'}
            </Button>
            {cursoEmEdicao && (
              <Button type="button" variant="outline-secondary" onClick={() => setEditingCourseId(null)}>
                Cancelar
              </Button>
            )}
          </div>
        </Form>
      </FormCard>

      <Row>
        <Col md={6} className="mb-4">
          <FormCard
            title={moduloEmEdicao ? 'Editar Modulo' : '2. Adicionar Modulo'}
            headerClassName="bg-primary text-white"
            variant="primary"
          >
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                await saveModulo(
                  {
                    id_Curso: String(formData.get('cursoDoModulo') || ''),
                    titulo: String(formData.get('tituloModulo') || '').trim(),
                    ordem: Number(formData.get('ordemModulo') || 0),
                  },
                  editingModuleId ?? undefined,
                );
                setEditingModuleId(null);
                window.alert(moduloEmEdicao ? 'Modulo atualizado com sucesso!' : 'Modulo salvo!');
              }}
            >
              <div className="mb-3">
                <label className="form-label">Vincular ao Curso *</label>
                <select className="form-select" name="cursoDoModulo" required disabled={dbCursos.length === 0} defaultValue={moduloEmEdicao?.id_Curso ?? ''} key={`modulo-curso-${editingModuleId ?? 'novo'}`}>
                  <option value="">Selecione um curso...</option>
                  {dbCursos.map((curso) => (
                    <option key={curso.id_Curso} value={curso.id_Curso}>
                      {curso.titulo}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Titulo do Modulo *</label>
                <input className="form-control" name="tituloModulo" required disabled={dbCursos.length === 0} defaultValue={moduloEmEdicao?.titulo ?? ''} key={`modulo-titulo-${editingModuleId ?? 'novo'}`} />
              </div>
              <div className="mb-3">
                <label className="form-label">Ordem *</label>
                <input type="number" className="form-control" name="ordemModulo" min={1} required disabled={dbCursos.length === 0} defaultValue={moduloEmEdicao?.ordem ?? ''} key={`modulo-ordem-${editingModuleId ?? 'novo'}`} />
              </div>
              <div className="d-flex gap-2">
                <Button type="submit" variant="primary" className="flex-grow-1" disabled={dbCursos.length === 0}>
                  {moduloEmEdicao ? 'Atualizar Modulo' : 'Salvar Modulo'}
                </Button>
                {moduloEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingModuleId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </form>
          </FormCard>
        </Col>

        <Col md={6} className="mb-4">
          <FormCard
            title={aulaEmEdicao ? 'Editar Aula' : '3. Adicionar Aula'}
            headerClassName="bg-warning text-dark"
            variant="warning"
          >
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                await saveAula(
                  {
                    id_Modulo: String(formData.get('moduloDaAula') || ''),
                    titulo: String(formData.get('tituloAula') || '').trim(),
                    tipoConteudo: String(formData.get('tipoAula') || ''),
                    url_Conteudo: '',
                    duracaoMinutos: Number(formData.get('duracaoAula') || 0),
                    ordem: Number(formData.get('ordemAula') || 0),
                  },
                  editingLessonId ?? undefined,
                );
                setEditingLessonId(null);
                window.alert(aulaEmEdicao ? 'Aula atualizada com sucesso!' : 'Aula adicionada!');
              }}
            >
              <div className="mb-3">
                <label className="form-label">Vincular ao Modulo *</label>
                <select className="form-select" name="moduloDaAula" required disabled={dbModulos.length === 0} defaultValue={aulaEmEdicao?.id_Modulo ?? ''} key={`aula-modulo-${editingLessonId ?? 'novo'}`}>
                  <option value="">Selecione um modulo...</option>
                  {dbModulos.map((modulo) => {
                    const curso = dbCursos.find((item) => item.id_Curso === modulo.id_Curso);
                    return (
                      <option key={modulo.id_Modulo} value={modulo.id_Modulo}>
                        {(curso?.titulo ?? 'Sem curso') + ' -> ' + modulo.titulo}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="row">
                <div className="col-8 mb-3">
                  <label className="form-label">Titulo da Aula *</label>
                  <input className="form-control" name="tituloAula" required disabled={dbModulos.length === 0} defaultValue={aulaEmEdicao?.titulo ?? ''} key={`aula-titulo-${editingLessonId ?? 'novo'}`} />
                </div>
                <div className="col-4 mb-3">
                  <label className="form-label">Ordem *</label>
                  <input type="number" className="form-control" name="ordemAula" min={1} required disabled={dbModulos.length === 0} defaultValue={aulaEmEdicao?.ordem ?? ''} key={`aula-ordem-${editingLessonId ?? 'novo'}`} />
                </div>
              </div>
              <div className="row">
                <div className="col-6 mb-3">
                  <label className="form-label">Tipo *</label>
                  <select className="form-select" name="tipoAula" required disabled={dbModulos.length === 0} defaultValue={aulaEmEdicao?.tipoConteudo ?? 'Video'} key={`aula-tipo-${editingLessonId ?? 'novo'}`}>
                    <option value="Video">Video</option>
                    <option value="Texto">Texto</option>
                    <option value="Quiz">Quiz</option>
                  </select>
                </div>
                <div className="col-6 mb-3">
                  <label className="form-label">Duracao (Min) *</label>
                  <input type="number" className="form-control" name="duracaoAula" min={1} required disabled={dbModulos.length === 0} defaultValue={aulaEmEdicao?.duracaoMinutos ?? ''} key={`aula-duracao-${editingLessonId ?? 'novo'}`} />
                </div>
              </div>
              <div className="d-flex gap-2">
                <Button type="submit" variant="warning" className="flex-grow-1 fw-bold" disabled={dbModulos.length === 0}>
                  {aulaEmEdicao ? 'Atualizar Aula' : 'Salvar Aula'}
                </Button>
                {aulaEmEdicao && (
                  <Button type="button" variant="outline-secondary" onClick={() => setEditingLessonId(null)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </form>
          </FormCard>
        </Col>
      </Row>

      <div className="d-flex justify-content-between align-items-center mt-5 mb-3">
        <h4 className="mb-0">Estrutura de Conteudo</h4>
        <div className="w-auto">
          <Form.Select className="border-dark shadow-sm" value={filtroCategoria} onChange={(event) => setFiltroCategoria(event.target.value)}>
            <option value="TODOS">Todas as Categorias</option>
            {dbCategorias.map((cat) => (
              <option key={cat.id_Categoria} value={cat.id_Categoria}>
                {cat.nome}
              </option>
            ))}
          </Form.Select>
        </div>
      </div>

      <Table bordered hover responsive className="align-middle">
          <thead>
            <tr>
              <th>Nivel</th>
              <th>Titulo / Conteudo</th>
              <th>Detalhes / Acoes</th>
            </tr>
          </thead>
          <tbody>
            {cursosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center p-4 text-muted">
                  Nenhum curso encontrado.
                </td>
              </tr>
            ) : (
              cursosFiltrados.map((curso) => {
                const categoria = dbCategorias.find((cat) => cat.id_Categoria === curso.id_Categoria);
                const instrutor = dbUsuarios.find((user) => user.id_Usuario === curso.id_Instrutor);
                const modulos = dbModulos
                  .filter((modulo) => modulo.id_Curso === curso.id_Curso)
                  .sort((a, b) => a.ordem - b.ordem);

                return (
                  <Fragment key={curso.id_Curso}>
                    <tr key={curso.id_Curso} className="table-secondary">
                      <td><Badge bg="success">CURSO</Badge></td>
                      <td><strong>{curso.titulo}</strong></td>
                      <td>
                        <small>{`${categoria?.nome ?? 'Sem categoria'} | ${curso.nivel} | ${instrutor?.nomeCompleto ?? 'Sem instrutor'}`}</small>
                        <div className="mt-2">
                          <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingCourseId(curso.id_Curso)}>
                            Editar
                          </Button>
                        </div>
                      </td>
                    </tr>
                    {modulos.length === 0 ? (
                      <tr key={`${curso.id_Curso}-empty`}>
                        <td />
                        <td colSpan={2} className="text-muted fst-italic">
                          Nenhum modulo cadastrado.
                        </td>
                      </tr>
                    ) : (
                      modulos.flatMap((modulo) => {
                        const aulas = dbAulas
                          .filter((aula) => aula.id_Modulo === modulo.id_Modulo)
                          .sort((a, b) => a.ordem - b.ordem);

                        return [
                          <tr key={modulo.id_Modulo} className="table-light">
                            <td className="text-end"><Badge bg="primary">{`MODULO ${modulo.ordem}`}</Badge></td>
                            <td className="ps-4"><strong>{modulo.titulo}</strong></td>
                            <td>
                              <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingModuleId(modulo.id_Modulo)}>
                                Editar
                              </Button>
                            </td>
                          </tr>,
                          ...(aulas.length === 0
                            ? [
                                <tr key={`${modulo.id_Modulo}-empty`}>
                                  <td />
                                  <td className="ps-5 text-muted fst-italic" colSpan={2}>
                                    Nenhuma aula cadastrada.
                                  </td>
                                </tr>,
                              ]
                            : aulas.map((aula) => (
                                <tr key={aula.id_Aula}>
                                  <td className="text-end">
                                    <Badge bg="warning" text="dark" className="border">{`Aula ${aula.ordem}`}</Badge>
                                  </td>
                                  <td className="ps-5">{`-> ${aula.titulo}`}</td>
                                  <td>
                                    <small>{`${aula.tipoConteudo} (${aula.duracaoMinutos} min)`}</small>
                                    <div className="mt-2">
                                      <Button type="button" size="sm" variant="outline-primary" onClick={() => setEditingLessonId(aula.id_Aula)}>
                                        Editar
                                      </Button>
                                    </div>
                                  </td>
                                </tr>
                              ))),
                        ];
                      })
                    )}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </Table>
    </Container>
  );
}
