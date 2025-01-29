import React from 'react';
import { TimeFrameTotals } from '../types';
import { formatCurrency } from '../utils';

interface TipSummaryProps {
  title: string;
  totals: TimeFrameTotals;
}

export function TipSummary({ title, totals }: TipSummaryProps) {
  return (
    <div className="ios-card p-4">
      <h3 className="text-sm font-medium text-gray-500 mb-3">{title}</h3>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">Cash</span>
          <span className="text-sm font-medium">{formatCurrency(totals.cash)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">Tippy</span>
          <span className="text-sm font-medium">{formatCurrency(totals.tippy)}</span>
        </div>
        <div className="pt-2 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-600">Total</span>
            <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
              {formatCurrency(totals.total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}