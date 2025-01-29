import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { TipEntry } from '../types';

interface TipFormProps {
  onSubmit: (entry: Omit<TipEntry, 'id'>) => void;
}

export function TipForm({ onSubmit }: TipFormProps) {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'cash' | 'tippy'>('cash');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    onSubmit({
      date: new Date().toISOString(),
      amount: parseFloat(amount),
      type,
      notes: notes.trim(),
    });

    setAmount('');
    setType('cash');
    setNotes('');
  };

  return (
    <form onSubmit={handleSubmit} className="ios-card p-6 space-y-6">
      <div className="flex gap-4 flex-col md:flex-row">
        <div className="flex-1 md:order-1 order-2">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-gray-500">$</span>
            </div>
            <input
              type="number"
              step="0.01"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="ios-input pl-8"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        <div className="flex-1 md:order-2 order-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
          <div className="flex rounded-2xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setType('cash')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                type === 'cash'
                  ? 'bg-white text-pink-500 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Cash
            </button>
            <button
              type="button"
              onClick={() => setType('tippy')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                type === 'tippy'
                  ? 'bg-white text-pink-500 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Tippy
            </button>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
          Notes (optional)
        </label>
        <input
          type="text"
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="ios-input"
          placeholder="Add any notes here..."
        />
      </div>

      <button
        type="submit"
        className="ios-button w-full flex justify-center items-center gap-2 px-4 py-3"
      >
        <PlusCircle className="w-5 h-5" />
        Add Tip
      </button>
    </form>
  );
}