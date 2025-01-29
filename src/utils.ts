import { TipEntry, TimeFrameTotals } from './types';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const calculateTotals = (entries: TipEntry[]): TimeFrameTotals => {
  return entries.reduce(
    (acc, entry) => {
      if (entry.type === 'cash') {
        acc.cash += entry.amount;
      } else {
        acc.tippy += entry.amount;
      }
      acc.total += entry.amount;
      return acc;
    },
    { cash: 0, tippy: 0, total: 0 }
  );
};

export const getStartOfWeek = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
};

export const getStartOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

export const getStartOfYear = (date: Date): Date => {
  return new Date(date.getFullYear(), 0, 1);
};

export const isWorkDay = (date: Date): boolean => {
  const day = date.getDay();
  return day >= 2 && day <= 6; // Tuesday through Saturday
};

export const hasTipForDate = (tips: TipEntry[], date: Date): boolean => {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  return tips.some(tip => {
    const tipDate = new Date(tip.date);
    return tipDate >= startOfDay && tipDate <= endOfDay;
  });
};