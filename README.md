# 🧞 SqlGenie

**Ask in English. Get SQL instantly.**

SqlGenie converts natural language questions into production-ready SQL queries. Paste your database schema, type your question, and get instant results with explanations.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Features

- **Natural Language → SQL**: Type questions in plain English, get SQL queries
- **Multiple Dialects**: PostgreSQL, MySQL, SQLite, SQL Server
- **Schema Library**: Save and manage multiple database schemas
- **Query History**: Full history with search and one-click re-run
- **Smart Explanations**: Every query includes a plain English breakdown
- **Privacy First**: Everything stored locally in your browser
- **Copy & Export**: One-click copy or download as .sql file

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

### Install & Run

```bash
# Clone and install
git clone https://github.com/yourusername/sqlgenie.git
cd sqlgenie
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and set your OpenAI API key in Settings (gear icon).

### Docker

```bash
# Build
docker build -t sqlgenie .

# Run
docker run -p 3000:3000 sqlgenie
```

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI | OpenAI GPT-4o-mini |
| Syntax Highlighting | highlight.js |
| Storage | Browser localStorage |
| Deployment | Docker (multi-stage) |

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── query/page.tsx        # Main query tool
│   ├── schemas/page.tsx      # Schema library
│   ├── history/page.tsx      # Query history
│   └── api/generate/route.ts # OpenAI proxy
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── SchemaInput.tsx
│   ├── QueryInput.tsx
│   ├── SqlOutput.tsx
│   ├── DialectPicker.tsx
│   ├── HistoryList.tsx
│   └── SettingsModal.tsx
└── lib/
    ├── openai.ts             # Prompt engineering
    ├── types.ts              # TypeScript types
    └── utils.ts              # Helpers & storage
```

## 💰 Pricing

| | Free | Pro ($9/mo) |
|---|------|------------|
| Queries/day | 10 | Unlimited |
| Schema Library | ✅ | ✅ |
| Query History | ✅ | ✅ |
| All Dialects | ✅ | ✅ |
| Priority Support | ❌ | ✅ |

## 🔒 Privacy

- Your OpenAI API key is stored **only** in your browser's localStorage
- Database schemas never leave your browser (except when sent to OpenAI for query generation)
- No server-side data storage
- No analytics or tracking

## 📄 License

MIT
