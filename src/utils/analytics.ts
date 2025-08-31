// --- imports: alias the action creators to avoid name conflicts ---
import { store } from '../store';
import {
  trackEvent as trackEventAction,
  trackPerformance as trackPerformanceAction,
  trackError as trackErrorAction
} from '../store/slices/analyticsSlice';
import { trackUserInteraction } from '../store/slices/personalizationSlice';

// Analytics utility class for easy tracking
export class Analytics {
  private static instance: Analytics;
  private initialized = false;

  static getInstance(): Analytics {
    if (!Analytics.instance) {
      Analytics.instance = new Analytics();
    }
    return Analytics.instance;
  }

  initialize() {
    if (this.initialized) return;
    this.setupPageViewTracking();
    this.setupPerformanceTracking();
    this.setupErrorTracking();
    this.setupInteractionTracking();
    this.initialized = true;
  }

  // Page View Tracking
  trackPageView(page: string, title?: string) {
    store.dispatch(trackEventAction({
      type: 'page_view',
      category: 'navigation',
      action: 'page_view',
      label: page,
      metadata: {
        pageUrl: window.location.href,
        pageTitle: title || document.title,
        referrer: document.referrer,
        timestamp: new Date().toISOString(),
      },
    }));
  }

  // Product Interactions
  trackProductView(productId: string, productName: string, category: string, brand: string) {
    store.dispatch(trackEventAction({
      type: 'product_view',
      category: 'ecommerce',
      action: 'product_view',
      label: productName,
      value: 1,
      metadata: { productId, productName, category, brand, pageUrl: window.location.href },
    }));

    store.dispatch(trackUserInteraction({
      type: 'view',
      productId,
      category,
      brand,
      context: 'product_page',
    }));
  }

  trackAddToCart(
    product: { id: string; name: string; price: number; category: string; brand: string },
    quantity: number = 1
  ) {
    store.dispatch(trackEventAction({
      type: 'add_to_cart',
      category: 'ecommerce',
      action: 'add_to_cart',
      label: product.name,
      value: product.price * quantity,
      metadata: {
        productId: product.id,
        productName: product.name,
        productPrice: product.price,
        category: product.category,
        brand: product.brand,
        quantity,
        totalValue: product.price * quantity,
      },
    }));

    store.dispatch(trackUserInteraction({
      type: 'click',
      productId: product.id,
      category: product.category,
      brand: product.brand,
      context: 'add_to_cart',
    }));
  }

  trackPurchase(
    orderId: string,
    products: Array<{ id: string; name: string; price: number; quantity: number; category: string; brand: string }>,
    totalValue: number
  ) {
    store.dispatch(trackEventAction({
      type: 'purchase',
      category: 'ecommerce',
      action: 'purchase',
      label: orderId,
      value: totalValue,
      metadata: {
        orderId,
        products,
        totalValue,
        itemCount: products.reduce((sum, p) => sum + p.quantity, 0),
        averageOrderValue: totalValue / products.length,
      },
    }));

    products.forEach(product => {
      store.dispatch(trackUserInteraction({
        type: 'purchase',
        productId: product.id,
        category: product.category,
        brand: product.brand,
        context: 'checkout',
      }));
    });
  }

  // Search Tracking
  trackSearch(query: string, resultsCount: number, filters?: any) {
    store.dispatch(trackEventAction({
      type: 'search',
      category: 'search',
      action: 'search_query',
      label: query,
      value: resultsCount,
      metadata: { searchQuery: query, resultsCount, filters, hasResults: resultsCount > 0 },
    }));
  }

  trackSearchResultClick(query: string, productId: string, position: number) {
    store.dispatch(trackEventAction({
      type: 'click',
      category: 'search',
      action: 'result_click',
      label: query,
      value: position,
      metadata: {
        searchQuery: query,
        productId,
        position,
        clickPosition: { x: position, y: 0 }, // ✅ wrap as object
      },
    }));
  }


  // User Interface Interactions
  trackClick(element: string, context: string, metadata?: any) {
    store.dispatch(trackEventAction({
      type: 'click',
      category: 'interaction',
      action: 'click',
      label: element,
      metadata: { element, context, pageUrl: window.location.href, ...metadata },
    }));
  }

  trackFormSubmit(formName: string, success: boolean, errors?: string[]) {
    store.dispatch(trackEventAction({
      type: 'form_submit',
      category: 'form',
      action: success ? 'submit_success' : 'submit_error',
      label: formName,
      value: success ? 1 : 0,
      metadata: { formName, success, errors, pageUrl: window.location.href },
    }));
  }

  trackScroll(maxScrollDepth: number, currentScrollDepth: number) {
    store.dispatch(trackEventAction({
      type: 'scroll',
      category: 'engagement',
      action: 'scroll',
      label: 'page_scroll',
      value: currentScrollDepth,
      metadata: {
        maxScrollDepth,
        currentScrollDepth,
        scrollPercentage: (currentScrollDepth / maxScrollDepth) * 100,
        pageUrl: window.location.href,
      },
    }));
  }

  // Conversion Funnel Tracking
  trackFunnelStep(funnelName: string, step: string, success: boolean, metadata?: any) {
    store.dispatch(trackEventAction({
      type: 'custom',
      category: 'conversion',
      action: 'funnel_step',
      label: `${funnelName}_${step}`,
      value: success ? 1 : 0,
      metadata: { funnelName, step, success, ...metadata },
    }));
  }

  // A/B Test Tracking
  trackExperiment(experimentId: string, variantId: string, action: 'view' | 'interact' | 'convert') {
    store.dispatch(trackEventAction({
      type: 'custom',
      category: 'experiment',
      action: `experiment_${action}`,
      label: experimentId,
      metadata: { experimentId, variantId, action },
    }));
  }

  // Error Tracking
  trackError(error: Error, context?: string, componentStack?: string) {
    store.dispatch(trackErrorAction({
      message: error.message,
      stack: error.stack || '',
      componentStack: componentStack || '',
    }));

    store.dispatch(trackEventAction({
      type: 'error',
      category: 'error',
      action: 'javascript_error',
      label: error.message,
      metadata: {
        errorMessage: error.message,
        errorStack: error.stack,
        context,
        componentStack,
        pageUrl: window.location.href,
        userAgent: navigator.userAgent,
      },
    }));
  }

  // Performance Tracking
  trackTiming(category: string, variable: string, time: number, label?: string) {
    store.dispatch(trackEventAction({
      type: 'custom',
      category: 'performance',
      action: 'timing',
      label: `${category}_${variable}`,
      value: time,
      metadata: {
        timingCategory: category,
        timingVariable: variable,
        timingValue: time,
        timingLabel: label,
      },
    }));
  }

  trackCustomEvent(category: string, action: string, label?: string, value?: number, metadata?: any) {
    store.dispatch(trackEventAction({
      type: 'custom',
      category,
      action,
      label,
      value,
      metadata: { ...metadata, pageUrl: window.location.href, timestamp: new Date().toISOString() },
    }));
  }

  // Private setup methods
  private setupPageViewTracking() {
    this.trackPageView(window.location.pathname, document.title);

    // Track SPA navigation (simple poll; replace with router hook if available)
    let currentPath = window.location.pathname;
    setInterval(() => {
      if (window.location.pathname !== currentPath) {
        currentPath = window.location.pathname;
        this.trackPageView(currentPath, document.title);
      }
    }, 1000);
  }

  private setupPerformanceTracking() {
    // Try dynamic import; fallback on catch
    import('web-vitals')
      .then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
        getCLS((metric) => store.dispatch(trackPerformanceAction({ cls: metric.value })));
        getFID((metric) => store.dispatch(trackPerformanceAction({ fid: metric.value })));
        getFCP((metric) => store.dispatch(trackPerformanceAction({ fcp: metric.value })));
        getLCP((metric) => store.dispatch(trackPerformanceAction({ lcp: metric.value })));
        getTTFB((metric) => store.dispatch(trackPerformanceAction({ ttfb: metric.value })));
      })
      .catch(() => this.trackBasicPerformance());

    // Custom performance tracking
    this.trackResourceLoadingTimes();
    this.trackJavaScriptPerformance();
  }

  private trackBasicPerformance() {
    if ('performance' in window && 'getEntriesByType' in performance) {
      const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;

      if (navigationEntry) {
        store.dispatch(trackPerformanceAction({
          dnsLookupTime: navigationEntry.domainLookupEnd - navigationEntry.domainLookupStart,
          connectionTime: navigationEntry.connectEnd - navigationEntry.connectStart,
          requestTime: navigationEntry.responseStart - navigationEntry.requestStart,
          responseTime: navigationEntry.responseEnd - navigationEntry.responseStart,
          domLoadTime: navigationEntry.domContentLoadedEventEnd - navigationEntry.domContentLoadedEventStart,
          loadingTime: navigationEntry.loadEventEnd - navigationEntry.loadEventStart,
        }));
      }
    }
  }

  private trackResourceLoadingTimes() {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            if (entry.entryType === 'resource') {
              const resourceEntry = entry as PerformanceResourceTiming;
              if (resourceEntry.duration > 1000) {
                this.trackTiming('resource', 'slow_load', resourceEntry.duration, resourceEntry.name);
              }
            }
          });
        });
        observer.observe({ entryTypes: ['resource'] });
      } catch { }
    }
  }

  private trackJavaScriptPerformance() {
    // Memory usage tracking
    if ('performance' in window && (performance as any).memory) {
      const memory = (performance as any).memory;
      setInterval(() => {
        store.dispatch(trackPerformanceAction({
          jsHeapSizeUsed: memory.usedJSHeapSize,
          jsHeapSizeTotal: memory.totalJSHeapSize,
          jsHeapSizeLimit: memory.jsHeapSizeLimit,
        }));
      }, 30000);
    }

    // Long tasks tracking
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            if (entry.entryType === 'longtask') {
              this.trackTiming('javascript', 'long_task', entry.duration);
            }
          });
        });
        observer.observe({ entryTypes: ['longtask'] as any });
      } catch {
        // Not supported
      }
    }
  }

  private setupErrorTracking() {
    window.addEventListener('error', (event) => {
      this.trackError(event.error || new Error(event.message), 'global', '');
    });

    window.addEventListener('unhandledrejection', (event) => {
      this.trackError(
        event.reason instanceof Error ? event.reason : new Error(String(event.reason)),
        'unhandled_promise',
        ''
      );
    });
  }

  private setupInteractionTracking() {
    // Click tracking
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const element = target.closest('button, a') as HTMLElement | null;
      if (!element) return;

      const elementText = element.textContent?.trim().substring(0, 50) || '';
      const elementId = element.id || '';
      const elementClass = element.className || '';

      this.trackClick('button_or_link', 'user_interaction', {
        elementText,
        elementId,
        elementClass,
        tagName: element.tagName.toLowerCase(),
        clickPosition: { x: (event as MouseEvent).clientX, y: (event as MouseEvent).clientY },
      });
    });

    // Scroll tracking
    let maxScrollDepth = 0;
    let scrollTimeout: ReturnType<typeof setTimeout>;

    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPercent = (scrollTop + windowHeight) / documentHeight;
      const currentScrollDepth = Math.round(scrollPercent * 100);

      if (currentScrollDepth > maxScrollDepth) {
        maxScrollDepth = currentScrollDepth;
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        this.trackScroll(100, currentScrollDepth);
      }, 250);
    });

    // Form tracking
    document.addEventListener('submit', (event) => {
      const form = event.target as HTMLFormElement;
      const formName = form.name || form.id || 'unknown_form';
      this.trackFormSubmit(formName, true);
    });

    // Input focus tracking
    document.addEventListener('focusin', (event) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
        const inputType = (target as HTMLInputElement).type || target.tagName.toLowerCase();
        const formName = target.closest('form')?.getAttribute('name') || 'unknown_form';
        this.trackCustomEvent('form', 'field_focus', `${formName}_${inputType}`);
      }
    });
  }
}

// Export singleton instance
export const analytics = Analytics.getInstance();

// Export convenience helpers (avoid `trackError` name clash)
export const trackPageView = (page: string, title?: string) => analytics.trackPageView(page, title);
export const trackProductView = (productId: string, productName: string, category: string, brand: string) =>
  analytics.trackProductView(productId, productName, category, brand);
export const trackAddToCart = (product: any, quantity?: number) => analytics.trackAddToCart(product, quantity);
export const trackPurchase = (orderId: string, products: any[], totalValue: number) =>
  analytics.trackPurchase(orderId, products, totalValue);
export const trackSearch = (query: string, resultsCount: number, filters?: any) =>
  analytics.trackSearch(query, resultsCount, filters);
export const trackClick = (element: string, context: string, metadata?: any) =>
  analytics.trackClick(element, context, metadata);

// renamed to avoid collision with imported action creator
export const reportError = (error: Error, context?: string, componentStack?: string) =>
  analytics.trackError(error, context, componentStack);

export const trackCustomEvent = (category: string, action: string, label?: string, value?: number, metadata?: any) =>
  analytics.trackCustomEvent(category, action, label, value, metadata);

export default analytics;
