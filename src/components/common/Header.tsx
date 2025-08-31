import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { MenuItem, SearchEventHandler, User, Notification, MegaMenuCategory, Wishlist, Cart } from '../../types';
import { SearchBar } from './SearchBar';
import AddhishLogo from '../../assets/logo/addhishCombinationMarkLogo.svg';
import './Header.css';

interface HeaderProps {
  user?: User;
  cart?: Cart;
  wishlist?: Wishlist;
  notifications?: Notification[];
  megaMenuData?: MegaMenuCategory[];
  onSearch: SearchEventHandler;
  onCartClick?: () => void;
  onWishlistClick?: () => void;
  onAccountClick?: () => void;
  onNotificationClick?: (notification: Notification) => void;
  onNotificationMarkAsRead?: (notificationId: string) => void;
  onNotificationClearAll?: () => void;
  onMenuClick?: (item: MenuItem) => void;
  onSellerHubClick?: () => void;
  onCustomerServiceClick?: () => void;
  className?: string;
  showPromoBar?: boolean;
  promoMessage?: string;
  onPromoClose?: () => void;
  isCheckoutPage?: boolean;
  showMegaMenu?: boolean;
}

export const Header: React.FC<HeaderProps> = React.memo(({
  user,
  cart,
  onSearch,
  onCartClick,
  onAccountClick,
  onMenuClick,
  className = ''
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
  
  // Enterprise hover intent detection
  const categoriesHoverTimeout = useRef<NodeJS.Timeout | null>(null);
  const accountHoverTimeout = useRef<NodeJS.Timeout | null>(null);

  const navigationLinks: MenuItem[] = useMemo(() => [
    { label: 'Electronics', href: '/categories/electronics' },
    { label: 'Fashion', href: '/categories/fashion' },
    { label: 'Home & Garden', href: '/categories/home-garden' },
    { label: 'Sports', href: '/categories/sports' },
    { label: 'Books', href: '/categories/books' }
  ], []);


  const accountMenuItems = useMemo(() => [
    { label: 'My Account', href: '/account' },
    { label: 'Orders', href: '/orders' },
    { label: 'Wishlist', href: '/wishlist' },
    { label: 'Returns', href: '/returns' },
    { label: 'Settings', href: '/settings' },
    { label: 'Sign Out', href: '/logout' }
  ], []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  // Enterprise hover intent handlers
  const handleCategoriesHoverEnter = useCallback(() => {
    if (categoriesHoverTimeout.current) {
      clearTimeout(categoriesHoverTimeout.current);
    }
    categoriesHoverTimeout.current = setTimeout(() => {
      setShowCategoriesDropdown(true);
    }, 250); // Brief delay to detect intent
  }, []);
  
  const handleCategoriesHoverLeave = useCallback(() => {
    if (categoriesHoverTimeout.current) {
      clearTimeout(categoriesHoverTimeout.current);
    }
    categoriesHoverTimeout.current = setTimeout(() => {
      setShowCategoriesDropdown(false);
    }, 300); // Longer delay to prevent flicker
  }, []);
  
  const handleAccountHoverEnter = useCallback(() => {
    if (!user) return;
    if (accountHoverTimeout.current) {
      clearTimeout(accountHoverTimeout.current);
    }
    accountHoverTimeout.current = setTimeout(() => {
      setShowAccountDropdown(true);
    }, 250);
  }, [user]);
  
  const handleAccountHoverLeave = useCallback(() => {
    if (accountHoverTimeout.current) {
      clearTimeout(accountHoverTimeout.current);
    }
    accountHoverTimeout.current = setTimeout(() => {
      setShowAccountDropdown(false);
    }, 300);
  }, []);

  const handleMenuItemClick = useCallback((item: MenuItem) => {
    onMenuClick?.(item);
    setIsMobileMenuOpen(false);
    setShowAccountDropdown(false);
    setShowCategoriesDropdown(false);
    // Clear any pending hover timeouts
    if (categoriesHoverTimeout.current) {
      clearTimeout(categoriesHoverTimeout.current);
    }
    if (accountHoverTimeout.current) {
      clearTimeout(accountHoverTimeout.current);
    }
  }, [onMenuClick]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.dropdown-container')) {
        setShowAccountDropdown(false);
        setShowCategoriesDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`main-header ${isScrolled ? 'scrolled' : ''} ${className}`}>
      <div className="nav-container">
        {/* Left Section - Logo and Navigation */}
        <div className="nav-left">
          <div className="nav-logo">
            <a href="/" className="logo-link" aria-label="Addhish - Go to homepage">
              <img 
                src={AddhishLogo} 
                alt="Addhish" 
                className="logo-image"
                width="140"
                height="45"
                loading="eager"
                onError={(e) => {
                  // Fallback to text if logo fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.logo-fallback')) {
                    const fallback = document.createElement('span');
                    fallback.className = 'logo-fallback';
                    fallback.textContent = 'Addhish';
                    parent.appendChild(fallback);
                  }
                }}
              />
            </a>
          </div>
          
          <nav className="nav-menu" aria-label="Main navigation">
            <button 
              className="nav-menu-toggle md:hidden"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              type="button"
            >
              <span className="menu-icon" aria-hidden="true">
                {isMobileMenuOpen ? '✕' : '☰'}
              </span>
              <span className="sr-only">
                {isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              </span>
            </button>
            
            <ul className={`nav-links ${isMobileMenuOpen ? 'nav-links-mobile-open' : 'hidden md:flex'}`} id="mobile-menu">
              <li 
                className="dropdown-container"
                onMouseEnter={handleCategoriesHoverEnter}
                onMouseLeave={handleCategoriesHoverLeave}
              >
                <button 
                  className="nav-link nav-dropdown-trigger"
                  onClick={() => setShowCategoriesDropdown(!showCategoriesDropdown)}
                  aria-expanded={showCategoriesDropdown}
                >
                  Categories
                  <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4.5 6L8 9.5L11.5 6H4.5Z"/>
                  </svg>
                </button>
                <div className={`dropdown-menu categories-dropdown ${showCategoriesDropdown ? 'show' : ''}`}>
                  {navigationLinks.map((link, index) => (
                    <a 
                      key={index}
                      href={link.href}
                      className="dropdown-item"
                      onClick={() => handleMenuItemClick(link)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </nav>
        </div>

        {/* Center Section - Search */}
        <div className="nav-search">
          <SearchBar 
            onSearch={onSearch}
            placeholder="Search for products, brands and more..."
            className="header-search"
            showSuggestions={true}
          />
        </div>

        {/* Right Section - Account, Wishlist and Cart */}
        <div className="nav-actions">
          <div 
            className="dropdown-container"
            onMouseEnter={handleAccountHoverEnter}
            onMouseLeave={handleAccountHoverLeave}
          >
            <button 
              className="nav-action-btn"
              onClick={() => user ? setShowAccountDropdown(!showAccountDropdown) : onAccountClick?.()}
              aria-expanded={user ? showAccountDropdown : undefined}
              aria-label={user ? `Account menu for ${user.firstName || 'User'}` : 'Sign in to your account'}
            >
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span className="nav-text">
                {user ? user.firstName || 'Account' : 'Sign In'}
              </span>
              {user && (
                <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M4.5 6L8 9.5L11.5 6H4.5Z"/>
                </svg>
              )}
            </button>
            {user && (
              <div className={`dropdown-menu account-dropdown ${showAccountDropdown ? 'show' : ''}`}>
                <div className="account-info">
                  <div className="account-avatar">
                    <span className="avatar-initials">
                      {user.firstName?.[0]?.toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div className="account-details">
                    <div className="account-name">{user.firstName} {user.lastName}</div>
                    <div className="account-email">{user.email}</div>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                {accountMenuItems.map((item, index) => (
                  <a 
                    key={index}
                    href={item.href}
                    className={`dropdown-item ${item.label === 'Sign Out' ? 'danger' : ''}`}
                    onClick={() => handleMenuItemClick(item)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          
          <button 
            className="nav-action-btn"
            onClick={() => window.location.href = '/wishlist'}
            aria-label="View wishlist"
          >
            <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span className="nav-text">Wishlist</span>
          </button>

          <button 
            className="nav-action-btn"
            onClick={onCartClick}
            aria-label={`Shopping cart with ${cart?.totalItems || 0} items`}
          >
            <div className="cart-icon-wrapper">
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              {(cart?.totalItems || 0) > 0 && (
                <span className="nav-badge" aria-hidden="true">
                  {(cart?.totalItems || 0) > 99 ? '99+' : cart?.totalItems || 0}
                </span>
              )}
            </div>
            <span className="nav-text">Cart</span>
          </button>
        </div>
      </div>
    </header>
  );
});

export default Header;