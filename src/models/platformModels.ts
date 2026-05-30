export class Usuario {
  id_Usuario: string;
  nomeCompleto: string;
  email: string;
  senhaHash: string;
  dataCadastro: string;

  constructor(nomeCompleto: string, email: string, senhaHash: string) {
    this.id_Usuario = crypto.randomUUID();
    this.nomeCompleto = nomeCompleto;
    this.email = email;
    this.senhaHash = senhaHash;
    this.dataCadastro = new Date().toISOString();
  }
}

export class Categoria {
  id_Categoria: string;
  nome: string;
  descricao: string;

  constructor(nome: string, descricao: string) {
    this.id_Categoria = crypto.randomUUID();
    this.nome = nome;
    this.descricao = descricao;
  }
}

export class Curso {
  id_Curso: string;
  titulo: string;
  descricao: string;
  id_Instrutor: string;
  id_Categoria: string;
  nivel: string;
  dataPublicacao: string;
  totalAulas: number;
  totalHoras: number;

  constructor(
    titulo: string,
    descricao: string,
    id_Instrutor: string,
    id_Categoria: string,
    nivel: string,
    totalAulas: number,
    totalHoras: number,
  ) {
    this.id_Curso = crypto.randomUUID();
    this.titulo = titulo;
    this.descricao = descricao;
    this.id_Instrutor = id_Instrutor;
    this.id_Categoria = id_Categoria;
    this.nivel = nivel;
    this.dataPublicacao = new Date().toISOString();
    this.totalAulas = Number.parseInt(String(totalAulas), 10);
    this.totalHoras = Number.parseInt(String(totalHoras), 10);
  }
}

export class Modulo {
  id_Modulo: string;
  id_Curso: string;
  titulo: string;
  ordem: number;

  constructor(id_Curso: string, titulo: string, ordem: number) {
    this.id_Modulo = crypto.randomUUID();
    this.id_Curso = id_Curso;
    this.titulo = titulo;
    this.ordem = Number.parseInt(String(ordem), 10);
  }
}

export class Aula {
  id_Aula: string;
  id_Modulo: string;
  titulo: string;
  tipoConteudo: string;
  url_Conteudo: string;
  duracaoMinutos: number;
  ordem: number;

  constructor(
    id_Modulo: string,
    titulo: string,
    tipoConteudo: string,
    url_Conteudo: string,
    duracaoMinutos: number,
    ordem: number,
  ) {
    this.id_Aula = crypto.randomUUID();
    this.id_Modulo = id_Modulo;
    this.titulo = titulo;
    this.tipoConteudo = tipoConteudo;
    this.url_Conteudo = url_Conteudo;
    this.duracaoMinutos = Number.parseInt(String(duracaoMinutos), 10);
    this.ordem = Number.parseInt(String(ordem), 10);
  }
}

export class Matricula {
  id_Matricula: string;
  id_Usuario: string;
  id_Curso: string;
  dataMatricula: string;
  dataConclusao: string | null;

  constructor(id_Usuario: string, id_Curso: string) {
    this.id_Matricula = crypto.randomUUID();
    this.id_Usuario = id_Usuario;
    this.id_Curso = id_Curso;
    this.dataMatricula = new Date().toISOString();
    this.dataConclusao = null;
  }
}

export class ProgressoAula {
  id_Progresso: string;
  id_Usuario: string;
  id_Aula: string;
  dataConclusao: string;
  status: string;

  constructor(id_Usuario: string, id_Aula: string, status: string) {
    this.id_Progresso = crypto.randomUUID();
    this.id_Usuario = id_Usuario;
    this.id_Aula = id_Aula;
    this.dataConclusao = new Date().toISOString();
    this.status = status;
  }
}

export class Avaliacao {
  id_Avaliacao: string;
  id_Usuario: string;
  id_Curso: string;
  nota: number;
  comentario: string | null;
  dataAvaliacao: string;

  constructor(id_Usuario: string, id_Curso: string, nota: number, comentario?: string) {
    this.id_Avaliacao = crypto.randomUUID();
    this.id_Usuario = id_Usuario;
    this.id_Curso = id_Curso;
    this.nota = Number.parseInt(String(nota), 10);
    this.comentario = comentario || null;
    this.dataAvaliacao = new Date().toISOString();
  }
}

export class Trilha {
  id_Trilha: string;
  titulo: string;
  descricao: string;
  id_Categoria: string;

  constructor(titulo: string, descricao: string, id_Categoria: string) {
    this.id_Trilha = crypto.randomUUID();
    this.titulo = titulo;
    this.descricao = descricao;
    this.id_Categoria = id_Categoria;
  }
}

export class TrilhaCurso {
  id_Trilha: string;
  id_Curso: string;
  ordem: number;

  constructor(id_Trilha: string, id_Curso: string, ordem: number) {
    this.id_Trilha = id_Trilha;
    this.id_Curso = id_Curso;
    this.ordem = Number.parseInt(String(ordem), 10);
  }
}

export class Certificado {
  id_Certificado: string;
  id_Usuario: string;
  id_Curso: string;
  id_Trilha: string | null;
  codigoVerificacao: string;
  dataEmissao: string;

  constructor(id_Usuario: string, id_Curso: string) {
    this.id_Certificado = crypto.randomUUID();
    this.id_Usuario = id_Usuario;
    this.id_Curso = id_Curso;
    this.id_Trilha = null;
    this.codigoVerificacao = Math.random().toString(36).substring(2, 10).toUpperCase();
    this.dataEmissao = new Date().toISOString();
  }
}

export class Plano {
  id_Plano: string;
  nome: string;
  descricao: string;
  preco: number;
  duracaoMeses: number;

  constructor(nome: string, descricao: string, preco: number, duracaoMeses: number) {
    this.id_Plano = crypto.randomUUID();
    this.nome = nome;
    this.descricao = descricao;
    this.preco = Number.parseFloat(String(preco));
    this.duracaoMeses = Number.parseInt(String(duracaoMeses), 10);
  }
}

export class Assinatura {
  id_Assinatura: string;
  id_Usuario: string;
  id_Plano: string;
  dataInicio: string;
  dataFim: string;

  constructor(id_Usuario: string, id_Plano: string, duracaoMeses: number) {
    this.id_Assinatura = crypto.randomUUID();
    this.id_Usuario = id_Usuario;
    this.id_Plano = id_Plano;

    const dataAtual = new Date();
    this.dataInicio = dataAtual.toISOString();

    const dataFinal = new Date(dataAtual);
    dataFinal.setMonth(dataFinal.getMonth() + duracaoMeses);
    this.dataFim = dataFinal.toISOString();
  }
}

export class Pagamento {
  id_Pagamento: string;
  id_Assinatura: string;
  valorPago: number;
  dataPagamento: string;
  metodoPagamento: string;
  id_Transacao_Gateway: string;

  constructor(id_Assinatura: string, valorPago: number, metodoPagamento: string) {
    this.id_Pagamento = crypto.randomUUID();
    this.id_Assinatura = id_Assinatura;
    this.valorPago = Number.parseFloat(String(valorPago));
    this.dataPagamento = new Date().toISOString();
    this.metodoPagamento = metodoPagamento;
    this.id_Transacao_Gateway = `TX-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
  }
}

export type PlatformState = {
  dbUsuarios: Usuario[];
  dbCategorias: Categoria[];
  dbCursos: Curso[];
  dbModulos: Modulo[];
  dbAulas: Aula[];
  dbMatriculas: Matricula[];
  dbProgressoAulas: ProgressoAula[];
  dbAvaliacoes: Avaliacao[];
  dbTrilhas: Trilha[];
  dbTrilhasCursos: TrilhaCurso[];
  dbCertificados: Certificado[];
  dbPlanos: Plano[];
  dbAssinaturas: Assinatura[];
  dbPagamentos: Pagamento[];
};
