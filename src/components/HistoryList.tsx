'use client';

import { QueryResult, DIALECT_LABELS } from '@/lib/types';
import { formatDate, copyToClipboard } from '@/lib/utils';
import { useState } from 'react';

interface Props {
  items: QueryResult[];
  onDelete: (id: string) => void;
  onReplay?: (item: QueryResult) => void;
}

export default function HistoryList({ items, onDelete, onReplay }: Props) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <svg className="w-16 h-16 mx-auto text-dark-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <p className="text-dark-200 text-lg">No queries yet</p>
        <p className="text-dark-300 text-sm mt-1">Your generated queries will appear here</p>
      </div>
    );
  }

  const handleCopy = async (id: string, sql: string) => {
    await copyToClipboard(sql);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-dark-700 border border-dark-400 rounded-xl p-4 hover:border-dark-300 transition-colors"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm truncate">{item.question}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 rounded-full bg-dark-500 text-dark-100">
                  {DIALECT_LABELS[item.dialect]}
                </span>
                {item.schemaName && (
                  <span className="text-xs text-dark-300">{item.schemaName}</span>
                )}
                <span className="text-xs text-dark-300">{formatDate(item.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => handleCopy(item.id, item.sql)}
                className="p-1.5 rounded-lg text-dark-300 hover:text-white hover:bg-dark-500 transition-colors"
                title="Copy SQL"
              >
                {copiedId === item.id ? (
                  <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                  </svg>
                )}
              </button>
              {onReplay && (
                <button
                  onClick={() => onReplay(item)}
                  className="p-1.5 rounded-lg text-dark-300 hover:text-brand-400 hover:bg-dark-500 transition-colors"
                  title="Re-run query"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
                  </svg>
                </button>
              )}
              <button
                onClick={() => onDelete(item.id)}
                className="p-1.5 rounded-lg text-dark-300 hover:text-red-400 hover:bg-dark-500 transition-colors"
                title="Delete"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
              </button>
            </div>
          </div>
          <pre className="bg-dark-800 rounded-lg p-3 overflow-x-auto">
            <code className="text-sm font-mono text-green-400">{item.sql}</code>
          </pre>
          {item.explanation && (
            <p className="mt-2 text-xs text-dark-300">{item.explanation}</p>
          )}
        </div>
      ))}
    </div>
  );
}
