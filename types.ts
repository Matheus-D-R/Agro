export enum ServiceType {
  PULVERIZACAO = "Pulverização Agrícola",
  MAPEAMENTO = "Mapeamento Aéreo",
  MONITORAMENTO = "Monitoramento de Pragas",
  ANALISE = "Análise de Solo/Plantio",
  OUTROS = "Outros Serviços"
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}