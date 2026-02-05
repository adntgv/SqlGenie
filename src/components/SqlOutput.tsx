'use client';

import { useEffect, useRef, useState } from 'react';
import hljs from 'highlight.js/lib/core';
import sql from 'highlight.js/lib/languages/sql';
import { copyToClipboard, downloadFile } from '@/lib/utils';

// Register SQL language
hljs.registerLanguage('sql', sql);

interface Props {
  sql: string;
  explanation: string;
}

export default function SqlOutput({ sql: sqlCode, explanation }: Props) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current && sqlCode) {
      codeRef.current.textContent = sqlCode;
      hljs.highlightElement(codeRef.current);
    }
  }, [sqlCode]);

  if (!sqlCode) return null;

  const handleCopy = async () => {
    await copyToClipboard(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadFile(sqlCode, 'query.sql');
  };

  return (
    <div className="space-y-4">
      {/* Explanation */}
      {explanation && (
        <div className="p-4 bg-brand-600/10 border border-brand-600/20 rounded-lg">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-brand-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
            <p className="text-sm text-brand-200">{explanation}</p>
          </div>
        </div>
      )}

      {/* SQL Code */}
      <div className="relative group">
        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-500/80 backdrop-blur text-dark-100 hover:bg-dark-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                </svg>
                Copy
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-500/80 backdrop-blur text-dark-100 hover:bg-dark-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            .sql
          </button>
        </div>
        <pre className="bg-dark-800 border border-dark-400 rounded-lg p-4 pt-12 overflow-x-auto">
          <code ref={codeRef} className="language-sql text-sm font-mono">
            {sqlCode}
          </code>
        </pre>
      </div>
    </div>
  );
}
