export interface TipEntry {
  id: string;
  date: string;
  amount: number;
  type: 'cash' | 'tippy';
  notes?: string;
}

export interface TimeFrameTotals {
  cash: number;
  tippy: number;
  total: number;
}