import React from 'react';

function SearchBox({ query, onQueryChange, resultCount }) {
  return (
    <div className="search-card">
      <div className="search-input-wrap">
        <span className="search-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by condition or code (e.g. 'diabetes' or 'E11.9')"
          className="search-input"
          autoFocus
        />
        {query && (
          <button className="clear-btn" onClick={() => onQueryChange('')} title="Clear">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
      <div className="search-meta">
        {query.length < 2
          ? <span>Type at least 2 characters to search</span>
          : <span><strong>{resultCount.toLocaleString()}</strong> result{resultCount !== 1 ? 's' : ''} found</span>
        }
      </div>
    </div>
  );
}

export default SearchBox;