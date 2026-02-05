'use client';

import { useState, useEffect } from 'react';
import { QueryResult } from '@/lib/types';
import { getHistory, deleteHistoryItem, clearHistory } from '@/lib/utils';
import HistoryList from '@/components/HistoryList';
import Link from 'next/link';

export default function HistoryPage() {
  const [history, setHistory] = useState<QueryResult[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleDelete = (id: string) => {
    deleteHistoryItem(id);
    setHistory(getHistory());
  };

  const handleClearAll = () => {
    if (!confirm('Clear all query history? This cannot be undone.')) return;
    clearHistory();
    setHistory([]);
  };

  const filtered = search
    ? history.filter(
        (h) =>
          h.question.toLowerCase().includes(search.toLowerCase()) ||
          h.sql.toLowerCase().includes(search.toLowerCase())
      )
    : history;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Query History</h1>
          <p className="text-dark-200 text-sm">
            {history.length} {history.length === 1 ? 'query' : 'queries'} saved
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/query"
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium text-sm transition-all"
          >
            New Query
          </Link>
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 font-medium text-sm transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {history.length > 0 && (
        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search queries..."
            className="w-full px-4 py-2.5 bg-dark-800 border border-dark-400 rounded-lg text-white placeholder-dark-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      )}

      <HistoryList items={filtered} onDelete={handleDelete} />
    </div>
  );
}
