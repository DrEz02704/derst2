const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

/** 2026-12-15 -> "15 DEZ 2026" */
export function dataCurta(d: Date): string {
  return `${d.getUTCDate()} ${MESES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** 2026-12-15 -> "15/12/2026" */
export function dataNumerica(d: Date): string {
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
}

/** 7 -> "007" */
export function numeroFmt(n: number): string {
  return String(n).padStart(3, '0');
}

export const CATEGORIAS: Record<string, string> = {
  traducao: 'Tradução',
  documento: 'Documento',
  nota: 'Nota',
};
