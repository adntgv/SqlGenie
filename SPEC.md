# SqlGenie — Product Specification

## Overview
SqlGenie is a web application that converts natural language questions into SQL queries. Users paste their database schema, type a question in plain English, and get production-ready SQL with explanations.

## Target Users
- Data analysts who need quick queries without memorizing syntax
- Product managers who want to pull data without bothering engineers
- Junior developers learning SQL
- Non-technical stakeholders who need database insights

## Core Features (MVP)

### 1. Schema Input
- Paste CREATE TABLE statements directly
- Upload .sql files
- Name and save schemas for reuse

### 2. Natural Language Query
- Free-form text input
- Enter to submit, Shift+Enter for new line
- Context-aware based on provided schema

### 3. SQL Generation
- Powered by GPT-4o-mini via OpenAI API
- Returns formatted SQL with syntax highlighting
- Includes plain English explanation of what the query does
- User provides their own OpenAI API key (stored locally)

### 4. Multiple SQL Dialects
- PostgreSQL (default)
- MySQL
- SQLite
- SQL Server
- One-click toggle, affects generated syntax

### 5. Schema Library
- Save multiple schemas with names
- Quick-load saved schemas
- Edit and update saved schemas
- Local storage persistence

### 6. Query History
- Automatic save of all generated queries
- Search through past queries
- Copy or re-run from history
- Clear history option

### 7. Copy & Export
- One-click copy to clipboard
- Download as .sql file

## Architecture
- **Frontend:** Next.js 14 + TypeScript + Tailwind CSS
- **AI:** OpenAI GPT-4o-mini via API route proxy
- **Storage:** Browser localStorage (no backend database)
- **Syntax Highlighting:** highlight.js
- **Deployment:** Docker (multi-stage build)

## Monetization
- **Free tier:** 10 queries per day
- **Pro tier:** $9/month — unlimited queries, saved schemas, full history

## Privacy
- API keys stored only in browser localStorage
- Schemas and history stored only in browser
- No server-side data persistence
- API route is a stateless proxy to OpenAI
