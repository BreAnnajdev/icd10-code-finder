import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBox from './components/SearchBox';
import ResultsList from './components/ResultsList';
import ICD10Search from './utils/searchEngine';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searchEngine, setSearchEngine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/data/icd10-full.json')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load ICD-10 data');
        return response.json();
      })
      .then(data => {
        const engine = new ICD10Search(data);
        setSearchEngine(engine);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (searchEngine && query.length >= 2) {
      setResults(searchEngine.search(query));
    } else {
      setResults([]);
    }
  }, [query, searchEngine]);

  if (loading) {
    return (
      <div className="app-shell">
        <div className="status-screen">
          <div className="spinner" />
          <p className="status-text">Loading ICD-10 data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-shell">
        <div className="status-screen">
          <div className="status-icon error">✕</div>
          <p className="status-text error">{error}</p>
          <p className="status-sub">Please refresh the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="app-header">
          <div className="header-badge">ICD-10 CM · FY 2026</div>
          <h1 className="app-title">Code Finder</h1>
          <p className="app-subtitle">Search 74,000+ diagnosis codes from the official CMS database</p>
        </header>
        <SearchBox query={query} onQueryChange={setQuery} resultCount={results.length} />
        <ResultsList results={results} query={query} />
      </div>
      <footer className="app-footer">
        <p>For reference only · Always verify with official CMS documentation</p>
      </footer>
    </div>
  );
}

export default App;