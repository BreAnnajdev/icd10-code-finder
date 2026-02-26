import React, { useState, useEffect } from 'react';
import SearchBox from './components/SearchBox';
import ResultsList from './components/ResultsList';
import ICD10Search from './utils/searchEngine';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searchEngine, setSearchEngine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load ICD-10 data on mount
  useEffect(() => {
    fetch('/data/icd10-full.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load ICD-10 data');
        }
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

  // Perform search when query changes
  useEffect(() => {
    if (searchEngine && query.length >= 2) {
      const searchResults = searchEngine.search(query);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query, searchEngine]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading ICD-10 data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <p className="text-red-600 font-medium">Error: {error}</p>
          <p className="text-gray-600 mt-2">Please refresh the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-light text-gray-900">
            ICD-10 Code Finder
          </h1>
          <p className="text-gray-600 mt-1">
            Search for accurate ICD-10 diagnosis codes
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <SearchBox 
          query={query}
          onQueryChange={setQuery}
          resultCount={results.length}
        />

        <ResultsList 
          results={results}
          query={query}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-8 mt-12 border-t border-gray-200">
        <p className="text-center text-gray-500 text-sm">
          For reference only. Always verify codes with official CMS documentation.
        </p>
      </footer>
    </div>
  );
}

export default App;