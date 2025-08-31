import { RecentSearch, TrendingSearch } from '../types';

export class SearchHistoryManager {
  private static readonly MAX_RECENT_SEARCHES = 10;
  private static readonly RECENT_SEARCHES_KEY = 'addhish_recent_searches';
  private static readonly TRENDING_SEARCHES_KEY = 'addhish_trending_searches';
  private static readonly SEARCH_STATS_KEY = 'addhish_search_stats';

  /**
   * Save a search query to recent searches
   */
  public static saveRecentSearch(query: string, resultCount: number = 0): void {
    try {
      if (!query || query.trim().length === 0) return;

      const trimmedQuery = query.trim().toLowerCase();
      const recentSearches = this.getRecentSearches();
      
      // Remove existing entry if present
      const filteredSearches = recentSearches.filter(search => 
        search.query.toLowerCase() !== trimmedQuery
      );

      // Add new search at the beginning
      const newSearch: RecentSearch = {
        id: this.generateId(),
        query: query.trim(),
        timestamp: new Date(),
        resultCount
      };

      const updatedSearches = [newSearch, ...filteredSearches]
        .slice(0, this.MAX_RECENT_SEARCHES);

      localStorage.setItem(this.RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches));
      
      // Update search statistics
      this.updateSearchStats(trimmedQuery);
    } catch (error) {
      console.warn('Failed to save recent search:', error);
    }
  }

  /**
   * Get recent searches from localStorage
   */
  public static getRecentSearches(): RecentSearch[] {
    try {
      const stored = localStorage.getItem(this.RECENT_SEARCHES_KEY);
      if (!stored) return [];

      const searches = JSON.parse(stored) as RecentSearch[];
      
      // Convert timestamp strings back to Date objects
      return searches.map(search => ({
        ...search,
        timestamp: new Date(search.timestamp)
      }));
    } catch (error) {
      console.warn('Failed to get recent searches:', error);
      return [];
    }
  }

  /**
   * Clear all recent searches
   */
  public static clearRecentSearches(): void {
    try {
      localStorage.removeItem(this.RECENT_SEARCHES_KEY);
    } catch (error) {
      console.warn('Failed to clear recent searches:', error);
    }
  }

  /**
   * Remove a specific recent search
   */
  public static removeRecentSearch(searchId: string): void {
    try {
      const recentSearches = this.getRecentSearches();
      const updatedSearches = recentSearches.filter(search => search.id !== searchId);
      localStorage.setItem(this.RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches));
    } catch (error) {
      console.warn('Failed to remove recent search:', error);
    }
  }

  /**
   * Get trending searches based on recent search patterns
   */
  public static getTrendingSearches(): TrendingSearch[] {
    try {
      const stored = localStorage.getItem(this.TRENDING_SEARCHES_KEY);
      if (stored) {
        const trending = JSON.parse(stored) as TrendingSearch[];
        return trending;
      }

      // Generate trending based on recent searches and mock data
      return this.generateTrendingFromStats();
    } catch (error) {
      console.warn('Failed to get trending searches:', error);
      return this.getMockTrendingSearches();
    }
  }

  /**
   * Update search statistics for trending calculation
   */
  private static updateSearchStats(query: string): void {
    try {
      const stats = this.getSearchStats();
      const today = new Date().toDateString();
      
      if (!stats[today]) {
        stats[today] = {};
      }
      
      stats[today][query] = (stats[today][query] || 0) + 1;
      
      // Keep only last 7 days of stats
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      Object.keys(stats).forEach(date => {
        if (new Date(date) < sevenDaysAgo) {
          delete stats[date];
        }
      });
      
      localStorage.setItem(this.SEARCH_STATS_KEY, JSON.stringify(stats));
    } catch (error) {
      console.warn('Failed to update search stats:', error);
    }
  }

  /**
   * Get search statistics
   */
  private static getSearchStats(): Record<string, Record<string, number>> {
    try {
      const stored = localStorage.getItem(this.SEARCH_STATS_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.warn('Failed to get search stats:', error);
      return {};
    }
  }

  /**
   * Generate trending searches from statistics
   */
  private static generateTrendingFromStats(): TrendingSearch[] {
    try {
      const stats = this.getSearchStats();
      const queryTotals: Record<string, number> = {};
      const queryTrends: Record<string, { yesterday: number; today: number }> = {};
      
      const today = new Date().toDateString();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();
      
      // Calculate totals and trends
      Object.entries(stats).forEach(([date, queries]) => {
        Object.entries(queries).forEach(([query, count]) => {
          queryTotals[query] = (queryTotals[query] || 0) + count;
          
          if (date === today) {
            queryTrends[query] = { ...queryTrends[query], today: count };
          } else if (date === yesterdayStr) {
            queryTrends[query] = { ...queryTrends[query], yesterday: count };
          }
        });
      });
      
      // Generate trending searches
      const trending: TrendingSearch[] = Object.entries(queryTotals)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 8)
        .map(([query, total]) => {
          const trend = queryTrends[query];
          const todayCount = trend?.today || 0;
          const yesterdayCount = trend?.yesterday || 0;
          
          let trendDirection: 'up' | 'down' | 'new' = 'new';
          let change = 0;
          
          if (yesterdayCount > 0) {
            change = Math.round(((todayCount - yesterdayCount) / yesterdayCount) * 100);
            trendDirection = change > 0 ? 'up' : change < 0 ? 'down' : 'new';
          } else if (todayCount > 0) {
            trendDirection = 'new';
            change = 100;
          }
          
          return {
            id: this.generateId(),
            query,
            trend: trendDirection,
            change: Math.abs(change)
          };
        });
      
      // If we don't have enough user-generated trending, add mock data
      if (trending.length < 5) {
        const mockTrending = this.getMockTrendingSearches();
        const userQueries = new Set(trending.map(t => t.query.toLowerCase()));
        
        mockTrending.forEach(mock => {
          if (trending.length < 8 && !userQueries.has(mock.query.toLowerCase())) {
            trending.push(mock);
          }
        });
      }
      
      return trending;
    } catch (error) {
      console.warn('Failed to generate trending from stats:', error);
      return this.getMockTrendingSearches();
    }
  }

  /**
   * Get mock trending searches as fallback
   */
  private static getMockTrendingSearches(): TrendingSearch[] {
    const mockTrending = [
      { query: 'iPhone 15', trend: 'up' as const, change: 25 },
      { query: 'Wireless headphones', trend: 'up' as const, change: 15 },
      { query: 'Gaming laptop', trend: 'new' as const, change: 100 },
      { query: 'Smart watch', trend: 'up' as const, change: 35 },
      { query: 'Bluetooth speaker', trend: 'down' as const, change: 5 },
      { query: 'MacBook Pro', trend: 'up' as const, change: 20 },
      { query: 'Air purifier', trend: 'new' as const, change: 100 },
      { query: 'Fitness tracker', trend: 'up' as const, change: 10 }
    ];
    
    return mockTrending.map(item => ({
      id: this.generateId(),
      ...item
    }));
  }

  /**
   * Get popular searches based on frequency
   */
  public static getPopularSearches(limit: number = 5): string[] {
    try {
      const stats = this.getSearchStats();
      const queryTotals: Record<string, number> = {};
      
      Object.values(stats).forEach(queries => {
        Object.entries(queries).forEach(([query, count]) => {
          queryTotals[query] = (queryTotals[query] || 0) + count;
        });
      });
      
      return Object.entries(queryTotals)
        .sort(([, a], [, b]) => b - a)
        .slice(0, limit)
        .map(([query]) => query);
    } catch (error) {
      console.warn('Failed to get popular searches:', error);
      return ['iPhone', 'laptop', 'headphones', 'watch', 'phone'];
    }
  }

  /**
   * Search in recent searches
   */
  public static searchRecentSearches(query: string): RecentSearch[] {
    const recentSearches = this.getRecentSearches();
    const lowerQuery = query.toLowerCase();
    
    return recentSearches.filter(search =>
      search.query.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Check if storage is available
   */
  public static isStorageAvailable(): boolean {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, 'test');
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Generate unique ID
   */
  private static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * Get search suggestions combining recent and trending
   */
  public static getSearchSuggestions(query: string): { recent: RecentSearch[]; trending: string[] } {
    const recent = query ? this.searchRecentSearches(query) : this.getRecentSearches().slice(0, 3);
    const trending = this.getTrendingSearches().slice(0, 5).map(t => t.query);
    
    return { recent, trending };
  }

  /**
   * Clear all search data
   */
  public static clearAllData(): void {
    try {
      localStorage.removeItem(this.RECENT_SEARCHES_KEY);
      localStorage.removeItem(this.TRENDING_SEARCHES_KEY);
      localStorage.removeItem(this.SEARCH_STATS_KEY);
    } catch (error) {
      console.warn('Failed to clear search data:', error);
    }
  }
}