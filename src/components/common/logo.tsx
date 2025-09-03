import React from 'react';
import { motion } from 'framer-motion';
import './logo.css';

interface LogoProps {
  text?: string;
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'accent' | 'neutral';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  text = 'MyLogo',
  size = 'medium',
  color = 'primary',
  className = ''
}) => {
  const sizeClasses = {
    small: 'text-lg',
    medium: 'text-2xl',
    large: 'text-4xl'
  };

  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    accent: 'text-accent-600',
    neutral: 'text-neutral-600'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.h1
        className={`font-bold tracking-wide ${sizeClasses[size]} ${colorClasses[color]}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {text}
      </motion.h1>
    </div>
  );
};

export default Logo;
