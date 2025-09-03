import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import './TouchNavigation.css';

interface TouchNavigationProps {
  className?: string;
  onNavigate?: (route: string) => void;
  currentRoute?: string;
  cartItemsCount?: number;
}

interface FloatingActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'accent';
  badge?: number;
  className?: string;
}

interface SwipeableCarouselProps {
  children: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
  onSlideChange?: (index: number) => void;
}

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
  threshold?: number;
  className?: string;
}

// Main Touch Navigation Component
export const TouchNavigation: React.FC<TouchNavigationProps> = ({
  className = '',
  onNavigate,
  currentRoute = 'home',
  cartItemsCount = 0,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hapticSupported, setHapticSupported] = useState(false);

  // Navigation items optimized for thumb reach
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home', route: '/home' },
    { id: 'search', icon: '🔍', label: 'Search', route: '/search' },
    { id: 'cart', icon: '🛒', label: 'Cart', route: '/cart', badge: cartItemsCount > 0 ? cartItemsCount : undefined },
    { id: 'wishlist', icon: '❤️', label: 'Wishlist', route: '/wishlist' },
    { id: 'profile', icon: '👤', label: 'Profile', route: '/profile' },
  ];

  // Check for haptic feedback support
  useEffect(() => {
    if (('vibrate' in navigator && typeof navigator.vibrate === 'function') || 'hapticFeedback' in navigator) {
      setHapticSupported(true);
    }
  }, []);

  // Hide/show navigation on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > 100 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = useCallback(
    (item: typeof navItems[number]) => {
      // Haptic feedback
      if (hapticSupported && 'vibrate' in navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(10);
      }

      onNavigate?.(item.route);
    },
    [onNavigate, hapticSupported]
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          className={`touch-navigation ${className}`}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <div className="nav-container">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                className={`nav-item ${currentRoute === item.route ? 'active' : ''}`}
                onClick={() => handleNavClick(item)}
                whileTap={{ scale: 0.9 }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <div className="nav-icon">
                  {item.icon}
                  {item.badge && (
                    <motion.span
                      className="nav-badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: 'spring' }}
                    >
                      {item.badge > 99 ? '99+' : item.badge}
                    </motion.span>
                  )}
                </div>
                <span className="nav-label">{item.label}</span>
                {currentRoute === item.route && (
                  <motion.div
                    className="nav-indicator"
                    layoutId="nav-indicator"
                    transition={{ type: 'spring', bounce: 0.3 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

// Floating Action Button
export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon,
  label,
  onClick,
  position = 'bottom-right',
  size = 'medium',
  variant = 'primary',
  badge,
  className = '',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hapticSupported, setHapticSupported] = useState(false);

  useEffect(() => {
    if ('vibrate' in navigator && typeof navigator.vibrate === 'function') {
      setHapticSupported(true);
    }
  }, []);

  const handleClick = useCallback(() => {
    if (hapticSupported && 'vibrate' in navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(15);
    }

    onClick();
  }, [onClick, hapticSupported]);

  return (
    <motion.div
      className={`floating-action-button ${position} ${size} ${variant} ${className}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onHoverStart={() => setIsExpanded(true)}
      onHoverEnd={() => setIsExpanded(false)}
    >
      <motion.button className="fab-button" onClick={handleClick} aria-label={label} whileTap={{ scale: 0.95 }}>
        <span className="fab-icon">{icon}</span>
        {badge && (
          <motion.span className="fab-badge" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            {badge > 99 ? '99+' : badge}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="fab-tooltip"
            initial={{ opacity: 0, scale: 0.8, x: position.includes('right') ? 10 : -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: position.includes('right') ? 10 : -10 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Swipeable Carousel
export const SwipeableCarousel: React.FC<SwipeableCarouselProps> = ({
  children,
  autoPlay = false,
  interval = 5000,
  showDots = true,
  showArrows = false,
  className = '',
  onSlideChange,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSlides = children.length;

  // Update drag constraints
  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const totalWidth = containerWidth * totalSlides;
      setDragConstraints({
        left: -(totalWidth - containerWidth),
        right: 0,
      });
    }
  }, [totalSlides]);

  // Auto-play functionality
  useEffect(() => {
    if (autoPlay) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
      }, interval);

      return () => {
        if (autoPlayRef.current) {
          clearInterval(autoPlayRef.current);
        }
      };
    }
  }, [autoPlay, interval, totalSlides]);

  // Handle slide change
  useEffect(() => {
    onSlideChange?.(currentIndex);
  }, [currentIndex, onSlideChange]);

  const handleDragEnd = useCallback(
    (_event: any, info: PanInfo) => {
      const threshold = 50;
      const swipeVelocity = Math.abs(info.velocity.x);
      const swipeDistance = info.offset.x;

      if (swipeVelocity > 500 || Math.abs(swipeDistance) > threshold) {
        if (swipeDistance > 0 && currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
        } else if (swipeDistance < 0 && currentIndex < totalSlides - 1) {
          setCurrentIndex((prev) => prev + 1);
        }
      }
    },
    [currentIndex, totalSlides]
  );

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentIndex(index);

      // Reset auto-play timer
      if (autoPlay && autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = setInterval(() => {
          setCurrentIndex((prev) => (prev + 1) % totalSlides);
        }, interval);
      }
    },
    [autoPlay, interval, totalSlides]
  );

  return (
    <div className={`swipeable-carousel ${className}`}>
      <div className="carousel-container" ref={containerRef}>
        <motion.div
          className="carousel-track"
          drag="x"
          dragConstraints={dragConstraints}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          animate={{ x: `-${currentIndex * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {children.map((child, index) => (
            <div key={index} className="carousel-slide">
              {child}
            </div>
          ))}
        </motion.div>
      </div>

      {showDots && totalSlides > 1 && (
        <div className="carousel-dots">
          {children.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {showArrows && totalSlides > 1 && (
        <>
          <button
            className="carousel-arrow carousel-arrow-prev"
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            className="carousel-arrow carousel-arrow-next"
            onClick={() => setCurrentIndex((prev) => Math.min(totalSlides - 1, prev + 1))}
            disabled={currentIndex === totalSlides - 1}
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

// Pull to Refresh Component
export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  onRefresh,
  children,
  threshold = 80,
  className = '',
}) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const startY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (window.scrollY === 0) {
      startY.current = e.touches[0].clientY;
      setIsPulling(true);
    }
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isPulling || window.scrollY > 0) return;

      const currentY = e.touches[0].clientY;
      const distance = Math.max(0, (currentY - startY.current) * 0.5);

      if (distance > 0) {
        e.preventDefault();
        setPullDistance(Math.min(distance, threshold + 20));
      }
    },
    [isPulling, threshold]
  );

  const handleTouchEnd = useCallback(async () => {
    setIsPulling(false);

    if (pullDistance >= threshold && !isRefreshing) {
      setIsRefreshing(true);

      try {
        await onRefresh();
      } catch (error) {
        console.error('Refresh failed:', error);
      } finally {
        setTimeout(() => {
          setIsRefreshing(false);
          setPullDistance(0);
        }, 1000);
      }
    } else {
      setPullDistance(0);
    }
  }, [pullDistance, threshold, isRefreshing, onRefresh]);

  const refreshProgress = Math.min(pullDistance / threshold, 1);
  const shouldTrigger = pullDistance >= threshold;

  return (
    <div
      ref={containerRef}
      className={`pull-to-refresh ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <motion.div
        className="pull-indicator"
        initial={{ height: 0 }}
        animate={{ height: (isPulling || isRefreshing) ? pullDistance + 20 : 0 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <motion.div
          className={`pull-icon ${shouldTrigger ? 'ready' : ''} ${isRefreshing ? 'refreshing' : ''}`}
          animate={{
            rotate: isRefreshing ? 360 : shouldTrigger ? 180 : refreshProgress * 180,
            scale: isRefreshing ? 1.2 : 1,
          }}
          transition={{
            rotate: isRefreshing ? { duration: 1, repeat: Infinity, ease: 'linear' } : { duration: 0.3 },
          }}
        >
          {isRefreshing ? '⟳' : '↓'}
        </motion.div>
        <div className="pull-text">
          {isRefreshing ? 'Refreshing...' : shouldTrigger ? 'Release to refresh' : 'Pull to refresh'}
        </div>
      </motion.div>

      <motion.div
        className="content"
        animate={{ y: (isPulling || isRefreshing) ? pullDistance : 0 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default TouchNavigation;
