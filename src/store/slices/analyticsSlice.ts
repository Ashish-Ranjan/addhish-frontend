import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AnalyticsEvent {
  id: string;
  type: 'page_view' | 'product_view' | 'add_to_cart' | 'purchase' | 'search' | 'click' | 'scroll' | 'form_submit' | 'error' | 'custom';
  category: string;
  action: string;
  label?: string;
  value?: number;
  timestamp: string;
  sessionId: string;
  userId?: string;
  metadata?: {
    productId?: string;
    categoryId?: string;
    searchQuery?: string;
    pageUrl?: string;
    referrer?: string;
    deviceType?: 'mobile' | 'tablet' | 'desktop';
    browserInfo?: {
      name: string;
      version: string;
      userAgent: string;
    };
    screenSize?: {
      width: number;
      height: number;
    };
    scrollDepth?: number;
    timeOnPage?: number;
    clickPosition?: { x: number; y: number };
    formData?: Record<string, any>;
    errorInfo?: {
      message: string;
      stack: string;
      componentStack: string;
    };
    [key: string]: any;
  };
}

interface ConversionFunnel {
  step: string;
  users: number;
  completions: number;
  conversionRate: number;
  averageTimeSpent: number;
  dropOffReasons: string[];
}

interface UserJourney {
  sessionId: string;
  userId?: string;
  startTime: string;
  endTime?: string;
  events: AnalyticsEvent[];
  totalDuration: number;
  pageViews: number;
  interactions: number;
  conversions: number;
  bounceRate: boolean;
  source: string;
  medium: string;
  campaign?: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  exitPage: string;
  landingPage: string;
}

interface PerformanceMetrics {
  // Core Web Vitals
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  cls: number; // Cumulative Layout Shift
  fid: number; // First Input Delay
  ttfb: number; // Time to First Byte
  
  // Custom Performance Metrics
  timeToInteractive: number;
  firstMeaningfulPaint: number;
  speedIndex: number;
  
  // Resource Loading
  dnsLookupTime: number;
  connectionTime: number;
  requestTime: number;
  responseTime: number;
  domLoadTime: number;
  
  // JavaScript Performance
  jsHeapSizeUsed: number;
  jsHeapSizeTotal: number;
  jsHeapSizeLimit: number;
  
  // Bundle Analysis
  bundleSize: number;
  chunksLoaded: number;
  loadingTime: number;
  
  timestamp: string;
  pageUrl: string;
  userAgent: string;
}

interface ABTestVariant {
  id: string;
  name: string;
  trafficAllocation: number; // 0-100%
  isActive: boolean;
  startDate: string;
  endDate?: string;
  metrics: {
    participants: number;
    conversions: number;
    conversionRate: number;
    averageOrderValue: number;
    bounceRate: number;
    timeOnSite: number;
  };
  config: Record<string, any>;
}

interface ABTest {
  id: string;
  name: string;
  description: string;
  hypothesis: string;
  variants: ABTestVariant[];
  targetMetric: string;
  startDate: string;
  endDate?: string;
  status: 'draft' | 'running' | 'paused' | 'completed' | 'cancelled';
  results?: {
    winner?: string;
    confidence: number;
    significanceLevel: number;
    recommendedAction: string;
  };
}

interface HeatmapData {
  pageUrl: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  clickMap: Array<{
    x: number;
    y: number;
    element: string;
    count: number;
    timestamp: string;
  }>;
  scrollMap: Array<{
    maxScrollDepth: number;
    averageScrollDepth: number;
    exitPoints: number[];
  }>;
  attentionMap: Array<{
    x: number;
    y: number;
    duration: number;
    element: string;
  }>;
  generatedAt: string;
}

interface AnalyticsState {
  // Event Tracking
  events: AnalyticsEvent[];
  pendingEvents: AnalyticsEvent[];
  eventBuffer: AnalyticsEvent[];
  
  // Session Management
  currentSession: {
    id: string;
    startTime: string;
    lastActivity: string;
    pageViews: number;
    events: number;
    isActive: boolean;
  } | null;
  
  // User Journey
  userJourneys: UserJourney[];
  currentJourney: UserJourney | null;
  
  // Performance Monitoring
  performanceMetrics: PerformanceMetrics[];
  currentPageMetrics: Partial<PerformanceMetrics>;
  
  // Conversion Tracking
  conversionFunnels: {
    [funnelName: string]: ConversionFunnel[];
  };
  
  // A/B Testing
  activeTests: ABTest[];
  userTestAssignments: {
    [testId: string]: string; // variant ID
  };
  
  // Heatmap Data
  heatmapData: HeatmapData[];
  
  // Real-time Analytics
  realTimeData: {
    activeUsers: number;
    pageViews: number;
    topPages: Array<{ page: string; views: number }>;
    topEvents: Array<{ event: string; count: number }>;
    conversionRate: number;
    averageSessionDuration: number;
    bounceRate: number;
    lastUpdated: string;
  };
  
  // Error Tracking
  errors: Array<{
    id: string;
    message: string;
    stack: string;
    componentStack: string;
    timestamp: string;
    userId?: string;
    sessionId: string;
    pageUrl: string;
    userAgent: string;
    count: number;
    resolved: boolean;
  }>;
  
  // Configuration
  config: {
    trackingEnabled: boolean;
    sampleRate: number; // 0-1
    enableHeatmaps: boolean;
    enablePerformanceMonitoring: boolean;
    enableErrorTracking: boolean;
    enableUserJourneys: boolean;
    bufferSize: number;
    flushInterval: number; // milliseconds
    privacyMode: boolean;
  };
  
  // State Management
  isInitialized: boolean;
  isOnline: boolean;
  lastSync: string | null;
  syncInProgress: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  events: [],
  pendingEvents: [],
  eventBuffer: [],
  currentSession: null,
  userJourneys: [],
  currentJourney: null,
  performanceMetrics: [],
  currentPageMetrics: {},
  conversionFunnels: {},
  activeTests: [],
  userTestAssignments: {},
  heatmapData: [],
  realTimeData: {
    activeUsers: 0,
    pageViews: 0,
    topPages: [],
    topEvents: [],
    conversionRate: 0,
    averageSessionDuration: 0,
    bounceRate: 0,
    lastUpdated: new Date().toISOString(),
  },
  errors: [],
  config: {
    trackingEnabled: true,
    sampleRate: 1.0,
    enableHeatmaps: true,
    enablePerformanceMonitoring: true,
    enableErrorTracking: true,
    enableUserJourneys: true,
    bufferSize: 50,
    flushInterval: 5000,
    privacyMode: false,
  },
  isInitialized: false,
  isOnline: navigator.onLine,
  lastSync: null,
  syncInProgress: false,
  error: null,
};

// Helper functions
const generateEventId = (): string => {
  return `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const generateSessionId = (): string => {
  return `ses_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    // Initialization
    initialize: (state, action: PayloadAction<{ userId?: string; sessionId?: string }>) => {
      const { userId, sessionId } = action.payload;
      
      state.isInitialized = true;
      state.currentSession = {
        id: sessionId || generateSessionId(),
        startTime: new Date().toISOString(),
        lastActivity: new Date().toISOString(),
        pageViews: 0,
        events: 0,
        isActive: true,
      };
      
      // Start new user journey
      if (state.config.enableUserJourneys) {
        state.currentJourney = {
          sessionId: state.currentSession.id,
          userId,
          startTime: new Date().toISOString(),
          events: [],
          totalDuration: 0,
          pageViews: 0,
          interactions: 0,
          conversions: 0,
          bounceRate: false,
          source: document.referrer || 'direct',
          medium: 'organic',
          deviceType: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop',
          exitPage: window.location.pathname,
          landingPage: window.location.pathname,
        };
      }
    },

    // Event Tracking
    trackEvent: (state, action: PayloadAction<Omit<AnalyticsEvent, 'id' | 'timestamp' | 'sessionId'>>) => {
      if (!state.config.trackingEnabled || !state.currentSession) return;
      
      const event: AnalyticsEvent = {
        ...action.payload,
        id: generateEventId(),
        timestamp: new Date().toISOString(),
        sessionId: state.currentSession.id,
      };
      
      // Add to buffer
      state.eventBuffer.push(event);
      
      // Update session
      state.currentSession.lastActivity = event.timestamp;
      state.currentSession.events += 1;
      
      if (event.type === 'page_view') {
        state.currentSession.pageViews += 1;
      }
      
      // Add to current journey
      if (state.currentJourney) {
        state.currentJourney.events.push(event);
        
        if (event.type === 'page_view') {
          state.currentJourney.pageViews += 1;
        }
        
        if (['click', 'form_submit', 'add_to_cart'].includes(event.type)) {
          state.currentJourney.interactions += 1;
        }
        
        if (event.type === 'purchase') {
          state.currentJourney.conversions += 1;
        }
      }
      
      // Auto-flush if buffer is full
      if (state.eventBuffer.length >= state.config.bufferSize) {
        state.pendingEvents.push(...state.eventBuffer);
        state.eventBuffer = [];
      }
    },

    // Batch Events
    flushEvents: (state) => {
      if (state.eventBuffer.length > 0) {
        state.pendingEvents.push(...state.eventBuffer);
        state.eventBuffer = [];
      }
    },

    // Sync Events
    syncEventsStart: (state) => {
      state.syncInProgress = true;
      state.error = null;
    },

    syncEventsSuccess: (state) => {
      state.events.push(...state.pendingEvents);
      state.pendingEvents = [];
      state.syncInProgress = false;
      state.lastSync = new Date().toISOString();
    },

    syncEventsFailure: (state, action: PayloadAction<string>) => {
      state.syncInProgress = false;
      state.error = action.payload;
    },

    // Performance Tracking
    trackPerformance: (state, action: PayloadAction<Partial<PerformanceMetrics>>) => {
      if (!state.config.enablePerformanceMonitoring) return;
      
      const metrics: PerformanceMetrics = {
        ...action.payload,
        timestamp: new Date().toISOString(),
        pageUrl: window.location.href,
        userAgent: navigator.userAgent,
      } as PerformanceMetrics;
      
      state.performanceMetrics.push(metrics);
      state.currentPageMetrics = metrics;
      
      // Keep only last 100 performance entries
      if (state.performanceMetrics.length > 100) {
        state.performanceMetrics = state.performanceMetrics.slice(-100);
      }
    },

    // Error Tracking
    trackError: (state, action: PayloadAction<{
      message: string;
      stack: string;
      componentStack: string;
    }>) => {
      if (!state.config.enableErrorTracking || !state.currentSession) return;
      
      const { message, stack, componentStack } = action.payload;
      const errorId = `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Check if similar error exists
      const existingError = state.errors.find(
        err => err.message === message && err.stack === stack
      );
      
      if (existingError) {
        existingError.count += 1;
      } else {
        state.errors.push({
          id: errorId,
          message,
          stack,
          componentStack,
          timestamp: new Date().toISOString(),
          sessionId: state.currentSession.id,
          pageUrl: window.location.href,
          userAgent: navigator.userAgent,
          count: 1,
          resolved: false,
        });
      }
      
      // Track as event
      analyticsSlice.caseReducers.trackEvent(state, {
        type: 'trackEvent',
        payload: {
          type: 'error',
          category: 'system',
          action: 'error_occurred',
          label: message,
          metadata: {
            errorInfo: { message, stack, componentStack },
          },
        },
      });
    },

    resolveError: (state, action: PayloadAction<string>) => {
      const error = state.errors.find(err => err.id === action.payload);
      if (error) {
        error.resolved = true;
      }
    },

    // A/B Testing
    assignToTest: (state, action: PayloadAction<{ testId: string; variantId: string }>) => {
      const { testId, variantId } = action.payload;
      state.userTestAssignments[testId] = variantId;
    },

    updateTestMetrics: (state, action: PayloadAction<{
      testId: string;
      variantId: string;
      metrics: Partial<ABTestVariant['metrics']>;
    }>) => {
      const { testId, variantId, metrics } = action.payload;
      const test = state.activeTests.find(t => t.id === testId);
      if (test) {
        const variant = test.variants.find(v => v.id === variantId);
        if (variant) {
          variant.metrics = { ...variant.metrics, ...metrics };
        }
      }
    },

    // Heatmap Data
    addHeatmapData: (state, action: PayloadAction<HeatmapData>) => {
      if (!state.config.enableHeatmaps) return;
      
      state.heatmapData.push(action.payload);
      
      // Keep only last 10 heatmap datasets
      if (state.heatmapData.length > 10) {
        state.heatmapData = state.heatmapData.slice(-10);
      }
    },

    // Real-time Data
    updateRealTimeData: (state, action: PayloadAction<Partial<AnalyticsState['realTimeData']>>) => {
      state.realTimeData = {
        ...state.realTimeData,
        ...action.payload,
        lastUpdated: new Date().toISOString(),
      };
    },

    // Configuration
    updateConfig: (state, action: PayloadAction<Partial<AnalyticsState['config']>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    enableTracking: (state) => {
      state.config.trackingEnabled = true;
    },

    disableTracking: (state) => {
      state.config.trackingEnabled = false;
    },

    // Session Management
    endSession: (state) => {
      if (state.currentSession) {
        state.currentSession.isActive = false;
        
        if (state.currentJourney) {
          state.currentJourney.endTime = new Date().toISOString();
          state.currentJourney.totalDuration = 
            new Date(state.currentJourney.endTime).getTime() - 
            new Date(state.currentJourney.startTime).getTime();
          state.currentJourney.bounceRate = state.currentJourney.pageViews === 1;
          
          state.userJourneys.push(state.currentJourney);
          state.currentJourney = null;
        }
        
        state.currentSession = null;
      }
    },

    // Conversion Funnels
    updateConversionFunnel: (state, action: PayloadAction<{
      funnelName: string;
      steps: ConversionFunnel[];
    }>) => {
      const { funnelName, steps } = action.payload;
      state.conversionFunnels[funnelName] = steps;
    },

    // Online/Offline Status
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },

    // Clear Data
    clearAnalyticsData: (state) => {
      state.events = [];
      state.pendingEvents = [];
      state.eventBuffer = [];
      state.userJourneys = [];
      state.performanceMetrics = [];
      state.errors = [];
      state.heatmapData = [];
    },
  },
});

export const {
  initialize,
  trackEvent,
  flushEvents,
  syncEventsStart,
  syncEventsSuccess,
  syncEventsFailure,
  trackPerformance,
  trackError,
  resolveError,
  assignToTest,
  updateTestMetrics,
  addHeatmapData,
  updateRealTimeData,
  updateConfig,
  enableTracking,
  disableTracking,
  endSession,
  updateConversionFunnel,
  setOnlineStatus,
  clearAnalyticsData,
} = analyticsSlice.actions;

export default analyticsSlice.reducer;

// Async Thunks
export const syncAnalyticsData = () => async (dispatch: any, getState: any) => {
  const { analytics, user } = getState();
  
  if (!analytics.isOnline || analytics.pendingEvents.length === 0) {
    return;
  }
  
  dispatch(syncEventsStart());
  
  try {
    const response = await fetch('/api/analytics/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': user.token ? `Bearer ${user.token}` : '',
      },
      body: JSON.stringify({
        events: analytics.pendingEvents,
        sessionId: analytics.currentSession?.id,
        userId: user.currentUser?.id,
      }),
    });

    if (response.ok) {
      dispatch(syncEventsSuccess());
    } else {
      const errorData = await response.json();
      dispatch(syncEventsFailure(errorData.message || 'Sync failed'));
    }
  } catch (error) {
    dispatch(syncEventsFailure('Network error occurred'));
  }
};

export const initializeAnalytics = (userId?: string) => (dispatch: any) => {
  // Initialize analytics
  dispatch(initialize({ userId }));
  
  // Set up performance monitoring
  if ('performance' in window && 'getEntriesByType' in performance) {
    const paintEntries = performance.getEntriesByType('paint');
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    if (navigationEntry) {
      dispatch(trackPerformance({
        fcp: paintEntries.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
        ttfb: navigationEntry.responseStart - navigationEntry.requestStart,
        domLoadTime: navigationEntry.domContentLoadedEventEnd - navigationEntry.domContentLoadedEventStart,
        dnsLookupTime: navigationEntry.domainLookupEnd - navigationEntry.domainLookupStart,
        connectionTime: navigationEntry.connectEnd - navigationEntry.connectStart,
      }));
    }
  }
  
  // Set up online/offline listeners
  window.addEventListener('online', () => dispatch(setOnlineStatus(true)));
  window.addEventListener('offline', () => dispatch(setOnlineStatus(false)));
  
  // Set up beforeunload listener to end session
  window.addEventListener('beforeunload', () => dispatch(endSession()));
};