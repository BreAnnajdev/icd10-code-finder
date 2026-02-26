import React from 'react';

function SearchBox({ query, onQueryChange, resultCount }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search by ICD-10 code (e.g., 'E11.9') or condition (e.g., 'diabetes')"
        className="w-full text-lg p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
        autoFocus
      />
      
      <div className="flex justify-between items-center mt-3 text-sm text-gray-600">
        <p>
          {query.length < 2 
            ? 'Enter at least 2 characters to search'
            : `${resultCount} result${resultCount !== 1 ? 's' : ''} found`
          }
        </p>
        
        {query && (
          <button
            onClick={() => onQueryChange('')}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBox;