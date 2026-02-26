import React, { useState } from 'react';

function ResultsList({ results, query }) {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  if (query.length >= 2 && results.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>No results found</h3>
        <p>Try different search terms or check your spelling</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">💡</div>
        <h3>Start your search</h3>
        <p>Enter an ICD-10 code or medical condition above</p>
      </div>
    );
  }

  return (
    <div className="results-list">
      {results.map((item, idx) => (
        <div key={idx} className="result-card">
          <div className="result-left">
            <div className="result-top">
              <span className="result-code">{item.code}</span>
              {item.matchType === 'exact-code' && (
                <span className="badge badge-exact">Exact Match</span>
              )}
              {item.matchType === 'code-prefix' && (
                <span className="badge badge-prefix">Code Match</span>
              )}
            </div>
            <p className="result-desc">{item.description}</p>
          </div>
          <button
            className={`copy-btn ${copied === item.code ? 'copied' : ''}`}
            onClick={() => copyToClipboard(item.code)}
          >
            {copied === item.code ? '✓ Copied' : '⎘ Copy'}
          </button>
        </div>
      ))}
    </div>
  );
}

export default ResultsList;