import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-600/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-600/10 border border-brand-600/20 text-brand-300 text-sm font-medium mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
          </svg>
          AI-Powered SQL Generation
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
          Ask in English.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
            Get SQL instantly.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-dark-200 max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop wrestling with SQL syntax. Paste your database schema, type your question in plain English,
          and get production-ready queries in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/query"
            className="px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-lg transition-all shadow-lg shadow-brand-600/25 hover:shadow-brand-500/30 hover:-translate-y-0.5"
          >
            Start Querying — Free
          </Link>
          <Link
            href="/schemas"
            className="px-8 py-3.5 rounded-xl bg-dark-600 hover:bg-dark-500 text-white font-medium text-lg transition-all"
          >
            Manage Schemas
          </Link>
        </div>

        {/* Demo preview */}
        <div className="max-w-3xl mx-auto bg-dark-800 border border-dark-400 rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-dark-400">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-2 text-xs text-dark-300 font-mono">SqlGenie</span>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-dark-700 rounded-lg p-4 border border-dark-500">
              <p className="text-sm text-dark-300 mb-1">Question</p>
              <p className="text-white">Show me all users who signed up last month and placed at least 2 orders</p>
            </div>
            <div className="bg-dark-700 rounded-lg p-4 border border-dark-500">
              <p className="text-sm text-dark-300 mb-2">Generated SQL</p>
              <pre className="text-sm font-mono text-green-400 overflow-x-auto"><code>{`SELECT u.id, u.name, u.email, COUNT(o.id) AS order_count
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE u.created_at >= DATE_TRUNC('month', NOW()) - INTERVAL '1 month'
  AND u.created_at < DATE_TRUNC('month', NOW())
GROUP BY u.id, u.name, u.email
HAVING COUNT(o.id) >= 2
ORDER BY order_count DESC;`}</code></pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
          Everything you need to query smarter
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Multiple Dialects',
              desc: 'PostgreSQL, MySQL, SQLite, SQL Server — switch with a click.',
              icon: '🔄',
            },
            {
              title: 'Schema Library',
              desc: 'Save and manage multiple database schemas for quick access.',
              icon: '📚',
            },
            {
              title: 'Query History',
              desc: 'Never lose a query. Full history with search and re-run.',
              icon: '📋',
            },
            {
              title: 'Smart Explanations',
              desc: 'Every query comes with a plain English explanation of what it does.',
              icon: '💡',
            },
            {
              title: 'One-Click Copy',
              desc: 'Copy SQL to clipboard or download as .sql file instantly.',
              icon: '📤',
            },
            {
              title: 'Privacy First',
              desc: 'Your schemas and history stay in your browser. Nothing stored on servers.',
              icon: '🔒',
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="p-6 bg-dark-700/50 border border-dark-400 rounded-xl hover:border-dark-300 transition-colors"
            >
              <div className="text-2xl mb-3">{feat.icon}</div>
              <h3 className="text-white font-semibold mb-2">{feat.title}</h3>
              <p className="text-dark-200 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-gradient-to-r from-brand-600/10 to-brand-700/10 border border-brand-600/20 rounded-2xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to write SQL the easy way?
          </h2>
          <p className="text-dark-200 mb-8 max-w-lg mx-auto">
            10 free queries per day. No sign-up required. Just bring your OpenAI API key.
          </p>
          <Link
            href="/query"
            className="inline-flex px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-lg transition-all shadow-lg shadow-brand-600/25"
          >
            Try SqlGenie Now →
          </Link>
        </div>
      </section>
    </div>
  );
}
