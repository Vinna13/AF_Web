export interface Movimentacao {
  _id?: string;
  descricao: string;
  tipo: 'receita' | 'despesa';
  categoria: string;
  valor: number;
  data: string;
}

// categoria -> cor usada na lista e no gráfico de pizza
export const CATEGORIAS: Record<string, string> = {
  'Salário': '#2e7d32',
  'Alimentação': '#ef6c00',
  'Transporte': '#1565c0',
  'Lazer': '#8e24aa',
  'Saúde': '#c62828',
  'Moradia': '#6d4c41',
  'Outros': '#546e7a',
};
