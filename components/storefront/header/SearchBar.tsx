'use client';

import { Search, X, Filter, Loader2 } from 'lucide-react';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { useRouter } from 'next/navigation';

interface SearchSuggestion {
  id: string;
  name: string;
  category: string;
  type: 'product' | 'category' | 'brand';
  image?: string;
  price?: number;
}

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  
  const debouncedQuery = useDebounce(query, 300);

  // Fetch suggestions
  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      fetchSuggestions(debouncedQuery);
    } else {
      setSuggestions([]);
      setSelectedIndex(-1);
    }
  }, [debouncedQuery]);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && 
          !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showSuggestions || suggestions.length === 0) return;
      
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < suggestions.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : suggestions.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
            const suggestion = suggestions[selectedIndex];
            navigateToSuggestion(suggestion);
          } else if (query.trim()) {
            handleSearch(e);
          }
          break;
        case 'Escape':
          e.preventDefault();
          setShowSuggestions(false);
          setSelectedIndex(-1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSuggestions, suggestions, selectedIndex, query]);

  const fetchSuggestions = useCallback(async (searchQuery: string) => {
    setIsSearching(true);
    try {
      const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      setSuggestions(data.suggestions || []);
      setSelectedIndex(-1);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Failed to fetch suggestions:', error);
      setSuggestions([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const navigateToSuggestion = (suggestion: SearchSuggestion) => {
    setShowSuggestions(false);
    setQuery('');
    
    const url = suggestion.type === 'product' 
      ? `/products/${suggestion.id}`
      : suggestion.type === 'category'
      ? `/categories/${suggestion.id}`
      : `/brands/${suggestion.id}`;
    
    router.push(url);
  };

  const getSuggestionIcon = (type: SearchSuggestion['type']) => {
    switch (type) {
      case 'product': return '🛒';
      case 'category': return '📁';
      case 'brand': return '🏷️';
      default: return '🔍';
    }
  };

  return (
    <div className="relative w-full max-w-2xl" ref={searchContainerRef}>
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center border-2 border-[#FFA41C] rounded-lg overflow-hidden bg-white">
          <button
            type="button"
            className="px-4 py-3 border-r bg-gray-50 hover:bg-gray-100 transition-colors"
            onClick={() => {/* Open filter modal */}}
            aria-label="Filter search"
          >
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
          
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            placeholder="Search for products, brands, and categories..."
            className="flex-1 px-4 py-3 outline-none text-gray-800 placeholder-gray-500"
            aria-label="Search input"
          />
          
          {query && !isSearching && (
            <button
              type="button"
              onClick={clearSearch}
              className="px-3 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          {isSearching && (
            <div className="px-3">
              <Loader2 className="w-5 h-5 text-orange-600 animate-spin" />
            </div>
          )}
          
          <button
            type="submit"
            className="px-6 py-3 bg-[#FFA41C] text-white hover:bg-[#FF8C00] transition-colors font-medium"
            aria-label="Submit search"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Search Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          <div className="p-3 border-b border-gray-100 bg-gray-50">
            <div className="text-sm font-medium text-gray-600">
              Suggestions for &quot;<span className="text-gray-900">{query}</span>&quot;
            </div>
          </div>
          
          <div className="divide-y divide-gray-100">
            {suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.type}-${suggestion.id}`}
                onClick={() => navigateToSuggestion(suggestion)}
                className={`w-full flex items-center gap-3 p-3 text-left transition-colors ${
                  index === selectedIndex 
                    ? 'bg-blue-50 hover:bg-blue-50' 
                    : 'hover:bg-gray-50'
                }`}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg ${
                  suggestion.type === 'product' ? 'bg-blue-100 text-blue-600' :
                  suggestion.type === 'category' ? 'bg-green-100 text-green-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {getSuggestionIcon(suggestion.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">
                    {suggestion.name}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded capitalize">
                      {suggestion.type}
                    </span>
                    {suggestion.price && (
                      <span className="text-xs font-medium text-orange-600">
                        ₹{suggestion.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
                {suggestion.category && (
                  <div className="text-xs text-gray-500 truncate max-w-[100px]">
                    {suggestion.category}
                  </div>
                )}
              </button>
            ))}
          </div>
          
          <div className="p-3 border-t border-gray-100 bg-gray-50">
            <button
              onClick={() => {
                setShowSuggestions(false);
                router.push(`/search?q=${encodeURIComponent(query)}`);
              }}
              className="w-full text-center text-blue-600 hover:text-blue-800 font-medium text-sm py-1"
            >
              See all results for &quot;{query}&quot;
            </button>
          </div>
        </div>
      )}

      {/* No results found */}
      {showSuggestions && query.length >= 2 && !isSearching && suggestions.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 p-4">
          <div className="text-center text-gray-500">
            No results found for &quot;{query}&quot;
          </div>
        </div>
      )}
    </div>
  );
}