export type SQLDialect = 'postgresql' | 'mysql' | 'sqlite' | 'sqlserver';

export interface Schema {
  id: string;
  name: string;
  sql: string;
  dialect: SQLDialect;
  createdAt: string;
  updatedAt: string;
}

export interface QueryResult {
  id: string;
  question: string;
  sql: string;
  explanation: string;
  dialect: SQLDialect;
  schemaId: string | null;
  schemaName: string | null;
  createdAt: string;
}

export interface GenerateRequest {
  question: string;
  schema: string;
  dialect: SQLDialect;
}

export interface GenerateResponse {
  sql: string;
  explanation: string;
}

export const DIALECT_LABELS: Record<SQLDialect, string> = {
  postgresql: 'PostgreSQL',
  mysql: 'MySQL',
  sqlite: 'SQLite',
  sqlserver: 'SQL Server',
};

export const DIALECT_OPTIONS: { value: SQLDialect; label: string }[] = [
  { value: 'postgresql', label: 'PostgreSQL' },
  { value: 'mysql', label: 'MySQL' },
  { value: 'sqlite', label: 'SQLite' },
  { value: 'sqlserver', label: 'SQL Server' },
];
