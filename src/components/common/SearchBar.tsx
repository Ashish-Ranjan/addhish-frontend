import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import debounce from 'lodash.debounce';
import Fuse from 'fuse.js';
import { SearchBarProps, SearchSuggestion, Product, Category, RecentSearch, TrendingSearch } from '../../types';
import { SecurityUtils } from '../../utils/security';
import { SearchHistoryManager } from '../../utils/searchHistory';
import './SearchBar.css';

export const SearchBar: React.FC<SearchBarProps> = React.memo(({
  onSearch,
  onSuggestionSelect,
  placeholder = 'Search...',
  className = '',
  showSuggestions = false,
  showRecentSearches = true,
  showTrending = true,
  showSmartSuggestions = true,
  maxSuggestions = 8,
  recentSearches: propRecentSearches,
  trendingSearches: propTrendingSearches,
  onClearRecentSearches
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [trendingSearches, setTrendingSearches] = useState<TrendingSearch[]>([]);
  const [showRecentSection, setShowRecentSection] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Enhanced mock data for demo - replace with real API calls
const mockProducts = useMemo(
  () => [
    {
      id: '1', name: 'iPhone 15 Pro Max', description: 'Latest Apple smartphone',
      category_id: 'electronics', price: 999, stock: 50,
      images: ['/images/products/iphone15.jpg'], tags: ['phone', 'apple', 'smartphone'],
      attributes: {
        brand: 'Apple',
        color: 'Space Black',
      } satisfies Record<string, string | number | boolean | string[]>,
      created_at: new Date(), status: 'PUBLISHED' as any, is_visible: true
    },
    {
      id: '2', name: 'Samsung Galaxy S24', description: 'Premium Android phone',
      category_id: 'electronics', price: 899, stock: 30,
      images: ['/images/products/galaxy-s24.jpg'], tags: ['phone', 'samsung', 'android'],
      attributes: {
        brand: 'Samsung',
        color: 'Titanium Gray',
      } satisfies Record<string, string | number | boolean | string[]>,
      created_at: new Date(), status: 'PUBLISHED' as any, is_visible: true
    },
    {
      id: '3', name: 'MacBook Pro 14"', description: 'Professional laptop for creators',
      category_id: 'computers', price: 1999, stock: 25,
      images: ['/images/products/macbook-pro.jpg'], tags: ['laptop', 'apple', 'macbook'],
      attributes: {
        brand: 'Apple',
        processor: 'M3 Pro',
      } satisfies Record<string, string | number | boolean | string[]>,
      created_at: new Date(), status: 'PUBLISHED' as any, is_visible: true
    },
    {
      id: '4', name: 'Sony WH-1000XM5', description: 'Premium noise-canceling headphones',
      category_id: 'audio', price: 399, stock: 40,
      images: ['/images/products/sony-headphones.jpg'], tags: ['headphones', 'sony', 'wireless'],
      attributes: {
        brand: 'Sony',
        type: 'Over-ear',
      } satisfies Record<string, string | number | boolean | string[]>,
      created_at: new Date(), status: 'PUBLISHED' as any, is_visible: true
    }
  ] satisfies Product[],
  []
);


  const mockCategories: Category[] = useMemo(() => [
    {
      id: 'electronics', name: 'Electronics', slug: 'electronics',
      is_active: true, is_deleted: false
    },
    {
      id: 'computers', name: 'Computers & Laptops', slug: 'computers',
      is_active: true, is_deleted: false
    },
    {
      id: 'audio', name: 'Audio & Headphones', slug: 'audio',
      is_active: true, is_deleted: false
    }
  ], []);


  // Initialize search history data
  useEffect(() => {
    if (showRecentSearches) {
      const recent = propRecentSearches || SearchHistoryManager.getRecentSearches();
      setRecentSearches(recent);
    }
    
    if (showTrending) {
      const trending = propTrendingSearches || SearchHistoryManager.getTrendingSearches();
      setTrendingSearches(trending);
    }
  }, [showRecentSearches, showTrending, propRecentSearches, propTrendingSearches]);

  // Fuse.js configuration for fuzzy search
  const fuseOptions = useMemo(() => ({
    keys: ['name', 'description', 'tags'],
    threshold: 0.3,
    includeScore: true
  }), []);

  const productFuse = useMemo(() => new Fuse(mockProducts, fuseOptions), [mockProducts, fuseOptions]);
  const categoryFuse = useMemo(() => new Fuse(mockCategories, { ...fuseOptions, keys: ['name'] }), [mockCategories, fuseOptions]);

  // Enhanced debounced search function
  const debouncedSearch = useMemo(
    () => debounce(async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setSuggestions([]);
        setShowSuggestionsList(false);
        setShowRecentSection(true);
        setIsLoading(false);
        setHasError(false);
        return;
      }

      try {
        // Cancel previous request
        if (abortControllerRef.current) {
          abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();

        const suggestions: SearchSuggestion[] = [];
        const lowerQuery = searchQuery.toLowerCase();
        
        // Add recent search matches first
        if (showRecentSearches && recentSearches.length > 0) {
          const recentMatches = recentSearches
            .filter(search => search.query.toLowerCase().includes(lowerQuery))
            .slice(0, 3);
          
          recentMatches.forEach(recent => {
            suggestions.push({
              id: `recent-${recent.id}`,
              text: recent.query,
              type: 'search',
              metadata: { 
                recent: true, 
                resultCount: recent.resultCount,
                timestamp: recent.timestamp 
              }
            });
          });
        }
        
        // Search products using Fuse.js for fuzzy matching
        const productResults = productFuse.search(searchQuery).slice(0, Math.max(4, maxSuggestions - suggestions.length));
        productResults.forEach(result => {
          if (suggestions.length < maxSuggestions) {
            suggestions.push({
              id: `product-${result.item.id}`,
              text: result.item.name,
              type: 'product',
              image: result.item.images[0],
              metadata: { 
                price: result.item.price, 
                stock: result.item.stock,
                score: result.score 
              }
            });
          }
        });

        // Search categories
        const categoryResults = categoryFuse.search(searchQuery).slice(0, Math.min(2, maxSuggestions - suggestions.length));
        categoryResults.forEach(result => {
          if (suggestions.length < maxSuggestions) {
            suggestions.push({
              id: `category-${result.item.id}`,
              text: result.item.name,
              type: 'category',
              metadata: { score: result.score }
            });
          }
        });

        // Add trending searches if we have space and no specific results
        if (suggestions.length < 3 && showTrending) {
          const trendingMatches = trendingSearches
            .filter(trend => trend.query.toLowerCase().includes(lowerQuery))
            .slice(0, Math.min(3, maxSuggestions - suggestions.length));
          
          trendingMatches.forEach(trend => {
            suggestions.push({
              id: `trending-${trend.id}`,
              text: trend.query,
              type: 'search',
              metadata: { 
                trending: true, 
                trendDirection: trend.trend,
                trendChange: trend.change 
              }
            });
          });
        }

        // If still no results, add popular/trending suggestions
        if (suggestions.length === 0) {
          const popularSearches = SearchHistoryManager.getPopularSearches(3);
          popularSearches.forEach((popular, index) => {
            if (popular.toLowerCase().includes(lowerQuery)) {
              suggestions.push({
                id: `popular-${index}`,
                text: popular,
                type: 'search',
                metadata: { popular: true }
              });
            }
          });
        }

        setSuggestions(suggestions);
        setShowSuggestionsList(suggestions.length > 0 || recentSearches.length > 0);
        setShowRecentSection(suggestions.length === 0);
        setIsLoading(false);
        setHasError(false);
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          console.error('Search error:', error);
          setHasError(true);
          setErrorMessage('Search temporarily unavailable. Please try again.');
          setIsLoading(false);
        }
      }
    }, 200),
    [productFuse, categoryFuse, recentSearches, trendingSearches, showRecentSearches, showTrending, maxSuggestions]
  );

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    
    // Check for XSS attempts
    if (SecurityUtils.detectXssAttempt(rawValue)) {
      console.warn('Potential XSS attempt detected in search input');
      return;
    }
    
    // Sanitize the input
    const sanitizedValue = SecurityUtils.sanitizeSearchQuery(rawValue);
    
    setQuery(sanitizedValue);
    setActiveSuggestionIndex(-1);

    if (sanitizedValue.trim() && showSuggestions) {
      setIsLoading(true);
      debouncedSearch(sanitizedValue);
    } else {
      debouncedSearch.cancel();
      setShowSuggestionsList(false);
      setSuggestions([]);
      setIsLoading(false);
    }
  }, [showSuggestions, debouncedSearch]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      // Final sanitization check before search
      const finalSanitizedQuery = SecurityUtils.sanitizeSearchQuery(trimmedQuery);
      if (finalSanitizedQuery) {
        // Save to recent searches
        SearchHistoryManager.saveRecentSearch(finalSanitizedQuery);
        
        // Update local state
        if (showRecentSearches) {
          const updatedRecent = SearchHistoryManager.getRecentSearches();
          setRecentSearches(updatedRecent);
        }
        
        onSearch(finalSanitizedQuery);
        setShowSuggestionsList(false);
        setShowRecentSection(false);
        setActiveSuggestionIndex(-1);
        searchInputRef.current?.blur();
      }
    }
  }, [query, onSearch, showRecentSearches]);

  const handleSuggestionClick = useCallback((suggestion: SearchSuggestion) => {
    const searchText = suggestion.text;
    const sanitizedText = SecurityUtils.sanitizeSearchQuery(searchText);
    
    if (sanitizedText) {
      setQuery(sanitizedText);
      setShowSuggestionsList(false);
      setShowRecentSection(false);
      setActiveSuggestionIndex(-1);
      
      // Save to recent searches if not already a recent search
      if (!suggestion.metadata?.recent) {
        SearchHistoryManager.saveRecentSearch(sanitizedText);
        
        // Update local state
        if (showRecentSearches) {
          const updatedRecent = SearchHistoryManager.getRecentSearches();
          setRecentSearches(updatedRecent);
        }
      }
      
      onSuggestionSelect?.(suggestion);
      onSearch(sanitizedText);
      searchInputRef.current?.blur();
    }
  }, [onSuggestionSelect, onSearch, showRecentSearches]);

  // Handle removing recent search
  const handleRemoveRecentSearch = useCallback((searchId: string) => {
    SearchHistoryManager.removeRecentSearch(searchId);
    const updatedRecent = SearchHistoryManager.getRecentSearches();
    setRecentSearches(updatedRecent);
  }, []);

  // Handle clearing all recent searches
  const handleClearRecentSearches = useCallback(() => {
    SearchHistoryManager.clearRecentSearches();
    setRecentSearches([]);
    onClearRecentSearches?.();
  }, [onClearRecentSearches]);

  // Enhanced keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const totalItems = suggestions.length + (showRecentSection && !query.trim() ? recentSearches.slice(0, 3).length : 0);
    
    if (!showSuggestionsList || totalItems === 0) {
      if (e.key === 'ArrowDown' && !showSuggestionsList && searchInputRef.current === document.activeElement) {
        // Show suggestions when pressing arrow down from input
        handleInputFocus();
        return;
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveSuggestionIndex(prev => {
          const next = prev + 1;
          return next < totalItems ? next : prev;
        });
        break;
        
      case 'ArrowUp':
        e.preventDefault();
        setActiveSuggestionIndex(prev => {
          if (prev <= 0) {
            // Return focus to input when going up from first item
            searchInputRef.current?.focus();
            return -1;
          }
          return prev - 1;
        });
        break;
        
      case 'Enter':
        e.preventDefault();
        if (activeSuggestionIndex >= 0) {
          const allItems = [...suggestions];
          if (showRecentSection && !query.trim()) {
            // Add recent searches to the navigation list
            const recentItems = recentSearches.slice(0, 3).map(recent => ({
              id: `recent-nav-${recent.id}`,
              text: recent.query,
              type: 'search' as const,
              metadata: { recent: true }
            }));
            allItems.unshift(...recentItems);
          }
          
          const selectedItem = allItems[activeSuggestionIndex];
          if (selectedItem) {
            handleSuggestionClick(selectedItem);
          }
        } else {
          // Enter pressed with no selection, perform search
          handleSubmit(e);
        }
        break;
        
      case 'Escape':
        e.preventDefault();
        setShowSuggestionsList(false);
        setShowRecentSection(false);
        setActiveSuggestionIndex(-1);
        searchInputRef.current?.blur();
        break;
        
      case 'Tab':
        // Allow normal tab behavior but close suggestions
        setShowSuggestionsList(false);
        setShowRecentSection(false);
        setActiveSuggestionIndex(-1);
        break;
        
      case 'Delete':
      case 'Backspace':
        // Handle deletion of recent searches when focused
        if (activeSuggestionIndex >= 0 && e.ctrlKey) {
          e.preventDefault();
          const recentIndex = activeSuggestionIndex;
          const recentItem = recentSearches[recentIndex];
          if (recentItem && showRecentSection) {
            handleRemoveRecentSearch(recentItem.id);
            setActiveSuggestionIndex(Math.max(0, activeSuggestionIndex - 1));
          }
        }
        break;
        
      default:
        // For other keys, focus back to input for typing
        if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
          searchInputRef.current?.focus();
          setActiveSuggestionIndex(-1);
        }
        break;
    }
  };

  const handleInputFocus = useCallback(() => {
    setActiveSuggestionIndex(-1);
    
    if (query.trim()) {
      if (suggestions.length > 0) {
        setShowSuggestionsList(true);
        setShowRecentSection(false);
      } else if (showSuggestions) {
        setIsLoading(true);
        debouncedSearch(query);
      }
    } else if (showRecentSearches && recentSearches.length > 0) {
      setShowSuggestionsList(true);
      setShowRecentSection(true);
    }
  }, [query, suggestions.length, showSuggestions, showRecentSearches, recentSearches.length, debouncedSearch]);

  const handleInputBlur = useCallback(() => {
    // Delay hiding suggestions to allow click events
    setTimeout(() => {
      setShowSuggestionsList(false);
      setShowRecentSection(false);
      setActiveSuggestionIndex(-1);
    }, 150);
  }, []);

  const getSuggestionIcon = useCallback((type: string) => {
    switch (type) {
      case 'product':
        return (
          <svg className="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z"/>
          </svg>
        );
      case 'category':
        return (
          <svg className="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zm8 0A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm-8 8A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm8 0A1.5 1.5 0 0 1 10.5 9h3A1.5 1.5 0 0 1 15 10.5v3A1.5 1.5 0 0 1 13.5 15h-3A1.5 1.5 0 0 1 9 13.5v-3z"/>
          </svg>
        );
      default:
        return (
          <svg className="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
          </svg>
        );
    }
  }, []);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestionsList(false);
        setShowRecentSection(false);
        setActiveSuggestionIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      debouncedSearch.cancel();
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedSearch]);

  return (
    <div ref={searchContainerRef} className={`search-container ${className}`}>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            placeholder={placeholder}
            className="search-input enhanced"
            aria-label="Search products, categories, and more"
            aria-expanded={showSuggestionsList}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-controls="search-suggestions"
            aria-activedescendant={activeSuggestionIndex >= 0 ? `suggestion-${activeSuggestionIndex}` : undefined}
            role="combobox"
            autoComplete="off"
            spellCheck="false"
            data-testid="search-input"
          />
          
          <button 
            type="submit" 
            className="search-button"
            aria-label="Search"
            disabled={!query.trim()}
          >
            {isLoading ? (
              <div className="search-spinner" aria-hidden="true">
                <svg className="spinner" width="16" height="16" viewBox="0 0 16 16">
                  <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="31.416" strokeDashoffset="31.416">
                    <animate attributeName="stroke-dasharray" dur="2s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
                    <animate attributeName="stroke-dashoffset" dur="2s" values="0;-15.708;-31.416" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
            )}
          </button>
        </div>
      </form>

      {/* Enhanced Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestionsList && (
          <motion.div
            ref={suggestionsRef}
            id="search-suggestions"
            className="suggestions-dropdown enhanced"
            role="listbox"
            aria-label="Search suggestions"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {hasError ? (
              <motion.div 
                className="error-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="error-content">
                  <span className="error-icon">⚠️</span>
                  <p>{errorMessage}</p>
                  <button 
                    className="retry-btn"
                    onClick={() => {
                      setHasError(false);
                      setErrorMessage('');
                      if (query.trim()) {
                        debouncedSearch(query);
                      }
                    }}
                  >
                    Try again
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Recent Searches Section */}
                {showRecentSection && showRecentSearches && recentSearches.length > 0 && !query.trim() && (
                  <div className="recent-searches-section">
                    <div className="section-header">
                      <h4 className="section-title">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="section-icon">
                          <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16zM7 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm1 2a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0V8a1 1 0 0 1 1-1z"/>
                        </svg>
                        Recent Searches
                      </h4>
                      {recentSearches.length > 0 && (
                        <button 
                          className="clear-all-btn"
                          onClick={handleClearRecentSearches}
                          title="Clear all recent searches"
                        >
                          Clear all
                        </button>
                      )}
                    </div>
                    <ul className="recent-searches-list">
                      {recentSearches.slice(0, 5).map((recent, index) => (
                        <motion.li 
                          key={recent.id}
                          className="recent-search-item-wrapper"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05, duration: 0.15 }}
                        >
                          <button
                            id={`suggestion-${index}`}
                            className={`recent-search-item ${index === activeSuggestionIndex ? 'suggestion-active' : ''}`}
                            onClick={() => handleSuggestionClick({ id: recent.id, text: recent.query, type: 'search', metadata: { recent: true } })}
                            role="option"
                            aria-selected={index === activeSuggestionIndex}
                          >
                            <div className="recent-content">
                              <div className="recent-icon-wrapper">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                  <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16zM7 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm1 2a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0V8a1 1 0 0 1 1-1z"/>
                                </svg>
                              </div>
                              <div className="recent-text">
                                <span className="recent-query">{recent.query}</span>
                                {recent.resultCount > 0 && (
                                  <span className="recent-meta">{recent.resultCount} results</span>
                                )}
                              </div>
                            </div>
                            <button
                              className="remove-recent-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveRecentSearch(recent.id);
                              }}
                              title="Remove from recent searches"
                              tabIndex={-1}
                            >
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                                <path d="M6 4.586L2.707 1.293a1 1 0 0 0-1.414 1.414L4.586 6 1.293 9.293a1 1 0 1 0 1.414 1.414L6 7.414l3.293 3.293a1 1 0 0 0 1.414-1.414L7.414 6l3.293-3.293a1 1 0 0 0-1.414-1.414L6 4.586z"/>
                              </svg>
                            </button>
                          </button>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Search Suggestions */}
                {suggestions.length > 0 && (
                  <>
                    <div className="suggestions-header">
                      <span className="suggestions-count">
                        {suggestions.length} suggestion{suggestions.length !== 1 ? 's' : ''}
                      </span>
                      {query.trim() && (
                        <button 
                          className="view-all-btn"
                          onClick={() => {
                            const sanitizedQuery = SecurityUtils.sanitizeSearchQuery(query);
                            if (sanitizedQuery) {
                              SearchHistoryManager.saveRecentSearch(sanitizedQuery);
                              onSearch(sanitizedQuery);
                              setShowSuggestionsList(false);
                            }
                          }}
                        >
                          View all results
                        </button>
                      )}
                    </div>
                    
                    <ul className="suggestions-list enhanced">
                      {suggestions.map((suggestion, index) => {
                        const adjustedIndex = showRecentSection && !query.trim() ? index + recentSearches.slice(0, 5).length : index;
                        return (
                          <motion.li 
                            key={suggestion.id} 
                            className="suggestion-item-wrapper"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.15 }}
                          >
                            <button
                              id={`suggestion-${adjustedIndex}`}
                              className={`suggestion-item enhanced ${adjustedIndex === activeSuggestionIndex ? 'suggestion-active' : ''}`}
                              onClick={() => handleSuggestionClick(suggestion)}
                              role="option"
                              aria-selected={adjustedIndex === activeSuggestionIndex}
                            >
                              <div className="suggestion-content">
                                <div className="suggestion-icon-wrapper">
                                  {suggestion.image ? (
                                    <img 
                                      src={suggestion.image} 
                                      alt="" 
                                      className="suggestion-image"
                                      loading="lazy"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                        const wrapper = target.parentElement;
                                        if (wrapper) {
                                          wrapper.innerHTML = getSuggestionIcon(suggestion.type).props.children || '';
                                        }
                                      }}
                                    />
                                  ) : (
                                    getSuggestionIcon(suggestion.type)
                                  )}
                                </div>
                                <div className="suggestion-text">
                                  <span className="suggestion-name">{suggestion.text}</span>
                                  <div className="suggestion-meta">
                                    <span className={`suggestion-type ${
                                      suggestion.metadata?.trending ? 'trending' : 
                                      suggestion.metadata?.recent ? 'recent' :
                                      suggestion.metadata?.popular ? 'popular' : ''
                                    }`}>
                                      {suggestion.metadata?.trending ? (
                                        <>
                                          🔥 Trending
                                          {suggestion.metadata?.trendDirection && (
                                            <span className={`trend-indicator ${suggestion.metadata.trendDirection}`}>
                                              {suggestion.metadata.trendDirection === 'up' ? '↗' : 
                                               suggestion.metadata.trendDirection === 'down' ? '↘' : '✨'}
                                              {suggestion.metadata?.trendChange && `${suggestion.metadata.trendChange}%`}
                                            </span>
                                          )}
                                        </>
                                      ) : suggestion.metadata?.recent ? (
                                        '🕒 Recent'
                                      ) : suggestion.metadata?.popular ? (
                                        '⭐ Popular'
                                      ) : suggestion.type === 'product' ? (
                                        'Product'
                                      ) : suggestion.type === 'category' ? (
                                        'Category'
                                      ) : (
                                        'Search'
                                      )}
                                    </span>
                                    {suggestion.metadata?.price && (
                                      <span className="suggestion-price">₹{suggestion.metadata.price.toLocaleString()}</span>
                                    )}
                                  </div>
                                </div>
                                {suggestion.type === 'product' && suggestion.metadata?.stock !== undefined && (
                                  <div className="suggestion-stock">
                                    {suggestion.metadata.stock > 10 ? (
                                      <span className="stock-good">In Stock</span>
                                    ) : suggestion.metadata.stock > 0 ? (
                                      <span className="stock-low">Only {suggestion.metadata.stock} left</span>
                                    ) : (
                                      <span className="stock-out">Out of Stock</span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </button>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </>
                )}
                
                {/* Trending Searches Section */}
                {!query.trim() && showTrending && trendingSearches.length > 0 && (!showRecentSearches || recentSearches.length === 0) && (
                  <div className="trending-section">
                    <h4 className="trending-title">
                      <span className="trending-icon">🔥</span>
                      Trending Searches
                    </h4>
                    <div className="trending-tags">
                      {trendingSearches.slice(0, 6).map((trend, index) => (
                        <button
                          key={trend.id}
                          className="trending-tag"
                          onClick={() => {
                            const sanitizedQuery = SecurityUtils.sanitizeSearchQuery(trend.query);
                            if (sanitizedQuery) {
                              setQuery(sanitizedQuery);
                              SearchHistoryManager.saveRecentSearch(sanitizedQuery);
                              onSearch(sanitizedQuery);
                              setShowSuggestionsList(false);
                            }
                          }}
                        >
                          <span className="trending-text">{trend.query}</span>
                          <span className={`trend-badge ${trend.trend}`}>
                            {trend.trend === 'up' ? '↗' : trend.trend === 'down' ? '↘' : '✨'}
                            {trend.change > 0 && `${trend.change}%`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* No Suggestions State */}
                {suggestions.length === 0 && query.trim() && !isLoading && !showRecentSection && (
                  <motion.div 
                    className="no-suggestions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="no-suggestions-content">
                      <span className="no-suggestions-icon">🔍</span>
                      <p>No suggestions found for "{query}"</p>
                      <div className="no-suggestions-actions">
                        <button 
                          className="search-anyway-btn"
                          onClick={() => {
                            const sanitizedQuery = SecurityUtils.sanitizeSearchQuery(query);
                            if (sanitizedQuery) {
                              SearchHistoryManager.saveRecentSearch(sanitizedQuery);
                              onSearch(sanitizedQuery);
                              setShowSuggestionsList(false);
                            }
                          }}
                        >
                          Search anyway
                        </button>
                        {trendingSearches.length > 0 && (
                          <div className="fallback-suggestions">
                            <span className="fallback-label">Try these instead:</span>
                            <div className="fallback-tags">
                              {trendingSearches.slice(0, 3).map((trend) => (
                                <button
                                  key={trend.id}
                                  className="fallback-tag"
                                  onClick={() => {
                                    const sanitizedQuery = SecurityUtils.sanitizeSearchQuery(trend.query);
                                    if (sanitizedQuery) {
                                      setQuery(sanitizedQuery);
                                      onSearch(sanitizedQuery);
                                      setShowSuggestionsList(false);
                                    }
                                  }}
                                >
                                  {trend.query}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default SearchBar;