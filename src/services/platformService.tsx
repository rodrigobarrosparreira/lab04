import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Assinatura,
  Aula,
  Categoria,
  Certificado,
  Curso,
  Matricula,
  Modulo,
  Pagamento,
  Plano,
  Trilha,
  type PlatformState,
  Usuario,
} from '../models/platformModels';
import { apiGet, apiPost, apiPut } from './api';

type CoursePayload = {
  titulo: string;
  descricao: string;
  id_Instrutor: string;
  id_Categoria: string;
  nivel: string;
  totalAulas: number;
  totalHoras: number;
};

type ModulePayload = {
  id_Curso: string;
  titulo: string;
  ordem: number;
};

type LessonPayload = {
  id_Modulo: string;
  titulo: string;
  tipoConteudo: string;
  url_Conteudo: string;
  duracaoMinutos: number;
  ordem: number;
};

type PlatformContextValue = PlatformState & {
  isLoading: boolean;
  errorMessage: string | null;
  refreshData: () => Promise<void>;
  ensureDefaultInstructor: () => Promise<void>;
  saveCategoria: (payload: { nome: string; descricao: string }, id?: string) => Promise<string | null>;
  saveUsuario: (payload: { nomeCompleto: string; email: string; senhaHash: string }, id?: string) => Promise<string | null>;
  saveCurso: (payload: CoursePayload, id?: string) => Promise<void>;
  saveModulo: (payload: ModulePayload, id?: string) => Promise<void>;
  saveAula: (payload: LessonPayload, id?: string) => Promise<void>;
  saveTrilha: (payload: { titulo: string; descricao: string; id_Categoria: string }, id?: string) => Promise<void>;
  savePlano: (payload: { nome: string; preco: number; duracaoMeses: number }, id?: string) => Promise<void>;
  processarCheckout: (payload: { idUsuario: string; idPlano: string; metodo: string }) => Promise<string | null>;
  saveMatricula: (payload: { idUsuario: string; idCurso: string }, id?: string) => Promise<string | null>;
  emitirCertificado: (idMatricula: string) => Promise<void>;
};

const initialState: PlatformState = {
  dbUsuarios: [],
  dbCategorias: [],
  dbCursos: [],
  dbModulos: [],
  dbAulas: [],
  dbMatriculas: [],
  dbProgressoAulas: [],
  dbAvaliacoes: [],
  dbTrilhas: [],
  dbTrilhasCursos: [],
  dbCertificados: [],
  dbPlanos: [],
  dbAssinaturas: [],
  dbPagamentos: [],
};

const resources = [
  'dbUsuarios',
  'dbCategorias',
  'dbCursos',
  'dbModulos',
  'dbAulas',
  'dbMatriculas',
  'dbProgressoAulas',
  'dbAvaliacoes',
  'dbTrilhas',
  'dbTrilhasCursos',
  'dbCertificados',
  'dbPlanos',
  'dbAssinaturas',
  'dbPagamentos',
] as const;

const PlatformContext = createContext<PlatformContextValue | null>(null);

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlatformState>(initialState);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const [
        dbUsuarios,
        dbCategorias,
        dbCursos,
        dbModulos,
        dbAulas,
        dbMatriculas,
        dbProgressoAulas,
        dbAvaliacoes,
        dbTrilhas,
        dbTrilhasCursos,
        dbCertificados,
        dbPlanos,
        dbAssinaturas,
        dbPagamentos,
      ] = await Promise.all(resources.map((resource) => apiGet<unknown[]>(resource)));

      setState({
        dbUsuarios: dbUsuarios as PlatformState['dbUsuarios'],
        dbCategorias: dbCategorias as PlatformState['dbCategorias'],
        dbCursos: dbCursos as PlatformState['dbCursos'],
        dbModulos: dbModulos as PlatformState['dbModulos'],
        dbAulas: dbAulas as PlatformState['dbAulas'],
        dbMatriculas: dbMatriculas as PlatformState['dbMatriculas'],
        dbProgressoAulas: dbProgressoAulas as PlatformState['dbProgressoAulas'],
        dbAvaliacoes: dbAvaliacoes as PlatformState['dbAvaliacoes'],
        dbTrilhas: dbTrilhas as PlatformState['dbTrilhas'],
        dbTrilhasCursos: dbTrilhasCursos as PlatformState['dbTrilhasCursos'],
        dbCertificados: dbCertificados as PlatformState['dbCertificados'],
        dbPlanos: dbPlanos as PlatformState['dbPlanos'],
        dbAssinaturas: dbAssinaturas as PlatformState['dbAssinaturas'],
        dbPagamentos: dbPagamentos as PlatformState['dbPagamentos'],
      });
    } catch (error) {
      console.error(error);
      setErrorMessage('Nao foi possivel conectar ao json-server em http://localhost:3001.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, []);

  const value = useMemo<PlatformContextValue>(
    () => ({
      ...state,
      isLoading,
      errorMessage,
      refreshData,
      async ensureDefaultInstructor() {
        const jaExiste = state.dbUsuarios.some(
          (usuario) => usuario.email.toLowerCase() === 'admin@plataforma.com',
        );

        if (jaExiste) {
          return;
        }

        await apiPost('dbUsuarios', new Usuario('Professor Admin', 'admin@plataforma.com', '123456'));
        await refreshData();
      },
      async saveCategoria(payload, id) {
        const nomeNormalizado = payload.nome.trim().toLowerCase();
        const duplicada = state.dbCategorias.find(
          (categoria) =>
            categoria.nome.trim().toLowerCase() === nomeNormalizado && categoria.id_Categoria !== id,
        );

        if (duplicada) {
          return 'Erro: ja existe uma categoria com este nome!';
        }

        if (id) {
          const categoriaAtual = state.dbCategorias.find((categoria) => categoria.id_Categoria === id);
          if (!categoriaAtual) {
            return 'Categoria nao encontrada.';
          }

          await apiPut('dbCategorias', id, {
            ...categoriaAtual,
            nome: payload.nome,
            descricao: payload.descricao,
          });
        } else {
          await apiPost('dbCategorias', new Categoria(payload.nome, payload.descricao));
        }

        await refreshData();
        return null;
      },
      async saveUsuario(payload, id) {
        const emailNormalizado = payload.email.trim().toLowerCase();
        const duplicado = state.dbUsuarios.find(
          (usuario) => usuario.email.trim().toLowerCase() === emailNormalizado && usuario.id_Usuario !== id,
        );

        if (duplicado) {
          return 'Erro: e-mail ja cadastrado!';
        }

        if (id) {
          const usuarioAtual = state.dbUsuarios.find((usuario) => usuario.id_Usuario === id);
          if (!usuarioAtual) {
            return 'Usuario nao encontrado.';
          }

          await apiPut('dbUsuarios', id, {
            ...usuarioAtual,
            nomeCompleto: payload.nomeCompleto,
            email: payload.email,
            senhaHash: payload.senhaHash.trim() === '' ? usuarioAtual.senhaHash : payload.senhaHash,
          });
        } else {
          await apiPost('dbUsuarios', new Usuario(payload.nomeCompleto, payload.email, payload.senhaHash));
        }

        await refreshData();
        return null;
      },
      async saveCurso(payload, id) {
        if (id) {
          const cursoAtual = state.dbCursos.find((curso) => curso.id_Curso === id);
          if (!cursoAtual) {
            return;
          }

          await apiPut('dbCursos', id, { ...cursoAtual, ...payload });
        } else {
          await apiPost(
            'dbCursos',
            new Curso(
              payload.titulo,
              payload.descricao,
              payload.id_Instrutor,
              payload.id_Categoria,
              payload.nivel,
              payload.totalAulas,
              payload.totalHoras,
            ),
          );
        }

        await refreshData();
      },
      async saveModulo(payload, id) {
        if (id) {
          const moduloAtual = state.dbModulos.find((modulo) => modulo.id_Modulo === id);
          if (!moduloAtual) {
            return;
          }

          await apiPut('dbModulos', id, { ...moduloAtual, ...payload });
        } else {
          await apiPost('dbModulos', new Modulo(payload.id_Curso, payload.titulo, payload.ordem));
        }

        await refreshData();
      },
      async saveAula(payload, id) {
        if (id) {
          const aulaAtual = state.dbAulas.find((aula) => aula.id_Aula === id);
          if (!aulaAtual) {
            return;
          }

          await apiPut('dbAulas', id, { ...aulaAtual, ...payload });
        } else {
          await apiPost(
            'dbAulas',
            new Aula(
              payload.id_Modulo,
              payload.titulo,
              payload.tipoConteudo,
              payload.url_Conteudo,
              payload.duracaoMinutos,
              payload.ordem,
            ),
          );
        }

        await refreshData();
      },
      async saveTrilha(payload, id) {
        if (id) {
          const trilhaAtual = state.dbTrilhas.find((trilha) => trilha.id_Trilha === id);
          if (!trilhaAtual) {
            return;
          }

          await apiPut('dbTrilhas', id, { ...trilhaAtual, ...payload });
        } else {
          await apiPost('dbTrilhas', new Trilha(payload.titulo, payload.descricao, payload.id_Categoria));
        }

        await refreshData();
      },
      async savePlano(payload, id) {
        if (id) {
          const planoAtual = state.dbPlanos.find((plano) => plano.id_Plano === id);
          if (!planoAtual) {
            return;
          }

          await apiPut('dbPlanos', id, { ...planoAtual, ...payload });
        } else {
          await apiPost('dbPlanos', new Plano(payload.nome, '', payload.preco, payload.duracaoMeses));
        }

        await refreshData();
      },
      async processarCheckout(payload) {
        const plano = state.dbPlanos.find((item) => item.id_Plano === payload.idPlano);
        if (!plano) {
          return null;
        }

        const novaAssinatura = new Assinatura(payload.idUsuario, payload.idPlano, plano.duracaoMeses);
        await apiPost('dbAssinaturas', novaAssinatura);

        const novoPagamento = new Pagamento(novaAssinatura.id_Assinatura, plano.preco, payload.metodo);
        await apiPost('dbPagamentos', novoPagamento);

        await refreshData();
        return novoPagamento.id_Transacao_Gateway;
      },
      async saveMatricula(payload, id) {
        const dataHoje = new Date();
        const temPlanoAtivo = state.dbAssinaturas.some(
          (assinatura) =>
            assinatura.id_Usuario === payload.idUsuario && new Date(assinatura.dataFim) >= dataHoje,
        );

        if (!temPlanoAtivo) {
          return 'Acao bloqueada: este aluno nao possui um plano ativo. Faca a assinatura no Checkout primeiro.';
        }

        const duplicada = state.dbMatriculas.find(
          (matricula) =>
            matricula.id_Usuario === payload.idUsuario &&
            matricula.id_Curso === payload.idCurso &&
            matricula.id_Matricula !== id,
        );

        if (duplicada) {
          return 'Atencao: aluno ja esta matriculado neste curso!';
        }

        if (id) {
          const matriculaAtual = state.dbMatriculas.find((matricula) => matricula.id_Matricula === id);
          if (!matriculaAtual) {
            return 'Matricula nao encontrada.';
          }

          await apiPut('dbMatriculas', id, {
            ...matriculaAtual,
            id_Usuario: payload.idUsuario,
            id_Curso: payload.idCurso,
          });
        } else {
          await apiPost('dbMatriculas', new Matricula(payload.idUsuario, payload.idCurso));
        }

        await refreshData();
        return null;
      },
      async emitirCertificado(idMatricula) {
        const matricula = state.dbMatriculas.find((item) => item.id_Matricula === idMatricula);
        if (!matricula) {
          return;
        }

        await apiPut('dbMatriculas', idMatricula, {
          ...matricula,
          dataConclusao: new Date().toISOString(),
        });
        await apiPost('dbCertificados', new Certificado(matricula.id_Usuario, matricula.id_Curso));
        await refreshData();
      },
    }),
    [errorMessage, isLoading, refreshData, state],
  );

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform deve ser usado dentro de PlatformProvider.');
  }

  return context;
}
