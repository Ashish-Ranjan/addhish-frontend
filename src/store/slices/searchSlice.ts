import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, Category, SearchFilters } from '../../types';

interface SearchSuggestion {
  id: string;
  text: string;
  type: 'product' | 'category' | 'search' | 'brand';
  score: number;
  metadata?: any;
}

interface SearchResult {
  query: string;
  products: Product[];
  categories: Category[];
  totalResults: number;
  totalPages: number;
  currentPage: number;
  filters: SearchFilters;
  sortBy: string;
  searchTime: number; // in milliseconds
  didYouMean?: string;
  relatedQueries: string[];
  facets: {
    categories: Array<{ name: string; count: number; id: string }>;
    brands: Array<{ name: string; count: number }>;
    priceRanges: Array<{ min: number; max: number; count: number }>;
    ratings: Array<{ rating: number; count: number }>;
    availability: Array<{ type: 'in_stock' | 'out_of_stock' | 'pre_order'; count: number }>;
  };
}

interface RecentSearch {
  query: string;
  timestamp: string;
  resultsCount: number;
  filters?: SearchFilters;
}

interface TrendingSearch {
  query: string;
  trendScore: number;
  category?: string;
}

interface SearchState {
  // Current search
  currentQuery: string;
  currentResults: SearchResult | null;
  isSearching: boolean;
  searchError: string | null;
  
  // Suggestions
  suggestions: SearchSuggestion[];
  showSuggestions: boolean;
  isFetchingSuggestions: boolean;
  
  // Search History
  recentSearches: RecentSearch[];
  popularSearches: TrendingSearch[];
  
  // Auto-complete
  autoCompleteEnabled: boolean;
  typoTolerance: boolean;
  
  // Voice Search
  isVoiceSearchEnabled: boolean;
  isListening: boolean;
  voiceSearchResults: string[];
  
  // Visual Search
  isVisualSearchEnabled: boolean;
  visualSearchResults: Product[];
  
  // Search Preferences
  preferences: {
    defaultSortBy: 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
    resultsPerPage: 12 | 24 | 48;
    enableInstantSearch: boolean;
    saveSearchHistory: boolean;
    enableSearchSuggestions: boolean;
  };
  
  // Advanced Features
  searchIntent: 'product' | 'category' | 'brand' | 'comparison' | 'unknown';
  searchContext: {
    source: 'header' | 'category_page' | 'home' | 'voice' | 'visual';
    referrer?: string;
    sessionId: string;
  } | null;
  
  // Performance metrics
  searchMetrics: {
    averageResponseTime: number;
    totalSearches: number;
    searchSuccessRate: number; // Percentage of searches that led to product views/purchases
    lastOptimized: string | null;
  };
}

const initialState: SearchState = {
  currentQuery: '',
  currentResults: null,
  isSearching: false,
  searchError: null,
  suggestions: [],
  showSuggestions: false,
  isFetchingSuggestions: false,
  recentSearches: [],
  popularSearches: [],
  autoCompleteEnabled: true,
  typoTolerance: true,
  isVoiceSearchEnabled: false,
  isListening: false,
  voiceSearchResults: [],
  isVisualSearchEnabled: false,
  visualSearchResults: [],
  preferences: {
    defaultSortBy: 'relevance',
    resultsPerPage: 24,
    enableInstantSearch: true,
    saveSearchHistory: true,
    enableSearchSuggestions: true,
  },
  searchIntent: 'unknown',
  searchContext: null,
  searchMetrics: {
    averageResponseTime: 0,
    totalSearches: 0,
    searchSuccessRate: 0,
    lastOptimized: null,
  },
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    // Search Query Management
    setQuery: (state, action: PayloadAction<string>) => {
      state.currentQuery = action.payload;
    },

    clearQuery: (state) => {
      state.currentQuery = '';
      state.currentResults = null;
      state.suggestions = [];
      state.showSuggestions = false;
    },

    // Search Execution
    searchStart: (state, action: PayloadAction<{ query: string; context?: any }>) => {
      const { query, context } = action.payload;
      state.isSearching = true;
      state.searchError = null;
      state.currentQuery = query;
      state.searchContext = context || null;
      
      // Add to search history if enabled
      if (state.preferences.saveSearchHistory) {
        const existingIndex = state.recentSearches.findIndex(s => s.query === query);
        if (existingIndex >= 0) {
          state.recentSearches.splice(existingIndex, 1);
        }
        state.recentSearches.unshift({
          query,
          timestamp: new Date().toISOString(),
          resultsCount: 0,
        });
        // Keep only last 50 searches
        state.recentSearches = state.recentSearches.slice(0, 50);
      }
    },

    searchSuccess: (state, action: PayloadAction<SearchResult>) => {
      const results = action.payload;
      state.isSearching = false;
      state.currentResults = results;
      state.showSuggestions = false;
      
      // Update recent search with results count
      if (state.recentSearches.length > 0) {
        state.recentSearches[0].resultsCount = results.totalResults;
      }
      
      // Update metrics
      state.searchMetrics.totalSearches += 1;
      state.searchMetrics.averageResponseTime = 
        ((state.searchMetrics.averageResponseTime * (state.searchMetrics.totalSearches - 1)) + 
         results.searchTime) / state.searchMetrics.totalSearches;
    },

    searchFailure: (state, action: PayloadAction<string>) => {
      state.isSearching = false;
      state.searchError = action.payload;
      state.currentResults = null;
    },

    // Suggestions Management
    setSuggestions: (state, action: PayloadAction<SearchSuggestion[]>) => {
      state.suggestions = action.payload;
    },

    showSuggestions: (state, action: PayloadAction<boolean>) => {
      state.showSuggestions = action.payload;
    },

    fetchSuggestionsStart: (state) => {
      state.isFetchingSuggestions = true;
    },

    fetchSuggestionsSuccess: (state, action: PayloadAction<SearchSuggestion[]>) => {
      state.suggestions = action.payload;
      state.isFetchingSuggestions = false;
      state.showSuggestions = true;
    },

    fetchSuggestionsFailure: (state) => {
      state.isFetchingSuggestions = false;
    },

    // Popular/Trending Searches
    setPopularSearches: (state, action: PayloadAction<TrendingSearch[]>) => {
      state.popularSearches = action.payload;
    },

    // Voice Search
    enableVoiceSearch: (state) => {
      state.isVoiceSearchEnabled = true;
    },

    disableVoiceSearch: (state) => {
      state.isVoiceSearchEnabled = false;
    },

    startListening: (state) => {
      state.isListening = true;
    },

    stopListening: (state) => {
      state.isListening = false;
    },

    voiceSearchResults: (state, action: PayloadAction<string[]>) => {
      state.voiceSearchResults = action.payload;
    },

    // Visual Search
    enableVisualSearch: (state) => {
      state.isVisualSearchEnabled = true;
    },

    visualSearchSuccess: (state, action: PayloadAction<Product[]>) => {
      state.visualSearchResults = action.payload;
    },

    // Search Filters
    updateFilters: (state, action: PayloadAction<Partial<SearchFilters>>) => {
      if (state.currentResults) {
        state.currentResults.filters = {
          ...state.currentResults.filters,
          ...action.payload,
        };
      }
    },

    clearFilters: (state) => {
      if (state.currentResults) {
        state.currentResults.filters = {};
      }
    },

    // Sort Management
    updateSort: (state, action: PayloadAction<string>) => {
      if (state.currentResults) {
        state.currentResults.sortBy = action.payload;
      }
    },

    // Search Preferences
    updatePreferences: (state, action: PayloadAction<Partial<SearchState['preferences']>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    // Search Intent Detection
    setSearchIntent: (state, action: PayloadAction<SearchState['searchIntent']>) => {
      state.searchIntent = action.payload;
    },

    // Recent Searches Management
    clearRecentSearches: (state) => {
      state.recentSearches = [];
    },

    removeFromRecentSearches: (state, action: PayloadAction<string>) => {
      state.recentSearches = state.recentSearches.filter(
        search => search.query !== action.payload
      );
    },

    // Search Analytics
    trackSearchSuccess: (state, action: PayloadAction<{ query: string; resultInteracted: boolean }>) => {
      const { resultInteracted } = action.payload;
      if (resultInteracted) {
        const totalSearches = state.searchMetrics.totalSearches;
        const currentSuccessRate = state.searchMetrics.searchSuccessRate;
        state.searchMetrics.searchSuccessRate = 
          ((currentSuccessRate * totalSearches) + 1) / (totalSearches + 1);
      }
    },

    // Pagination
    setCurrentPage: (state, action: PayloadAction<number>) => {
      if (state.currentResults) {
        state.currentResults.currentPage = action.payload;
      }
    },
  },
});

export const {
  setQuery,
  clearQuery,
  searchStart,
  searchSuccess,
  searchFailure,
  setSuggestions,
  showSuggestions,
  fetchSuggestionsStart,
  fetchSuggestionsSuccess,
  fetchSuggestionsFailure,
  setPopularSearches,
  enableVoiceSearch,
  disableVoiceSearch,
  startListening,
  stopListening,
  voiceSearchResults,
  enableVisualSearch,
  visualSearchSuccess,
  updateFilters,
  clearFilters,
  updateSort,
  updatePreferences,
  setSearchIntent,
  clearRecentSearches,
  removeFromRecentSearches,
  trackSearchSuccess,
  setCurrentPage,
} = searchSlice.actions;

export default searchSlice.reducer;

// Async Thunks
export const performSearch = (query: string, options?: { 
  filters?: SearchFilters; 
  sortBy?: string; 
  page?: number; 
  context?: any;
}) => async (dispatch: any, getState: any) => {
  const startTime = Date.now();
  
  dispatch(searchStart({ query, context: options?.context }));
  
  try {
    const { filters = {}, sortBy = 'relevance', page = 1 } = options || {};
    
    const response = await fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        filters,
        sortBy,
        page,
        limit: getState().search.preferences.resultsPerPage,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const searchTime = Date.now() - startTime;
      
      dispatch(searchSuccess({
        ...data,
        query,
        searchTime,
      }));
    } else {
      const errorData = await response.json();
      dispatch(searchFailure(errorData.message || 'Search failed'));
    }
  } catch (error) {
    dispatch(searchFailure('Network error occurred'));
  }
};

export const fetchSuggestions = (query: string) => async (dispatch: any) => {
  if (!query.trim()) {
    dispatch(setSuggestions([]));
    return;
  }

  dispatch(fetchSuggestionsStart());
  
  try {
    const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(query)}`);
    
    if (response.ok) {
      const suggestions = await response.json();
      dispatch(fetchSuggestionsSuccess(suggestions));
    } else {
      dispatch(fetchSuggestionsFailure());
    }
  } catch (error) {
    console.error('Failed to fetch suggestions:', error);
    dispatch(fetchSuggestionsFailure());
  }
};

export const performVisualSearch = (imageFile: File) => async (dispatch: any) => {
  try {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await fetch('/api/search/visual', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      const results = await response.json();
      dispatch(visualSearchSuccess(results.products || []));
    } else {
      console.error('Visual search failed');
    }
  } catch (error) {
    console.error('Visual search error:', error);
  }
};

export const fetchPopularSearches = () => async (dispatch: any) => {
  try {
    const response = await fetch('/api/search/trending');
    
    if (response.ok) {
      const popularSearches = await response.json();
      dispatch(setPopularSearches(popularSearches));
    }
  } catch (error) {
    console.error('Failed to fetch popular searches:', error);
  }
};