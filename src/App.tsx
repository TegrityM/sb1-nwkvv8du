import React, { useState, useEffect } from 'react';
import { TipForm } from './components/TipForm';
import { TipSummary } from './components/TipSummary';
import { TipHistory } from './components/TipHistory';
import { TipEntry } from './types';
import {
  calculateTotals,
  getStartOfWeek,
  getStartOfMonth,
  getStartOfYear,
  isWorkDay,
  hasTipForDate,
} from './utils';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [tips, setTips] = useState<TipEntry[]>(() => {
    const saved = localStorage.getItem('tips');
    return saved ? JSON.parse(saved) : [];
  });

  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  useEffect(() => {
    localStorage.setItem('tips', JSON.stringify(tips));
  }, [tips]);

  useEffect(() => {
    const requestNotificationPermission = async () => {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        setNotificationsEnabled(permission === 'granted');
      }
    };

    requestNotificationPermission();
  }, []);

  useEffect(() => {
    if (!notificationsEnabled) return;

    const checkTipReminder = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinutes = now.getMinutes();

      if (currentHour === 21 && currentMinutes === 30) {
        if (isWorkDay(now) && !hasTipForDate(tips, now)) {
          new Notification('Tip Tally Reminder 💰', {
            body: "Don't forget to log your tips for today!",
            icon: '/favicon.svg',
          });
        }
      }
    };

    const interval = setInterval(checkTipReminder, 60000);
    return () => clearInterval(interval);
  }, [notificationsEnabled, tips]);

  const handleAddTip = (newTip: Omit<TipEntry, 'id'>) => {
    const tipEntry: TipEntry = {
      ...newTip,
      id: crypto.randomUUID(),
    };
    setTips((prev) => [tipEntry, ...prev]);
  };

  const handleEditTip = (id: string, updatedEntry: Omit<TipEntry, 'id'>) => {
    setTips((prev) =>
      prev.map((tip) =>
        tip.id === id
          ? {
              ...updatedEntry,
              id,
            }
          : tip
      )
    );
  };

  const handleDeleteTip = (id: string) => {
    if (window.confirm('Are you sure you want to delete this tip?')) {
      setTips((prev) => prev.filter((tip) => tip.id !== id));
    }
  };

  const now = new Date();
  const startOfDay = new Date(now.setHours(0, 0, 0, 0));
  const startOfWeek = getStartOfWeek(now);
  const startOfMonth = getStartOfMonth(now);
  const startOfYear = getStartOfYear(now);

  const dailyTips = tips.filter((tip) => new Date(tip.date) >= startOfDay);
  const weeklyTips = tips.filter((tip) => new Date(tip.date) >= startOfWeek);
  const monthlyTips = tips.filter((tip) => new Date(tip.date) >= startOfMonth);
  const yearlyTips = tips.filter((tip) => new Date(tip.date) >= startOfYear);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Sparkles className="sparkle-decoration w-24 h-24 top-20 left-10 rotate-12 opacity-20" />
      <Sparkles className="sparkle-decoration w-32 h-32 bottom-40 right-10 -rotate-12 opacity-15" />
      <Sparkles className="sparkle-decoration w-20 h-20 top-60 right-20 rotate-45 opacity-25" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 relative">
        <div className="flex items-center gap-3 mb-8">
          <div className="relative">
            <Sparkles className="w-8 h-8 text-pink-500" />
            <Sparkles className="absolute top-0 left-0 w-8 h-8 text-purple-500 animate-pulse opacity-50" />
          </div>
          <h1 className="font-display text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text animate-gradient bg-[length:200%_auto]">
            Tip Tally
          </h1>
        </div>

        <div className="space-y-8">
          <TipForm onSubmit={handleAddTip} />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <TipSummary title="Today" totals={calculateTotals(dailyTips)} />
            <TipSummary title="This Week" totals={calculateTotals(weeklyTips)} />
            <TipSummary title="This Month" totals={calculateTotals(monthlyTips)} />
            <TipSummary title="This Year" totals={calculateTotals(yearlyTips)} />
          </div>

          <TipHistory
            entries={tips}
            onEdit={handleEditTip}
            onDelete={handleDeleteTip}
          />
        </div>
      </div>
    </div>
  );
}