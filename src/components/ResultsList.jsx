import React from 'react';

function ResultsList({ results, query }) {
  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    alert(`Copied ${code} to clipboard!`);
  };

  if (query.length >= 2 && results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-5xl mb-4">🔍</div>
        <h3 className="text-xl text-gray-600 mb-2">No results found</h3>
        <p className="text-gray-500">Try different search terms or check spelling</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-5xl mb-4">💡</div>
        <h3 className="text-xl text-gray-600 mb-2">Start searching</h3>
        <p className="text-gray-500">Enter an ICD-10 code or medical condition above</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {results.map((item, idx) => (
        <div 
          key={idx}
          className="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-all duration-200 border border-transparent hover:border-blue-200"
        >
          <div className="flex items-start justify-between gap-4">
            {/* Left side - Code and Description */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <code className="text-lg font-mono font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded">
                  {item.code}
                </code>
                
                {item.matchType === 'exact-code' && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                    ✓ Exact Match
                  </span>
                )}
                
                {item.matchType === 'code-prefix' && (
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                    Code Match
                  </span>
                )}
              </div>
              
              <p className="text-gray-800 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Right side - Copy Button */}
            <button
              onClick={() => copyToClipboard(item.code)}
              className="flex-shrink-0 px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
              title="Copy code to clipboard"
            >
              📋 Copy
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ResultsList;