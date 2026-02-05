'use client';

import { useState, useEffect, useCallback } from 'react';
import SchemaInput from '@/components/SchemaInput';
import QueryInput from '@/components/QueryInput';
import SqlOutput from '@/components/SqlOutput';
import DialectPicker from '@/components/DialectPicker';
import { SQLDialect, Schema, QueryResult } from '@/lib/types';
import {
  generateId,
  getSchemas,
  saveSchema,
  getApiKey,
  addToHistory,
  getDailyCount,
  incrementDailyCount,
  FREE_DAILY_LIMIT,
} from '@/lib/utils';

export default function QueryPage() {
  const [schema, setSchema] = useState('');
  const [schemaName, setSchemaName] = useState('');
  const [question, setQuestion] = useState('');
  const [dialect, setDialect] = useState<SQLDialect>('postgresql');
  const [resultSql, setResultSql] = useState('');
  const [resultExplanation, setResultExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [savedSchemas, setSavedSchemas] = useState<Schema[]>([]);
  const [selectedSchemaId, setSelectedSchemaId] = useState<string | null>(null);
  const [dailyCount, setDailyCount] = useState(0);

  useEffect(() => {
    setSavedSchemas(getSchemas());
    setDailyCount(getDailyCount());
  }, []);

  const handleSelectSchema = (id: string) => {
    const s = savedSchemas.find((s) => s.id === id);
    if (s) {
      setSchema(s.sql);
      setSchemaName(s.name);
      setDialect(s.dialect);
      setSelectedSchemaId(s.id);
    }
  };

  const handleSaveSchema = () => {
    if (!schema.trim()) return;
    const now = new Date().toISOString();
    const s: Schema = {
      id: selectedSchemaId || generateId(),
      name: schemaName || 'Untitled Schema',
      sql: schema,
      dialect,
      createdAt: selectedSchemaId
        ? savedSchemas.find((s) => s.id === selectedSchemaId)?.createdAt || now
        : now,
      updatedAt: now,
    };
    saveSchema(s);
    setSavedSchemas(getSchemas());
    setSelectedSchemaId(s.id);
  };

  const handleGenerate = useCallback(async () => {
    if (!schema.trim() || !question.trim()) {
      setError('Please provide both a schema and a question.');
      return;
    }

    if (dailyCount >= FREE_DAILY_LIMIT) {
      setError(`Daily free limit reached (${FREE_DAILY_LIMIT} queries). Upgrade to unlimited for $9/mo.`);
      return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      setError('Please set your OpenAI API key in Settings (gear icon in header).');
      return;
    }

    setError('');
    setLoading(true);
    setResultSql('');
    setResultExplanation('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, schema, dialect, apiKey }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
        return;
      }

      setResultSql(data.sql);
      setResultExplanation(data.explanation);
      incrementDailyCount();
      setDailyCount(getDailyCount());

      // Save to history
      const historyItem: QueryResult = {
        id: generateId(),
        question,
        sql: data.sql,
        explanation: data.explanation,
        dialect,
        schemaId: selectedSchemaId,
        schemaName: schemaName || null,
        createdAt: new Date().toISOString(),
      };
      addToHistory(historyItem);
    } catch (err) {
      setError('Network error. Please check your connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [schema, question, dialect, selectedSchemaId, schemaName, dailyCount]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Generate SQL Query</h1>
        <p className="text-dark-200 text-sm">
          Paste your schema, ask a question, get production-ready SQL.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left: Inputs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Saved schemas dropdown */}
          {savedSchemas.length > 0 && (
            <div>
              <label className="text-sm font-medium text-dark-100 mb-2 block">
                Load Saved Schema
              </label>
              <select
                value={selectedSchemaId || ''}
                onChange={(e) => e.target.value && handleSelectSchema(e.target.value)}
                className="w-full px-3 py-2 bg-dark-800 border border-dark-400 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="">Select a saved schema...</option>
                {savedSchemas.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <SchemaInput
            value={schema}
            onChange={setSchema}
            schemaName={schemaName}
            onSchemaNameChange={setSchemaName}
          />

          <div className="flex items-center justify-between">
            <button
              onClick={handleSaveSchema}
              disabled={!schema.trim()}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-dark-600 text-dark-100 hover:bg-dark-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              💾 Save Schema
            </button>
            <span className="text-xs text-dark-300">
              {dailyCount}/{FREE_DAILY_LIMIT} queries used today
            </span>
          </div>

          <div>
            <label className="text-sm font-medium text-dark-100 mb-2 block">
              SQL Dialect
            </label>
            <DialectPicker value={dialect} onChange={setDialect} />
          </div>
        </div>

        {/* Right: Query + Output */}
        <div className="lg:col-span-3 space-y-6">
          <QueryInput
            value={question}
            onChange={setQuestion}
            onSubmit={handleGenerate}
            loading={loading}
            disabled={!schema.trim()}
          />

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg animate-fade-in">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <div className="animate-fade-in">
            <SqlOutput sql={resultSql} explanation={resultExplanation} />
          </div>
        </div>
      </div>
    </div>
  );
}
