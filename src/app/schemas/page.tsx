'use client';

import { useState, useEffect } from 'react';
import { Schema, DIALECT_LABELS, SQLDialect, DIALECT_OPTIONS } from '@/lib/types';
import { getSchemas, saveSchema, deleteSchema, generateId, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function SchemasPage() {
  const [schemas, setSchemas] = useState<Schema[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSql, setNewSql] = useState('');
  const [newDialect, setNewDialect] = useState<SQLDialect>('postgresql');

  useEffect(() => {
    setSchemas(getSchemas());
  }, []);

  const handleCreate = () => {
    if (!newSql.trim()) return;
    const now = new Date().toISOString();
    const schema: Schema = {
      id: generateId(),
      name: newName || 'Untitled Schema',
      sql: newSql,
      dialect: newDialect,
      createdAt: now,
      updatedAt: now,
    };
    saveSchema(schema);
    setSchemas(getSchemas());
    setShowNew(false);
    setNewName('');
    setNewSql('');
  };

  const handleDelete = (id: string) => {
    if (!confirm('Delete this schema?')) return;
    deleteSchema(id);
    setSchemas(getSchemas());
  };

  const handleUpdate = (schema: Schema) => {
    saveSchema({ ...schema, updatedAt: new Date().toISOString() });
    setSchemas(getSchemas());
    setEditing(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Schema Library</h1>
          <p className="text-dark-200 text-sm">
            Save and manage your database schemas for quick access.
          </p>
        </div>
        <button
          onClick={() => setShowNew(!showNew)}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium text-sm transition-all"
        >
          + New Schema
        </button>
      </div>

      {/* New schema form */}
      {showNew && (
        <div className="bg-dark-700 border border-dark-400 rounded-xl p-6 mb-6 animate-fade-in">
          <h3 className="text-white font-semibold mb-4">New Schema</h3>
          <div className="space-y-4">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Schema name (e.g. E-commerce DB)"
              className="w-full px-3 py-2 bg-dark-800 border border-dark-400 rounded-lg text-white placeholder-dark-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <select
              value={newDialect}
              onChange={(e) => setNewDialect(e.target.value as SQLDialect)}
              className="w-full px-3 py-2 bg-dark-800 border border-dark-400 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {DIALECT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <textarea
              value={newSql}
              onChange={(e) => setNewSql(e.target.value)}
              placeholder="Paste CREATE TABLE statements here..."
              rows={8}
              className="w-full px-4 py-3 bg-dark-800 border border-dark-400 rounded-lg text-green-400 placeholder-dark-300 font-mono text-sm resize-y focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <div className="flex items-center gap-3">
              <button
                onClick={handleCreate}
                disabled={!newSql.trim()}
                className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 disabled:bg-dark-500 text-white text-sm font-medium transition-colors"
              >
                Save Schema
              </button>
              <button
                onClick={() => { setShowNew(false); setNewName(''); setNewSql(''); }}
                className="px-4 py-2 rounded-lg bg-dark-600 hover:bg-dark-500 text-dark-100 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schema list */}
      {schemas.length === 0 ? (
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto text-dark-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
          </svg>
          <p className="text-dark-200 text-lg mb-2">No schemas saved yet</p>
          <p className="text-dark-300 text-sm mb-6">Create your first schema or go to the query page to start.</p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setShowNew(true)}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium text-sm transition-all"
            >
              + New Schema
            </button>
            <Link
              href="/query"
              className="px-4 py-2.5 rounded-xl bg-dark-600 hover:bg-dark-500 text-white font-medium text-sm transition-all"
            >
              Go to Query
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {schemas.map((s) => (
            <div key={s.id} className="bg-dark-700 border border-dark-400 rounded-xl p-5 hover:border-dark-300 transition-colors">
              {editing === s.id ? (
                <EditSchema
                  schema={s}
                  onSave={handleUpdate}
                  onCancel={() => setEditing(null)}
                />
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-white font-semibold">{s.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-dark-500 text-dark-100">
                          {DIALECT_LABELS[s.dialect]}
                        </span>
                        <span className="text-xs text-dark-300">
                          Updated {formatDate(s.updatedAt)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Link
                        href="/query"
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-600/20 text-brand-400 hover:bg-brand-600/30 transition-colors"
                      >
                        Use →
                      </Link>
                      <button
                        onClick={() => setEditing(s.id)}
                        className="p-1.5 rounded-lg text-dark-300 hover:text-white hover:bg-dark-500 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="p-1.5 rounded-lg text-dark-300 hover:text-red-400 hover:bg-dark-500 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <pre className="bg-dark-800 rounded-lg p-3 overflow-x-auto max-h-40">
                    <code className="text-xs font-mono text-green-400">{s.sql}</code>
                  </pre>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EditSchema({
  schema,
  onSave,
  onCancel,
}: {
  schema: Schema;
  onSave: (s: Schema) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(schema.name);
  const [sql, setSql] = useState(schema.sql);
  const [dialect, setDialect] = useState(schema.dialect);

  return (
    <div className="space-y-3">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 bg-dark-800 border border-dark-400 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
      <select
        value={dialect}
        onChange={(e) => setDialect(e.target.value as SQLDialect)}
        className="w-full px-3 py-2 bg-dark-800 border border-dark-400 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        {DIALECT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <textarea
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        rows={6}
        className="w-full px-4 py-3 bg-dark-800 border border-dark-400 rounded-lg text-green-400 font-mono text-sm resize-y focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
      <div className="flex items-center gap-3">
        <button
          onClick={() => onSave({ ...schema, name, sql, dialect })}
          className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium transition-colors"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-dark-600 hover:bg-dark-500 text-dark-100 text-sm font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
