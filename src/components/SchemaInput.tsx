'use client';

import { useRef } from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  schemaName: string;
  onSchemaNameChange: (name: string) => void;
}

export default function SchemaInput({ value, onChange, schemaName, onSchemaNameChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      onChange(text);
      if (!schemaName) {
        onSchemaNameChange(file.name.replace(/\.sql$/, ''));
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-dark-100">
          Database Schema
        </label>
        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".sql,.txt"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileRef.current?.click()}
            className="px-3 py-1 rounded-lg text-xs font-medium bg-dark-500 text-dark-100 hover:bg-dark-400 hover:text-white transition-colors"
          >
            Upload .sql
          </button>
        </div>
      </div>
      <input
        type="text"
        value={schemaName}
        onChange={(e) => onSchemaNameChange(e.target.value)}
        placeholder="Schema name (e.g. E-commerce DB)"
        className="w-full px-3 py-2 bg-dark-800 border border-dark-400 rounded-lg text-white placeholder-dark-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
      />
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Paste your CREATE TABLE statements here...\n\nExample:\nCREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100),\n  email VARCHAR(255) UNIQUE,\n  created_at TIMESTAMP DEFAULT NOW()\n);\n\nCREATE TABLE orders (\n  id SERIAL PRIMARY KEY,\n  user_id INT REFERENCES users(id),\n  total DECIMAL(10,2),\n  status VARCHAR(20),\n  created_at TIMESTAMP DEFAULT NOW()\n);`}
        className="w-full h-48 px-4 py-3 bg-dark-800 border border-dark-400 rounded-lg text-green-400 placeholder-dark-300 font-mono text-sm resize-y focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
      />
    </div>
  );
}
