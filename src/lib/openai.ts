import { SQLDialect, DIALECT_LABELS } from './types';

export function buildSystemPrompt(schema: string, dialect: SQLDialect): string {
  const dialectName = DIALECT_LABELS[dialect];
  return `You are an expert SQL developer. The user will provide a natural language question about their database, and you must generate a valid ${dialectName} SQL query.

Here is the database schema:

${schema}

Rules:
- Generate ONLY valid ${dialectName} SQL syntax
- Use proper ${dialectName} functions and conventions
- If the schema doesn't support the question, explain what's missing
- Be precise with column names and table names from the schema
- Use aliases for readability when appropriate
- Add comments for complex queries

Respond in this exact JSON format:
{
  "sql": "SELECT ...",
  "explanation": "This query does..."
}

The explanation should be 1-3 sentences describing what the query does in plain English. Only return valid JSON, nothing else.`;
}

export function buildUserPrompt(question: string): string {
  return question;
}
