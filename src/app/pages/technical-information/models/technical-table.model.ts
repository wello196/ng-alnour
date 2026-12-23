
export interface TechnicalTableCell {
  text: string;
  colspan?: number;
  rowspan?: number;
  class?: string;
}

export interface TechnicalTable {
  title: string;
  headerRows: TechnicalTableCell[][];
  rows: TechnicalTableCell[][];
  notes?: string[];
}
