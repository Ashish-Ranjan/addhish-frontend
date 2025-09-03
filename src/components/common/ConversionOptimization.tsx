import React from 'react';
import { motion } from 'framer-motion';
import './ConversionOptimization.css';

// Trust Badge Component
interface TrustBadgeProps {
  type: 'security' | 'shipping' | 'returns' | 'warranty' | 'verified' | 'ssl' | 'money_back';
  text: string;
  icon?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'minimal' | 'prominent' | 'premium';
  className?: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({
  type,
  text,
  icon,
  size = 'md',
  variant = 'minimal',
  className = ''
}) => {
  const getIcon = () => {
    if (icon) return icon;
    
    switch (type) {
      case 'security': return '🔒';
      case 'shipping': return '🚚';
      case 'returns': return '↩️';
      case 'warranty': return '🛡️';
      case 'verified': return '✅';
      case 'ssl': return '🔐';
      case 'money_back': return '💰';
      default: return '✓';
    }
  };

  return (
    <motion.div
      className={`trust-badge trust-badge-${type} trust-badge-${size} trust-badge-${variant} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <span className="trust-badge-icon">{getIcon()}</span>
      <span className="trust-badge-text">{text}</span>
    </motion.div>
  );
};

// Urgency Indicator Component
interface UrgencyIndicatorProps {
  type: 'limited_time' | 'low_stock' | 'trending' | 'flash_sale' | 'last_chance';
  text: string;
  countdown?: number; // seconds
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export const UrgencyIndicator: React.FC<UrgencyIndicatorProps> = ({
  type,
  text,
  countdown,
  intensity = 'medium',
  className = ''
}) => {
  const [timeLeft, setTimeLeft] = React.useState(countdown || 0);

  React.useEffect(() => {
    if (countdown && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [countdown, timeLeft]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    return `${minutes}m ${secs}s`;
  };

  const getIcon = () => {
    switch (type) {
      case 'limited_time': return '⏰';
      case 'low_stock': return '⚠️';
      case 'trending': return '🔥';
      case 'flash_sale': return '⚡';
      case 'last_chance': return '🚨';
      default: return '⏰';
    }
  };

  return (
    <motion.div
      className={`urgency-indicator urgency-${type} urgency-${intensity} ${className}`}
      animate={{ 
        scale: [1, 1.02, 1],
        opacity: [1, 0.9, 1]
      }}
      transition={{ 
        duration: 2, 
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      <span className="urgency-icon">{getIcon()}</span>
      <span className="urgency-text">{text}</span>
      {countdown && timeLeft > 0 && (
        <motion.span 
          className="urgency-countdown"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {formatTime(timeLeft)}
        </motion.span>
      )}
    </motion.div>
  );
};

// Social Proof Counter Component
interface SocialProofCounterProps {
  type: 'views' | 'purchases' | 'reviews' | 'in_cart';
  count: number;
  timeframe?: string;
  showAnimation?: boolean;
  className?: string;
}

export const SocialProofCounter: React.FC<SocialProofCounterProps> = ({
  type,
  count,
  timeframe = 'today',
  showAnimation = true,
  className = ''
}) => {
  const [displayCount, setDisplayCount] = React.useState(0);

  React.useEffect(() => {
    if (showAnimation && count > 0) {
      const increment = Math.ceil(count / 20);
      const timer = setInterval(() => {
        setDisplayCount(prev => {
          const next = prev + increment;
          return next >= count ? count : next;
        });
      }, 50);

      return () => clearInterval(timer);
    } else {
      setDisplayCount(count);
    }
  }, [count, showAnimation]);

  const getIcon = () => {
    switch (type) {
      case 'views': return '👁️';
      case 'purchases': return '🛒';
      case 'reviews': return '⭐';
      case 'in_cart': return '🔥';
      default: return '👥';
    }
  };

  const getText = () => {
    switch (type) {
      case 'views': return `${displayCount} people viewed this ${timeframe}`;
      case 'purchases': return `${displayCount} bought this ${timeframe}`;
      case 'reviews': return `${displayCount} reviews`;
      case 'in_cart': return `${displayCount} people have this in cart`;
      default: return `${displayCount} interactions`;
    }
  };

  return (
    <motion.div
      className={`social-proof-counter social-proof-${type} ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, type: 'spring', bounce: 0.3 }}
    >
      <span className="social-proof-icon">{getIcon()}</span>
      <span className="social-proof-text">{getText()}</span>
    </motion.div>
  );
};

// Progress Indicator Component
interface ProgressIndicatorProps {
  current: number;
  total: number;
  type: 'stock' | 'sales' | 'funding' | 'progress';
  label?: string;
  showPercentage?: boolean;
  animated?: boolean;
  className?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  current,
  total,
  type,
  label,
  showPercentage = true,
  animated = true,
  className = ''
}) => {
  const percentage = Math.min((current / total) * 100, 100);
  const isLow = percentage < 25;
  const isMedium = percentage >= 25 && percentage < 75;
  const isHigh = percentage >= 75;

  return (
    <div className={`progress-indicator progress-${type} ${className}`}>
      {label && <div className="progress-label">{label}</div>}
      
      <div className="progress-track">
        <motion.div
          className={`progress-fill ${isLow ? 'progress-low' : isMedium ? 'progress-medium' : 'progress-high'}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: animated ? 1.2 : 0, ease: 'easeOut' }}
        />
        
        {type === 'stock' && isLow && (
          <motion.div
            className="progress-pulse"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>
      
      <div className="progress-info">
        {showPercentage && (
          <span className="progress-percentage">{Math.round(percentage)}%</span>
        )}
        <span className="progress-count">{current} of {total}</span>
      </div>
    </div>
  );
};

// Security Badge Component
interface SecurityBadgeProps {
  type: 'ssl' | 'verified_seller' | 'secure_payment' | 'certified';
  className?: string;
}

export const SecurityBadge: React.FC<SecurityBadgeProps> = ({
  type,
  className = ''
}) => {
  const getBadgeInfo = () => {
    switch (type) {
      case 'ssl':
        return { icon: '🔒', text: 'SSL Secured', color: 'green' };
      case 'verified_seller':
        return { icon: '✅', text: 'Verified Seller', color: 'blue' };
      case 'secure_payment':
        return { icon: '🛡️', text: 'Secure Payment', color: 'green' };
      case 'certified':
        return { icon: '🏆', text: 'Certified Product', color: 'gold' };
      default:
        return { icon: '✓', text: 'Secure', color: 'green' };
    }
  };

  const { icon, text, color } = getBadgeInfo();

  return (
    <motion.div
      className={`security-badge security-badge-${color} ${className}`}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', bounce: 0.4 }}
    >
      <span className="security-icon">{icon}</span>
      <span className="security-text">{text}</span>
    </motion.div>
  );
};

// Flash Sale Timer Component
interface FlashSaleTimerProps {
  endTime: Date;
  onExpired?: () => void;
  className?: string;
}

export const FlashSaleTimer: React.FC<FlashSaleTimerProps> = ({
  endTime,
  onExpired,
  className = ''
}) => {
  const [timeLeft, setTimeLeft] = React.useState(0);

  React.useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const end = endTime.getTime();
      const difference = end - now;
      
      if (difference > 0) {
        setTimeLeft(Math.floor(difference / 1000));
      } else {
        setTimeLeft(0);
        onExpired?.();
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    
    return () => clearInterval(timer);
  }, [endTime, onExpired]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(secs).padStart(2, '0')
    };
  };

  const { hours, minutes, seconds } = formatTime(timeLeft);
  const isUrgent = timeLeft < 3600; // Less than 1 hour

  if (timeLeft <= 0) {
    return null;
  }

  return (
    <motion.div
      className={`flash-sale-timer ${isUrgent ? 'urgent' : ''} ${className}`}
      animate={isUrgent ? { scale: [1, 1.02, 1] } : {}}
      transition={{ duration: 1, repeat: Infinity }}
    >
      <div className="timer-label">⚡ Flash Sale Ends In:</div>
      <div className="timer-display">
        <div className="timer-unit">
          <span className="timer-value">{hours}</span>
          <span className="timer-label-sm">Hours</span>
        </div>
        <span className="timer-separator">:</span>
        <div className="timer-unit">
          <span className="timer-value">{minutes}</span>
          <span className="timer-label-sm">Min</span>
        </div>
        <span className="timer-separator">:</span>
        <div className="timer-unit">
          <span className="timer-value">{seconds}</span>
          <span className="timer-label-sm">Sec</span>
        </div>
      </div>
    </motion.div>
  );
};

export default {
  TrustBadge,
  UrgencyIndicator,
  SocialProofCounter,
  ProgressIndicator,
  SecurityBadge,
  FlashSaleTimer
};