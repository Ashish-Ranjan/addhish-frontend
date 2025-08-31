import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './SocialProof.css';

interface SocialProofProps {
  productId?: string;
  className?: string;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'inline';
  showViewers?: boolean;
  showRecentPurchases?: boolean;
  showStockLevels?: boolean;
  showCountdown?: boolean;
}

interface ViewingActivity {
  productId: string;
  productName: string;
  viewerCount: number;
  trending: boolean;
}

interface PurchaseActivity {
  id: string;
  productName: string;
  customerName: string;
  location: string;
  timeAgo: string;
  verified: boolean;
}

interface StockAlert {
  productId: string;
  stock: number;
  lowStockThreshold: number;
  urgencyLevel: 'high' | 'medium' | 'low';
}

interface CountdownOffer {
  id: string;
  title: string;
  description: string;
  endTime: Date;
  discount: number;
  urgencyLevel: 'high' | 'medium' | 'low';
}

export const SocialProof: React.FC<SocialProofProps> = ({
  productId,
  className = '',
  position = 'top-right',
  showViewers = true,
  showRecentPurchases = true,
  showStockLevels = true,
  showCountdown = false
}) => {
  const [currentActivity, setCurrentActivity] = useState<ViewingActivity | null>(null);
  const [recentPurchase, setRecentPurchase] = useState<PurchaseActivity | null>(null);
  const [stockAlert, setStockAlert] = useState<StockAlert | null>(null);
  const [countdownOffer, setCountdownOffer] = useState<CountdownOffer | null>(null);
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);

  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false
  });

  // Mock data for demo - replace with real API calls
  const mockViewingActivities: ViewingActivity[] = useMemo(() => [
    { productId: '1', productName: 'iPhone 15 Pro Max', viewerCount: 23, trending: true },
    { productId: '2', productName: 'Samsung Galaxy S24', viewerCount: 15, trending: false },
    { productId: '3', productName: 'MacBook Pro 14"', viewerCount: 31, trending: true },
    { productId: '4', productName: 'Sony WH-1000XM5', viewerCount: 12, trending: false },
  ], []);

  const mockPurchases: PurchaseActivity[] = useMemo(() => [
    {
      id: '1', productName: 'iPhone 15 Pro Max', customerName: 'Raj K.',
      location: 'Mumbai', timeAgo: '2 minutes ago', verified: true
    },
    {
      id: '2', productName: 'MacBook Pro 14"', customerName: 'Priya S.',
      location: 'Bangalore', timeAgo: '5 minutes ago', verified: true
    },
    {
      id: '3', productName: 'Sony Headphones', customerName: 'Amit P.',
      location: 'Delhi', timeAgo: '7 minutes ago', verified: false
    },
    {
      id: '4', productName: 'Samsung Galaxy S24', customerName: 'Sneha M.',
      location: 'Chennai', timeAgo: '12 minutes ago', verified: true
    },
  ], []);

  const mockStockAlerts: StockAlert[] = useMemo(() => [
    { productId: '1', stock: 3, lowStockThreshold: 5, urgencyLevel: 'high' },
    { productId: '2', stock: 8, lowStockThreshold: 10, urgencyLevel: 'medium' },
    { productId: '3', stock: 15, lowStockThreshold: 20, urgencyLevel: 'low' },
  ], []);

  const mockCountdownOffers: CountdownOffer[] = useMemo(() => [
    {
      id: '1', title: 'Flash Sale', description: '20% off on selected items',
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      discount: 20, urgencyLevel: 'high'
    },
    {
      id: '2', title: 'Weekend Deal', description: '15% off electronics',
      endTime: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours from now
      discount: 15, urgencyLevel: 'medium'
    },
  ], []);

  // Simulate real-time activity updates
  useEffect(() => {
    if (!inView) return;

    const interval = setInterval(() => {
      // Update viewing activity
      if (showViewers) {
        const activity = productId 
          ? mockViewingActivities.find(a => a.productId === productId)
          : mockViewingActivities[Math.floor(Math.random() * mockViewingActivities.length)];
        
        if (activity) {
          setCurrentActivity({
            ...activity,
            viewerCount: activity.viewerCount + Math.floor(Math.random() * 5) - 2 // Simulate fluctuation
          });
        }
      }

      // Update recent purchases
      if (showRecentPurchases && Math.random() > 0.7) {
        const purchase = mockPurchases[Math.floor(Math.random() * mockPurchases.length)];
        setRecentPurchase(purchase);
        
        // Clear after 8 seconds
        setTimeout(() => setRecentPurchase(null), 8000);
      }

      // Update stock alerts
      if (showStockLevels) {
        const alert = productId
          ? mockStockAlerts.find(s => s.productId === productId)
          : mockStockAlerts[Math.floor(Math.random() * mockStockAlerts.length)];
        
        if (alert) {
          setStockAlert(alert);
        }
      }

      // Update countdown offers
      if (showCountdown) {
        const offer = mockCountdownOffers[Math.floor(Math.random() * mockCountdownOffers.length)];
        setCountdownOffer(offer);
      }
    }, 3000 + Math.random() * 2000); // Random interval between 3-5 seconds

    return () => clearInterval(interval);
  }, [inView, productId, showViewers, showRecentPurchases, showStockLevels, showCountdown, mockViewingActivities, mockPurchases, mockStockAlerts, mockCountdownOffers]);

  // Countdown timer
  useEffect(() => {
    if (!countdownOffer) return;

    const updateCountdown = () => {
      const now = new Date().getTime();
      const endTime = countdownOffer.endTime.getTime();
      const distance = endTime - now;

      if (distance > 0) {
        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ hours, minutes, seconds });
      } else {
        setTimeLeft(null);
        setCountdownOffer(null);
      }
    };

    const timer = setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call

    return () => clearInterval(timer);
  }, [countdownOffer]);

  const getUrgencyClass = useCallback((urgencyLevel: string) => {
    switch (urgencyLevel) {
      case 'high': return 'urgency-high';
      case 'medium': return 'urgency-medium';
      case 'low': return 'urgency-low';
      default: return '';
    }
  }, []);

  const formatTime = useCallback((time: number) => {
    return time.toString().padStart(2, '0');
  }, []);

  return (
    <div ref={ref} className={`social-proof-container ${position} ${className}`}>
      <AnimatePresence mode="wait">
        {/* Viewing Activity */}
        {showViewers && currentActivity && (
          <motion.div
            key={`viewing-${currentActivity.productId}`}
            className={`social-proof-item viewing-activity ${currentActivity.trending ? 'trending' : ''}`}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="social-proof-icon">
              👀
            </div>
            <div className="social-proof-content">
              <div className="social-proof-text">
                <strong>{currentActivity.viewerCount}</strong> people are viewing this
                {currentActivity.trending && <span className="trending-badge">🔥 Trending</span>}
              </div>
              <div className="product-name">{currentActivity.productName}</div>
            </div>
            <div className="live-indicator">
              <span className="live-dot"></span>
              LIVE
            </div>
          </motion.div>
        )}

        {/* Recent Purchases */}
        {showRecentPurchases && recentPurchase && (
          <motion.div
            key={`purchase-${recentPurchase.id}`}
            className={`social-proof-item recent-purchase ${recentPurchase.verified ? 'verified' : ''}`}
            initial={{ opacity: 0, x: position.includes('right') ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: position.includes('right') ? 100 : -100 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="social-proof-icon">
              🛒
            </div>
            <div className="social-proof-content">
              <div className="social-proof-text">
                <strong>{recentPurchase.customerName}</strong> from {recentPurchase.location}
                {recentPurchase.verified && <span className="verified-badge">✓</span>}
              </div>
              <div className="product-name">purchased {recentPurchase.productName}</div>
              <div className="time-ago">{recentPurchase.timeAgo}</div>
            </div>
          </motion.div>
        )}

        {/* Stock Alerts */}
        {showStockLevels && stockAlert && (
          <motion.div
            key={`stock-${stockAlert.productId}`}
            className={`social-proof-item stock-alert ${getUrgencyClass(stockAlert.urgencyLevel)}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            <div className="social-proof-icon">
              ⚡
            </div>
            <div className="social-proof-content">
              <div className="social-proof-text">
                {stockAlert.urgencyLevel === 'high' ? 'Almost sold out!' : 
                 stockAlert.urgencyLevel === 'medium' ? 'Limited stock' : 
                 'In stock'}
              </div>
              <div className="stock-info">
                Only <strong>{stockAlert.stock}</strong> items left
              </div>
            </div>
            <div className="stock-bar">
              <div 
                className={`stock-fill ${getUrgencyClass(stockAlert.urgencyLevel)}`}
                style={{ width: `${(stockAlert.stock / stockAlert.lowStockThreshold) * 100}%` }}
              />
            </div>
          </motion.div>
        )}

        {/* Countdown Offers */}
        {showCountdown && countdownOffer && timeLeft && (
          <motion.div
            key={`countdown-${countdownOffer.id}`}
            className={`social-proof-item countdown-offer ${getUrgencyClass(countdownOffer.urgencyLevel)}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="social-proof-icon">
              ⏰
            </div>
            <div className="social-proof-content">
              <div className="social-proof-text">
                <strong>{countdownOffer.title}</strong>
              </div>
              <div className="offer-description">{countdownOffer.description}</div>
              <div className="countdown-timer">
                <div className="time-segment">
                  <span className="time-value">{formatTime(timeLeft.hours)}</span>
                  <span className="time-label">H</span>
                </div>
                <div className="time-separator">:</div>
                <div className="time-segment">
                  <span className="time-value">{formatTime(timeLeft.minutes)}</span>
                  <span className="time-label">M</span>
                </div>
                <div className="time-separator">:</div>
                <div className="time-segment">
                  <span className="time-value">{formatTime(timeLeft.seconds)}</span>
                  <span className="time-label">S</span>
                </div>
              </div>
            </div>
            <div className="discount-badge">
              -{countdownOffer.discount}%
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Compact version for product cards
export const CompactSocialProof: React.FC<{ productId?: string; className?: string }> = ({ 
  productId, 
  className = '' 
}) => {
  const [viewerCount, setViewerCount] = useState(Math.floor(Math.random() * 50) + 10);
  const [recentActivity, setRecentActivity] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(5, prev + change);
      });

      // Show recent activity occasionally
      if (Math.random() > 0.8) {
        const activities = [
          'Added to cart 1m ago',
          'Purchased 3m ago',
          'Added to wishlist 2m ago'
        ];
        setRecentActivity(activities[Math.floor(Math.random() * activities.length)]);
        
        setTimeout(() => setRecentActivity(null), 3000);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`compact-social-proof ${className}`}>
      <div className="viewer-count">
        <span className="live-dot small"></span>
        {viewerCount} viewing
      </div>
      
      <AnimatePresence>
        {recentActivity && (
          <motion.div
            className="recent-activity"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            🛒 {recentActivity}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SocialProof;