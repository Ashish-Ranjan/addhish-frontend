import { useCallback, useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { trackEvent } from '../store/slices/analyticsSlice';
import { analytics } from '../utils/analytics';

// Hook for easy analytics tracking in React components
export const useAnalytics = () => {
  const dispatch = useAppDispatch();
  const { currentSession, config } = useAppSelector(state => state.analytics);
  const { currentUser } = useAppSelector(state => state.user);

  // Track page view with automatic setup
  const trackPageView = useCallback((page?: string, title?: string) => {
    const currentPage = page || window.location.pathname;
    const pageTitle = title || document.title;
    
    analytics.trackPageView(currentPage, pageTitle);
  }, []);

  // Track product interactions
  const trackProductView = useCallback((product: {
    id: string;
    name: string;
    category: string;
    brand: string;
    price?: number;
  }) => {
    analytics.trackProductView(product.id, product.name, product.category, product.brand);
  }, []);

  const trackAddToCart = useCallback((product: {
    id: string;
    name: string;
    price: number;
    category: string;
    brand: string;
  }, quantity: number = 1) => {
    analytics.trackAddToCart(product, quantity);
  }, []);

  // Track user interactions
  const trackClick = useCallback((element: string, context: string, metadata?: any) => {
    analytics.trackClick(element, context, {
      userId: currentUser?.id,
      sessionId: currentSession?.id,
      ...metadata,
    });
  }, [currentUser?.id, currentSession?.id]);

  const trackSearch = useCallback((query: string, resultsCount: number, filters?: any) => {
    analytics.trackSearch(query, resultsCount, filters);
  }, []);

  // Track conversion events
  const trackConversion = useCallback((eventName: string, value?: number, metadata?: any) => {
    dispatch(trackEvent({
      type: 'custom',
      category: 'conversion',
      action: eventName,
      label: 'conversion_event',
      value,
      metadata: {
        userId: currentUser?.id,
        sessionId: currentSession?.id,
        ...metadata,
      },
    }));
  }, [dispatch, currentUser?.id, currentSession?.id]);

  // Track form interactions
  const trackFormStart = useCallback((formName: string) => {
    analytics.trackCustomEvent('form', 'form_start', formName, 1, {
      userId: currentUser?.id,
      sessionId: currentSession?.id,
    });
  }, [currentUser?.id, currentSession?.id]);

  const trackFormComplete = useCallback((formName: string, success: boolean, errors?: string[]) => {
    analytics.trackFormSubmit(formName, success, errors);
  }, []);

  // Track engagement
  const trackEngagement = useCallback((type: 'scroll' | 'time_on_page' | 'video_play' | 'download', value: number, metadata?: any) => {
    analytics.trackCustomEvent('engagement', type, undefined, value, {
      userId: currentUser?.id,
      sessionId: currentSession?.id,
      ...metadata,
    });
  }, [currentUser?.id, currentSession?.id]);

  // Track error
  const trackError = useCallback((error: Error, context?: string, componentStack?: string) => {
    analytics.trackError(error, context, componentStack);
  }, []);

  // Track custom event
  const trackCustomEvent = useCallback((category: string, action: string, label?: string, value?: number, metadata?: any) => {
    analytics.trackCustomEvent(category, action, label, value, {
      userId: currentUser?.id,
      sessionId: currentSession?.id,
      ...metadata,
    });
  }, [currentUser?.id, currentSession?.id]);

  return {
    trackPageView,
    trackProductView,
    trackAddToCart,
    trackClick,
    trackSearch,
    trackConversion,
    trackFormStart,
    trackFormComplete,
    trackEngagement,
    trackError,
    trackCustomEvent,
    isTrackingEnabled: config.trackingEnabled,
    userId: currentUser?.id,
    sessionId: currentSession?.id,
  };
};

// Hook for tracking component lifecycle and interactions
export const useComponentAnalytics = (componentName: string, metadata?: any) => {
  const { trackCustomEvent, trackError } = useAnalytics();
  const mountTime = useRef(Date.now());
  const interactionCount = useRef(0);
  const metadataRef = useRef(metadata);
  
  // Update metadata ref when it changes, but don't cause re-renders
  useEffect(() => {
    metadataRef.current = metadata;
  }, [metadata]);

  // Track component mount - only depend on componentName and trackCustomEvent
  useEffect(() => {
    const startTime = mountTime.current;
    const currentMetadata = metadataRef.current;
    
    trackCustomEvent('component', 'mount', componentName, 1, {
      componentName,
      ...currentMetadata,
    });

    return () => {
      // Track component unmount and engagement time
      const engagementTime = Date.now() - startTime;
      trackCustomEvent('component', 'unmount', componentName, engagementTime, {
        componentName,
        engagementTime,
        interactionCount: interactionCount.current,
        ...metadataRef.current,
      });
    };
  }, [componentName, trackCustomEvent]); // Remove metadata from dependencies

  // Track component interactions
  const trackInteraction = useCallback((action: string, value?: number, additionalMetadata?: any) => {
    interactionCount.current += 1;
    trackCustomEvent('component', `${componentName}_${action}`, action, value, {
      componentName,
      interactionIndex: interactionCount.current,
      ...metadataRef.current,
      ...additionalMetadata,
    });
  }, [componentName, trackCustomEvent]); // Remove metadata from dependencies

  // Track component errors
  const trackComponentError = useCallback((error: Error, errorInfo?: any) => {
    trackError(error, `component_${componentName}`, errorInfo?.componentStack);
  }, [componentName, trackError]);

  return {
    trackInteraction,
    trackComponentError,
    componentName,
    engagementTime: () => Date.now() - mountTime.current,
    interactionCount: interactionCount.current,
  };
};

// Hook for A/B testing analytics
export const useABTestAnalytics = (testId: string, variantId?: string) => {
  const { trackCustomEvent } = useAnalytics();
  const { userTestAssignments } = useAppSelector(state => state.analytics);
  
  const assignedVariant = variantId || userTestAssignments[testId];

  const trackTestView = useCallback(() => {
    if (assignedVariant) {
      trackCustomEvent('experiment', 'test_view', testId, 1, {
        testId,
        variantId: assignedVariant,
      });
    }
  }, [testId, assignedVariant, trackCustomEvent]);

  const trackTestInteraction = useCallback((action: string, value?: number) => {
    if (assignedVariant) {
      trackCustomEvent('experiment', 'test_interaction', `${testId}_${action}`, value, {
        testId,
        variantId: assignedVariant,
        action,
      });
    }
  }, [testId, assignedVariant, trackCustomEvent]);

  const trackTestConversion = useCallback((value?: number) => {
    if (assignedVariant) {
      trackCustomEvent('experiment', 'test_conversion', testId, value, {
        testId,
        variantId: assignedVariant,
      });
    }
  }, [testId, assignedVariant, trackCustomEvent]);

  // Track test view on mount
  useEffect(() => {
    if (assignedVariant) {
      trackTestView();
    }
  }, [trackTestView, assignedVariant]);

  return {
    assignedVariant,
    trackTestView,
    trackTestInteraction,
    trackTestConversion,
    isInTest: !!assignedVariant,
  };
};

// Hook for performance tracking
export const usePerformanceAnalytics = () => {
  const { trackCustomEvent } = useAnalytics();

  const trackLoadTime = useCallback((resourceName: string, loadTime: number) => {
    trackCustomEvent('performance', 'load_time', resourceName, loadTime);
  }, [trackCustomEvent]);

  const trackApiCall = useCallback((endpoint: string, duration: number, status: 'success' | 'error', statusCode?: number) => {
    trackCustomEvent('performance', 'api_call', endpoint, duration, {
      status,
      statusCode,
      endpoint,
    });
  }, [trackCustomEvent]);

  const trackUserFlow = useCallback((flowName: string, step: string, duration: number, success: boolean) => {
    trackCustomEvent('performance', 'user_flow', `${flowName}_${step}`, duration, {
      flowName,
      step,
      success,
    });
  }, [trackCustomEvent]);

  // Performance observer for automatic tracking
  useEffect(() => {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === 'navigation') {
            const navEntry = entry as PerformanceNavigationTiming;
            trackLoadTime('page_load', navEntry.loadEventEnd - navEntry.loadEventStart);
          }
          
          if (entry.entryType === 'resource' && entry.duration > 100) {
            // Track slow resources
            trackLoadTime('resource_load', entry.duration);
          }
        });
      });

      try {
        observer.observe({ entryTypes: ['navigation', 'resource'] });
      } catch (e) {
        // Browser doesn't support these entry types
      }

      return () => observer.disconnect();
    }
  }, [trackLoadTime]);

  return {
    trackLoadTime,
    trackApiCall,
    trackUserFlow,
  };
};

// Hook for funnel tracking
export const useFunnelAnalytics = (funnelName: string) => {
  const { trackCustomEvent } = useAnalytics();

  const trackFunnelStep = useCallback((step: string, success: boolean = true, metadata?: any) => {
    trackCustomEvent('funnel', 'step_completion', `${funnelName}_${step}`, success ? 1 : 0, {
      funnelName,
      step,
      success,
      ...metadata,
    });
  }, [funnelName, trackCustomEvent]);

  const trackFunnelStart = useCallback(() => {
    trackFunnelStep('start', true);
  }, [trackFunnelStep]);

  const trackFunnelComplete = useCallback((metadata?: any) => {
    trackFunnelStep('complete', true, metadata);
  }, [trackFunnelStep]);

  const trackFunnelExit = useCallback((step: string, reason?: string) => {
    trackFunnelStep('exit', false, { exitStep: step, exitReason: reason });
  }, [trackFunnelStep]);

  return {
    trackFunnelStep,
    trackFunnelStart,
    trackFunnelComplete,
    trackFunnelExit,
  };
};

export default useAnalytics;