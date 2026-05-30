export function dataPtBr(dataIso: string) {
  return new Date(dataIso).toLocaleDateString('pt-BR');
}

export function moeda(valor: number) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
