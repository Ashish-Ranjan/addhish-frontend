import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';

interface UserPreferences {
  // Shopping Preferences
  preferredCategories: string[];
  preferredBrands: string[];
  priceRange: { min: number; max: number };
  sizePreferences: { [category: string]: string[] };
  colorPreferences: string[];
  
  // Behavioral Patterns
  shoppingTimes: {
    morning: number; // 0-1 score
    afternoon: number;
    evening: number;
    night: number;
  };
  deviceUsage: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
  
  // Purchase Patterns
  averageOrderValue: number;
  purchaseFrequency: 'daily' | 'weekly' | 'monthly' | 'occasional';
  seasonalPreferences: {
    spring: number;
    summer: number;
    autumn: number;
    winter: number;
  };
  
  // Content Preferences
  preferredImageStyle: 'minimal' | 'detailed' | 'lifestyle';
  contentLanguage: 'en' | 'hi' | 'mixed';
  reviewImportance: number; // 0-1 score
  
  // Marketing Preferences
  discountSensitivity: number; // 0-1 score
  brandLoyalty: number; // 0-1 score
  impulsePurchaseTendency: number; // 0-1 score
}

interface RecommendationConfig {
  algorithm: 'collaborative' | 'content' | 'hybrid' | 'trending';
  confidence: number; // 0-1
  context: 'homepage' | 'product_page' | 'cart' | 'search' | 'category';
  maxResults: number;
  diversityFactor: number; // 0-1, higher = more diverse recommendations
  freshnessFactor: number; // 0-1, higher = more recent items preferred
}

interface PersonalizedProduct extends Product {
  recommendationScore: number;
  reasons: Array<{
    type: 'viewed_similar' | 'bought_together' | 'trending' | 'price_match' | 'brand_affinity' | 'category_interest';
    weight: number;
    explanation: string;
  }>;
  confidence: number;
  context: string;
}

interface UserSegment {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  targetingRules: {
    demographics: any;
    behavior: any;
    preferences: any;
  };
}

interface PersonalizationState {
  // User Profiling
  preferences: UserPreferences;
  userSegment: UserSegment | null;
  behaviorScore: {
    engagement: number; // Page views, time spent
    conversion: number; // Purchase rate
    loyalty: number; // Return customer behavior
    advocacy: number; // Reviews, referrals
  };
  
  // Recommendations
  recommendations: {
    homepage: PersonalizedProduct[];
    relatedProducts: PersonalizedProduct[];
    crossSell: PersonalizedProduct[];
    upSell: PersonalizedProduct[];
    recentlyViewed: PersonalizedProduct[];
    trending: PersonalizedProduct[];
    seasonal: PersonalizedProduct[];
  };
  
  // Content Personalization
  personalizedContent: {
    heroImages: string[];
    categoryOrder: string[];
    promotionalBanners: Array<{
      id: string;
      imageUrl: string;
      title: string;
      subtitle: string;
      ctaText: string;
      targetUrl: string;
      relevanceScore: number;
    }>;
  };
  
  // A/B Testing
  activeExperiments: Array<{
    id: string;
    name: string;
    variant: string;
    startDate: string;
    endDate: string;
    parameters: any;
  }>;
  
  // Machine Learning Insights
  predictedActions: {
    nextPurchase: {
      category: string;
      timeframe: string; // 'within_week', 'within_month'
      confidence: number;
      products: string[];
    } | null;
    churnRisk: {
      score: number; // 0-1
      factors: string[];
      retention_strategies: string[];
    } | null;
    lifetimeValue: {
      predicted: number;
      confidence: number;
      timeline: string;
    } | null;
  };
  
  // Personalization Performance
  metrics: {
    ctr: number; // Click-through rate on recommendations
    conversionRate: number;
    engagementScore: number;
    satisfactionScore: number;
    lastUpdated: string;
  };
  
  // Configuration
  config: RecommendationConfig;
  isEnabled: boolean;
  privacySettings: {
    allowBehaviorTracking: boolean;
    allowPurchaseHistory: boolean;
    allowCrossSiteTracking: boolean;
    allowEmailPersonalization: boolean;
  };
  
  // State Management
  isLoading: boolean;
  error: string | null;
  lastSyncAt: string | null;
}

const defaultPreferences: UserPreferences = {
  preferredCategories: [],
  preferredBrands: [],
  priceRange: { min: 0, max: 10000 },
  sizePreferences: {},
  colorPreferences: [],
  shoppingTimes: {
    morning: 0.2,
    afternoon: 0.3,
    evening: 0.4,
    night: 0.1,
  },
  deviceUsage: {
    mobile: 0.6,
    tablet: 0.2,
    desktop: 0.2,
  },
  averageOrderValue: 0,
  purchaseFrequency: 'monthly',
  seasonalPreferences: {
    spring: 0.25,
    summer: 0.25,
    autumn: 0.25,
    winter: 0.25,
  },
  preferredImageStyle: 'detailed',
  contentLanguage: 'en',
  reviewImportance: 0.7,
  discountSensitivity: 0.5,
  brandLoyalty: 0.5,
  impulsePurchaseTendency: 0.3,
};

const defaultConfig: RecommendationConfig = {
  algorithm: 'hybrid',
  confidence: 0.7,
  context: 'homepage',
  maxResults: 10,
  diversityFactor: 0.3,
  freshnessFactor: 0.2,
};

const initialState: PersonalizationState = {
  preferences: defaultPreferences,
  userSegment: null,
  behaviorScore: {
    engagement: 0,
    conversion: 0,
    loyalty: 0,
    advocacy: 0,
  },
  recommendations: {
    homepage: [],
    relatedProducts: [],
    crossSell: [],
    upSell: [],
    recentlyViewed: [],
    trending: [],
    seasonal: [],
  },
  personalizedContent: {
    heroImages: [],
    categoryOrder: [],
    promotionalBanners: [],
  },
  activeExperiments: [],
  predictedActions: {
    nextPurchase: null,
    churnRisk: null,
    lifetimeValue: null,
  },
  metrics: {
    ctr: 0,
    conversionRate: 0,
    engagementScore: 0,
    satisfactionScore: 0,
    lastUpdated: new Date().toISOString(),
  },
  config: defaultConfig,
  isEnabled: true,
  privacySettings: {
    allowBehaviorTracking: true,
    allowPurchaseHistory: true,
    allowCrossSiteTracking: false,
    allowEmailPersonalization: true,
  },
  isLoading: false,
  error: null,
  lastSyncAt: null,
};

const personalizationSlice = createSlice({
  name: 'personalization',
  initialState,
  reducers: {
    // Preferences Management
    updatePreferences: (state, action: PayloadAction<Partial<UserPreferences>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    addPreferredCategory: (state, action: PayloadAction<string>) => {
      const category = action.payload;
      if (!state.preferences.preferredCategories.includes(category)) {
        state.preferences.preferredCategories.push(category);
      }
    },

    removePreferredCategory: (state, action: PayloadAction<string>) => {
      state.preferences.preferredCategories = state.preferences.preferredCategories.filter(
        cat => cat !== action.payload
      );
    },

    addPreferredBrand: (state, action: PayloadAction<string>) => {
      const brand = action.payload;
      if (!state.preferences.preferredBrands.includes(brand)) {
        state.preferences.preferredBrands.push(brand);
      }
    },

    removePreferredBrand: (state, action: PayloadAction<string>) => {
      state.preferences.preferredBrands = state.preferences.preferredBrands.filter(
        brand => brand !== action.payload
      );
    },

    updatePriceRange: (state, action: PayloadAction<{ min: number; max: number }>) => {
      state.preferences.priceRange = action.payload;
    },

    // User Behavior Tracking
    updateBehaviorScore: (state, action: PayloadAction<Partial<PersonalizationState['behaviorScore']>>) => {
      state.behaviorScore = { ...state.behaviorScore, ...action.payload };
    },

    trackInteraction: (state, action: PayloadAction<{
      type: 'view' | 'click' | 'purchase' | 'wishlist' | 'share';
      productId: string;
      category: string;
      brand: string;
      context: string;
    }>) => {
      const { type, category, brand } = action.payload;
      
      // Update category preferences based on interaction
      if (type === 'view' || type === 'click') {
        const categoryIndex = state.preferences.preferredCategories.indexOf(category);
        if (categoryIndex === -1) {
          state.preferences.preferredCategories.push(category);
        }
      }
      
      // Update brand preferences
      if (type === 'purchase' || type === 'wishlist') {
        const brandIndex = state.preferences.preferredBrands.indexOf(brand);
        if (brandIndex === -1) {
          state.preferences.preferredBrands.push(brand);
        }
      }
    },

    // Recommendations Management
    setRecommendations: (state, action: PayloadAction<{
      type: keyof PersonalizationState['recommendations'];
      products: PersonalizedProduct[];
    }>) => {
      const { type, products } = action.payload;
      state.recommendations[type] = products;
    },

    addRecommendation: (state, action: PayloadAction<{
      type: keyof PersonalizationState['recommendations'];
      product: PersonalizedProduct;
    }>) => {
      const { type, product } = action.payload;
      const existing = state.recommendations[type].find(p => p.id === product.id);
      if (!existing) {
        state.recommendations[type].push(product);
      }
    },

    removeRecommendation: (state, action: PayloadAction<{
      type: keyof PersonalizationState['recommendations'];
      productId: string;
    }>) => {
      const { type, productId } = action.payload;
      state.recommendations[type] = state.recommendations[type].filter(
        p => p.id !== productId
      );
    },

    // User Segmentation
    setUserSegment: (state, action: PayloadAction<UserSegment>) => {
      state.userSegment = action.payload;
    },

    // Personalized Content
    setPersonalizedContent: (state, action: PayloadAction<Partial<PersonalizationState['personalizedContent']>>) => {
      state.personalizedContent = { ...state.personalizedContent, ...action.payload };
    },

    // A/B Testing
    enrollInExperiment: (state, action: PayloadAction<PersonalizationState['activeExperiments'][0]>) => {
      const experiment = action.payload;
      const existing = state.activeExperiments.find(exp => exp.id === experiment.id);
      if (!existing) {
        state.activeExperiments.push(experiment);
      }
    },

    exitExperiment: (state, action: PayloadAction<string>) => {
      state.activeExperiments = state.activeExperiments.filter(
        exp => exp.id !== action.payload
      );
    },

    // ML Predictions
    setPredictedActions: (state, action: PayloadAction<Partial<PersonalizationState['predictedActions']>>) => {
      state.predictedActions = { ...state.predictedActions, ...action.payload };
    },

    // Configuration
    updateConfig: (state, action: PayloadAction<Partial<RecommendationConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    enablePersonalization: (state) => {
      state.isEnabled = true;
    },

    disablePersonalization: (state) => {
      state.isEnabled = false;
    },

    updatePrivacySettings: (state, action: PayloadAction<Partial<PersonalizationState['privacySettings']>>) => {
      state.privacySettings = { ...state.privacySettings, ...action.payload };
    },

    // Metrics
    updateMetrics: (state, action: PayloadAction<Partial<PersonalizationState['metrics']>>) => {
      state.metrics = {
        ...state.metrics,
        ...action.payload,
        lastUpdated: new Date().toISOString(),
      };
    },

    // State Management
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    syncSuccess: (state, action: PayloadAction<Partial<PersonalizationState>>) => {
      Object.assign(state, action.payload);
      state.lastSyncAt = new Date().toISOString();
      state.isLoading = false;
      state.error = null;
    },

    // Feedback Learning
    provideFeedback: (state, action: PayloadAction<{
      recommendationId: string;
      feedback: 'like' | 'dislike' | 'not_interested' | 'purchased';
      reason?: string;
    }>) => {
      const { feedback } = action.payload;
      
      // Update metrics based on feedback
      if (feedback === 'like' || feedback === 'purchased') {
        state.metrics.satisfactionScore = Math.min(1, state.metrics.satisfactionScore + 0.01);
      } else if (feedback === 'dislike') {
        state.metrics.satisfactionScore = Math.max(0, state.metrics.satisfactionScore - 0.01);
      }
    },

    // Reset personalization data
    resetPersonalization: (state) => {
      state.preferences = defaultPreferences;
      state.recommendations = {
        homepage: [],
        relatedProducts: [],
        crossSell: [],
        upSell: [],
        recentlyViewed: [],
        trending: [],
        seasonal: [],
      };
      state.behaviorScore = {
        engagement: 0,
        conversion: 0,
        loyalty: 0,
        advocacy: 0,
      };
      state.userSegment = null;
      state.predictedActions = {
        nextPurchase: null,
        churnRisk: null,
        lifetimeValue: null,
      };
    },
  },
});

export const {
  updatePreferences,
  addPreferredCategory,
  removePreferredCategory,
  addPreferredBrand,
  removePreferredBrand,
  updatePriceRange,
  updateBehaviorScore,
  trackInteraction,
  setRecommendations,
  addRecommendation,
  removeRecommendation,
  setUserSegment,
  setPersonalizedContent,
  enrollInExperiment,
  exitExperiment,
  setPredictedActions,
  updateConfig,
  enablePersonalization,
  disablePersonalization,
  updatePrivacySettings,
  updateMetrics,
  setLoading,
  setError,
  syncSuccess,
  provideFeedback,
  resetPersonalization,
} = personalizationSlice.actions;

export default personalizationSlice.reducer;

// Async Thunks
export const fetchRecommendations = (context: string, productId?: string) => 
  async (dispatch: any, getState: any) => {
    dispatch(setLoading(true));
    
    try {
      const { personalization, user } = getState();
      
      const response = await fetch('/api/personalization/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': user.token ? `Bearer ${user.token}` : '',
        },
        body: JSON.stringify({
          context,
          productId,
          preferences: personalization.preferences,
          config: personalization.config,
          userId: user.currentUser?.id,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Update different types of recommendations based on context
        Object.entries(data.recommendations).forEach(([type, products]) => {
          dispatch(setRecommendations({
            type: type as keyof PersonalizationState['recommendations'],
            products: products as PersonalizedProduct[],
          }));
        });
        
        // Update user segment if provided
        if (data.userSegment) {
          dispatch(setUserSegment(data.userSegment));
        }
        
        // Update predictions if provided
        if (data.predictions) {
          dispatch(setPredictedActions(data.predictions));
        }
      } else {
        const errorData = await response.json();
        dispatch(setError(errorData.message || 'Failed to fetch recommendations'));
      }
    } catch (error) {
      dispatch(setError('Network error occurred'));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const syncPersonalizationData = () => async (dispatch: any, getState: any) => {
  dispatch(setLoading(true));
  
  try {
    const { personalization, user } = getState();
    
    const response = await fetch('/api/personalization/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': user.token ? `Bearer ${user.token}` : '',
      },
      body: JSON.stringify({
        preferences: personalization.preferences,
        behaviorScore: personalization.behaviorScore,
        privacySettings: personalization.privacySettings,
        userId: user.currentUser?.id,
      }),
    });

    if (response.ok) {
      const updatedData = await response.json();
      dispatch(syncSuccess(updatedData));
    } else {
      const errorData = await response.json();
      dispatch(setError(errorData.message || 'Sync failed'));
    }
  } catch (error) {
    dispatch(setError('Network error occurred'));
  }
};

export const trackUserInteraction = (interaction: {
  type: 'view' | 'click' | 'purchase' | 'wishlist' | 'share';
  productId: string;
  category: string;
  brand: string;
  context: string;
}) => async (dispatch: any, getState: any) => {
  // Dispatch local action immediately for responsiveness
  dispatch(trackInteraction(interaction));
  
  // Send to analytics service
  try {
    const { user } = getState();
    
    await fetch('/api/analytics/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': user.token ? `Bearer ${user.token}` : '',
      },
      body: JSON.stringify({
        ...interaction,
        userId: user.currentUser?.id,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (error) {
    console.error('Failed to track interaction:', error);
  }
};