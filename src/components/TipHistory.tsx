import React, { useState } from 'react';
import { TipEntry } from '../types';
import { formatCurrency } from '../utils';
import { Banknote, CreditCard, Pencil, Trash2, X, Check } from 'lucide-react';

interface TipHistoryProps {
  entries: TipEntry[];
  onEdit: (id: string, updatedEntry: Omit<TipEntry, 'id'>) => void;
  onDelete: (id: string) => void;
}

export function TipHistory({ entries, onEdit, onDelete }: TipHistoryProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Omit<TipEntry, 'id'>>({
    date: '',
    amount: 0,
    type: 'cash',
    notes: '',
  });

  const handleEditClick = (entry: TipEntry) => {
    setEditingId(entry.id);
    setEditForm({
      date: entry.date,
      amount: entry.amount,
      type: entry.type,
      notes: entry.notes || '',
    });
  };

  const handleSaveEdit = (id: string) => {
    onEdit(id, editForm);
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="ios-card overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h3 className="text-lg font-medium text-gray-900">Recent Tips</h3>
      </div>
      <div className="divide-y divide-gray-100">
        {entries.length === 0 ? (
          <p className="p-6 text-center text-gray-500">No tips recorded yet</p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="p-6 hover:bg-gray-50/50 transition-colors">
              {editingId === entry.id ? (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <input
                        type="number"
                        value={editForm.amount}
                        onChange={(e) => setEditForm({ ...editForm, amount: parseFloat(e.target.value) })}
                        className="ios-input"
                        step="0.01"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex rounded-2xl bg-gray-100 p-1">
                        <button
                          type="button"
                          onClick={() => setEditForm({ ...editForm, type: 'cash' })}
                          className={`flex-1 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                            editForm.type === 'cash'
                              ? 'bg-white text-pink-500 shadow-sm'
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          Cash
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditForm({ ...editForm, type: 'tippy' })}
                          className={`flex-1 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                            editForm.type === 'tippy'
                              ? 'bg-white text-pink-500 shadow-sm'
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          Tippy
                        </button>
                      </div>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={editForm.notes}
                    onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                    className="ios-input w-full"
                    placeholder="Add notes..."
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={handleCancelEdit}
                      className="p-2 rounded-xl hover:bg-gray-100 text-gray-500"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleSaveEdit(entry.id)}
                      className="p-2 rounded-xl hover:bg-green-100 text-green-600"
                    >
                      <Check className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {entry.type === 'cash' ? (
                      <div className="w-10 h-10 rounded-2xl bg-pink-100 flex items-center justify-center">
                        <Banknote className="w-5 h-5 text-pink-500" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-purple-500" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-gray-900">
                        {formatCurrency(entry.amount)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                      {entry.notes && (
                        <p className="text-sm text-gray-600 mt-1">{entry.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(entry)}
                      className="p-2 rounded-xl hover:bg-purple-100 text-purple-500"
                    >
                      <Pencil className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => onDelete(entry.id)}
                      className="p-2 rounded-xl hover:bg-pink-100 text-pink-500"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}