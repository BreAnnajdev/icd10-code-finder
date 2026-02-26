class ICD10Search {
  constructor(data) {
    this.data = data;
    this.createSearchIndex();
  }

  createSearchIndex() {
    // Create quick lookup by code
    this.codeIndex = {};
    this.data.forEach(item => {
      this.codeIndex[item.code.toUpperCase()] = item;
      // Create searchable terms
      item.searchTerms = this.generateSearchTerms(item.description);
    });
  }

  generateSearchTerms(description) {
    const commonWords = ['the', 'a', 'an', 'of', 'with', 'without', 'and', 'or', 'in'];
    return description
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .split(/\s+/)
      .filter(word => word.length > 2)
      .filter(word => !commonWords.includes(word));
  }

  search(query) {
    if (!query || query.length < 2) return [];

    query = query.trim();
    const upperQuery = query.toUpperCase();
    const results = [];

    // Priority 1: Exact code match
    if (this.codeIndex[upperQuery]) {
      return [{
        ...this.codeIndex[upperQuery],
        matchType: 'exact-code',
        relevance: 100
      }];
    }

    // Priority 2: Partial code match
    if (/^[A-Z]/.test(upperQuery)) {
      Object.keys(this.codeIndex).forEach(code => {
        if (code.startsWith(upperQuery)) {
          results.push({
            ...this.codeIndex[code],
            matchType: 'code-prefix',
            relevance: 90
          });
        }
      });
      if (results.length > 0) return results;
    }

    // Priority 3: Description search
    const searchTerms = query.toLowerCase().split(/\s+/);
    
    this.data.forEach(item => {
      let matchCount = 0;
      let exactWordMatches = 0;

      searchTerms.forEach(term => {
        if (item.description.toLowerCase().includes(term)) {
          matchCount++;
          if (item.searchTerms.includes(term)) {
            exactWordMatches++;
          }
        }
      });

      if (matchCount > 0) {
        const relevance = (matchCount / searchTerms.length) * 50 + (exactWordMatches * 10);
        results.push({
          ...item,
          matchType: 'description',
          relevance: relevance,
          matchedTerms: matchCount
        });
      }
    });

    // Sort by relevance
    return results
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, 20);
  }
}

export default ICD10Search;