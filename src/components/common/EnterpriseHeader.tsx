import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { MenuItem, SearchEventHandler, User, Notification, MegaMenuCategory, Wishlist, Cart } from '../../types';
import { SearchBar } from './SearchBar';
import AddhishLogo from '../../assets/logo/addhishCombinationMarkLogo.svg';
import './Header.css';

interface EnterpriseHeaderProps {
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

export const EnterpriseHeader: React.FC<EnterpriseHeaderProps> = React.memo(({
  user,
  cart,
  wishlist,
  notifications = [],
  megaMenuData = [],
  onSearch,
  onCartClick,
  onWishlistClick,
  onAccountClick,
  onNotificationClick,
  onNotificationMarkAsRead,
  onNotificationClearAll,
  onMenuClick,
  onSellerHubClick,
  onCustomerServiceClick,
  className = '',
  showPromoBar = false,
  promoMessage = '',
  onPromoClose,
  isCheckoutPage = false,
  showMegaMenu = true
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showMegaMenuDropdown, setShowMegaMenuDropdown] = useState<string | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const dropdownTimers = useRef<{ [key: string]: NodeJS.Timeout }>({});

  const navigationLinks: MenuItem[] = useMemo(() => [
    { label: 'Electronics', href: '/categories/electronics' },
    { label: 'Fashion', href: '/categories/fashion' },
    { label: 'Home & Garden', href: '/categories/home-garden' },
    { label: 'Sports & Outdoors', href: '/categories/sports-outdoors' },
    { label: 'Books & Media', href: '/categories/books-media' },
    { label: 'Health & Beauty', href: '/categories/health-beauty' },
    { label: 'Automotive', href: '/categories/automotive' },
    { label: 'Business & Industrial', href: '/categories/business-industrial' }
  ], []);

  const sellerLinks: MenuItem[] = useMemo(() => [
    { label: 'Seller Hub', href: '/sellers/hub' },
    { label: 'Start Selling', href: '/sellers/register' },
    { label: 'Seller Dashboard', href: '/sellers/dashboard' },
    { label: 'Performance Analytics', href: '/sellers/analytics' },
    { label: 'Seller Support', href: '/sellers/support' },
    { label: 'Success Stories', href: '/sellers/success-stories' }
  ], []);

  const accountMenuItems = useMemo(() => [
    { label: 'My Profile', href: '/account/profile' },
    { label: 'Order History', href: '/account/orders' },
    { label: 'Wishlist', href: '/account/wishlist' },
    { label: 'Addresses', href: '/account/addresses' },
    { label: 'Payment Methods', href: '/account/payment-methods' },
    { label: 'Returns & Refunds', href: '/account/returns' },
    { label: 'Notifications', href: '/account/notifications' },
    { label: 'Privacy Settings', href: '/account/privacy' },
    { label: 'Help & Support', href: '/help' },
    { label: 'Sign Out', href: '/logout' }
  ], []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setShowAccountDropdown(false);
      setShowCategoriesDropdown(false);
      setShowNotificationDropdown(false);
      setShowMegaMenuDropdown(null);
    }
  }, [isMobileMenuOpen]);

  const handleMenuItemClick = useCallback((item: MenuItem) => {
    onMenuClick?.(item);
    setIsMobileMenuOpen(false);
    setShowAccountDropdown(false);
    setShowCategoriesDropdown(false);
    setShowNotificationDropdown(false);
    setShowMegaMenuDropdown(null);
  }, [onMenuClick]);

  // Enhanced dropdown management with timers
  const handleDropdownEnter = useCallback((dropdown: string) => {
    if (dropdownTimers.current[dropdown]) {
      clearTimeout(dropdownTimers.current[dropdown]);
    }
    
    switch (dropdown) {
      case 'categories':
        setShowCategoriesDropdown(true);
        break;
      case 'account':
        if (user) setShowAccountDropdown(true);
        break;
      case 'notifications':
        if (user) setShowNotificationDropdown(true);
        break;
      default:
        if (dropdown.startsWith('mega-')) {
          setShowMegaMenuDropdown(dropdown.replace('mega-', ''));
        }
    }
  }, [user]);

  const handleDropdownLeave = useCallback((dropdown: string) => {
    dropdownTimers.current[dropdown] = setTimeout(() => {
      switch (dropdown) {
        case 'categories':
          setShowCategoriesDropdown(false);
          break;
        case 'account':
          setShowAccountDropdown(false);
          break;
        case 'notifications':
          setShowNotificationDropdown(false);
          break;
        default:
          if (dropdown.startsWith('mega-')) {
            setShowMegaMenuDropdown(null);
          }
      }
    }, 300);
  }, []);

  // Notification handlers
  const unreadNotifications = useMemo(() => 
    notifications.filter(n => !n.isRead), [notifications]);
  
  const importantNotifications = useMemo(() => 
    notifications.filter(n => n.isImportant && !n.isRead), [notifications]);

  const handleNotificationClick = useCallback((notification: Notification) => {
    onNotificationClick?.(notification);
    if (!notification.isRead) {
      onNotificationMarkAsRead?.(notification.id);
    }
    setShowNotificationDropdown(false);
  }, [onNotificationClick, onNotificationMarkAsRead]);

  // Cart and Wishlist counts
  const cartItemCount = cart?.totalItems || 0;
  const wishlistItemCount = wishlist?.totalItems || 0;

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
      if (!target.closest('.dropdown-container') && !target.closest('.search-container')) {
        setShowAccountDropdown(false);
        setShowCategoriesDropdown(false);
        setShowNotificationDropdown(false);
        setShowMegaMenuDropdown(null);
        setSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      Object.values(dropdownTimers.current).forEach(timer => {
        clearTimeout(timer);
      });
    };
  }, []);

  return (
    <>
      {/* Promotional Banner */}
      {showPromoBar && promoMessage && (
        <div className="promo-bar">
          <div className="promo-content">
            <div className="promo-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8.5 2.5a.5.5 0 00-1 0V3h-.5a.5.5 0 000 1H7v.5a.5.5 0 001 0V4h.5a.5.5 0 000-1H8v-.5z" />
              </svg>
            </div>
            <span className="promo-text">{promoMessage}</span>
            <a href="/deals" className="promo-cta">Shop Now</a>
            {onPromoClose && (
              <button 
                className="promo-close" 
                onClick={onPromoClose}
                aria-label="Close promotional banner"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M.293.293a1 1 0 011.414 0L8 6.586 14.293.293a1 1 0 111.414 1.414L9.414 8l6.293 6.293a1 1 0 01-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 01-1.414-1.414L6.586 8 .293 1.707a1 1 0 010-1.414z"/>
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
      
      <header className={`main-header enterprise ${isScrolled ? 'scrolled' : ''} ${isCheckoutPage ? 'checkout-mode' : ''} ${className}`}>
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
              
              {!isCheckoutPage && (
                <ul className={`nav-links ${isMobileMenuOpen ? 'nav-links-mobile-open' : 'hidden md:flex'}`} id="mobile-menu">
                  <li className="dropdown-container">
                    <button 
                      className="nav-link nav-dropdown-trigger"
                      onMouseEnter={() => handleDropdownEnter('categories')}
                      onMouseLeave={() => handleDropdownLeave('categories')}
                      onClick={() => setShowCategoriesDropdown(!showCategoriesDropdown)}
                    >
                      <svg className="nav-icon-sm" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M1.5 3.5A1.5 1.5 0 013 2h10a1.5 1.5 0 011.5 1.5v6A1.5 1.5 0 0113 11H3a1.5 1.5 0 01-1.5-1.5v-6zM3 3a.5.5 0 00-.5.5v6a.5.5 0 00.5.5h10a.5.5 0 00.5-.5v-6a.5.5 0 00-.5-.5H3z"/>
                        <path d="M2 14.5a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5z"/>
                      </svg>
                      All Categories
                      <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M4.5 6L8 9.5L11.5 6H4.5Z"/>
                      </svg>
                    </button>
                    {showCategoriesDropdown && showMegaMenu && (
                      <div className="mega-menu categories-mega-menu">
                        <div className="mega-menu-content">
                          <div className="mega-menu-categories">
                            {navigationLinks.map((link, index) => (
                              <div key={index} className="mega-category-section">
                                <h3 className="mega-category-title">
                                  <a href={link.href} onClick={() => handleMenuItemClick(link)}>
                                    {link.label}
                                  </a>
                                </h3>
                                {megaMenuData.find(cat => cat.name === link.label)?.subcategories.map((sub, subIndex) => (
                                  <div key={subIndex} className="mega-subcategory">
                                    <h4 className="mega-subcategory-title">
                                      <a href={sub.href}>{sub.name}</a>
                                    </h4>
                                    <ul className="mega-subcategory-items">
                                      {sub.items.slice(0, 5).map((item, itemIndex) => (
                                        <li key={itemIndex}>
                                          <a href={item.href} className="mega-item-link">
                                            {item.name}
                                            {item.badge && <span className="item-badge">{item.badge}</span>}
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                          <div className="mega-menu-featured">
                            <h3>Trending Now</h3>
                            <div className="featured-products-grid">
                              <div className="featured-promo">
                                <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=120&fit=crop" alt="Electronics Sale" />
                                <div className="promo-content">
                                  <h4>Electronics Sale</h4>
                                  <p>Up to 50% off</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                  
                  <li className="dropdown-container">
                    <button 
                      className="nav-link nav-dropdown-trigger"
                      onClick={() => onSellerHubClick?.()}
                    >
                      <svg className="nav-icon-sm" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8.5 4.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
                        <path d="M3 8l4-4 4 4v5a1 1 0 01-1 1H4a1 1 0 01-1-1V8z"/>
                      </svg>
                      Seller Hub
                    </button>
                  </li>
                  
                  <li>
                    <a href="/customer-service" className="nav-link" onClick={() => onCustomerServiceClick?.()}>
                      <svg className="nav-icon-sm" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 16A8 8 0 108 0a8 8 0 000 16zm.93-9.412l-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 100-2 1 1 0 000 2z"/>
                      </svg>
                      Customer Service
                    </a>
                  </li>
                </ul>
              )}
            </nav>
          </div>

          {/* Center Section - Enhanced Search */}
          <div className={`nav-search ${searchFocused ? 'search-focused' : ''}`}>
            <div className="search-container">
              <SearchBar 
                onSearch={onSearch}
                placeholder={isCheckoutPage ? "Search help articles..." : "Search for products, brands and more..."}
                className="header-search"
                showSuggestions={!isCheckoutPage}
                showRecentSearches={!isCheckoutPage}
                showTrending={!isCheckoutPage}
                showSmartSuggestions={!isCheckoutPage}
                maxSuggestions={8}
              />
              <div className="search-categories-filter hidden lg:flex">
                <select className="category-filter-select" defaultValue="">
                  <option value="">All Categories</option>
                  {navigationLinks.map((link, index) => (
                    <option key={index} value={link.href.split('/').pop()}>
                      {link.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right Section - Notifications, Account, Wishlist and Cart */}
          <div className="nav-actions">
            {/* Notifications */}
            {user && (
              <div className="dropdown-container">
                <button 
                  className="nav-notifications"
                  onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                  onMouseEnter={() => handleDropdownEnter('notifications')}
                  onMouseLeave={() => handleDropdownLeave('notifications')}
                  aria-label={`Notifications (${unreadNotifications.length} unread)`}
                >
                  <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                  </svg>
                  {unreadNotifications.length > 0 && (
                    <span className="notification-badge">
                      {unreadNotifications.length > 99 ? '99+' : unreadNotifications.length}
                    </span>
                  )}
                  {importantNotifications.length > 0 && (
                    <span className="notification-important-indicator"></span>
                  )}
                </button>
                {showNotificationDropdown && (
                  <div className="dropdown-menu notifications-dropdown">
                    <div className="notification-header">
                      <h3>Notifications</h3>
                      {unreadNotifications.length > 0 && (
                        <button 
                          className="clear-all-btn"
                          onClick={onNotificationClearAll}
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>
                    <div className="notification-list">
                      {notifications.length > 0 ? (
                        notifications.slice(0, 5).map((notification) => (
                          <div 
                            key={notification.id}
                            className={`notification-item ${
                              !notification.isRead ? 'unread' : ''
                            } ${
                              notification.isImportant ? 'important' : ''
                            }`}
                            onClick={() => handleNotificationClick(notification)}
                          >
                            <div className="notification-icon">
                              {notification.type === 'order' && (
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
                                </svg>
                              )}
                              {notification.type === 'promo' && (
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                  <path d="M8.5 2.5a.5.5 0 00-1 0V3h-.5a.5.5 0 000 1H7v.5a.5.5 0 001 0V4h.5a.5.5 0 000-1H8v-.5z" />
                                </svg>
                              )}
                            </div>
                            <div className="notification-content">
                              <div className="notification-title">{notification.title}</div>
                              <div className="notification-message">{notification.message}</div>
                              <div className="notification-time">
                                {new Date(notification.timestamp).toLocaleDateString()}
                              </div>
                            </div>
                            {!notification.isRead && (
                              <div className="notification-unread-indicator"></div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="notification-empty">
                          <p>No notifications</p>
                        </div>
                      )}
                    </div>
                    {notifications.length > 5 && (
                      <div className="notification-footer">
                        <a href="/account/notifications" className="view-all-btn">
                          View all notifications
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
            
            {/* Account */}
            <div className="dropdown-container">
              <button 
                className="nav-account"
                onClick={() => user ? setShowAccountDropdown(!showAccountDropdown) : onAccountClick?.()}
                onMouseEnter={() => handleDropdownEnter('account')}
                onMouseLeave={() => handleDropdownLeave('account')}
                aria-label={user ? `Account menu for ${user.firstName || 'User'}` : 'Sign in to your account'}
              >
                {user ? (
                  <div className="account-avatar-mini">
                    {user.profilePicture ? (
                      <img src={user.profilePicture} alt={user.firstName} className="avatar-image" />
                    ) : (
                      <span className="avatar-initials">
                        {user.firstName?.[0]?.toUpperCase() || 'U'}
                      </span>
                    )}
                  </div>
                ) : (
                  <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                )}
                <span className="nav-text hidden lg:inline">
                  {user ? `Hi, ${user.firstName || 'User'}` : 'Sign In'}
                </span>
                {user && (
                  <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4.5 6L8 9.5L11.5 6H4.5Z"/>
                  </svg>
                )}
              </button>
              {user && showAccountDropdown && (
                <div className="dropdown-menu account-dropdown">
                  <div className="account-info">
                    <div className="account-avatar">
                      {user.profilePicture ? (
                        <img src={user.profilePicture} alt={user.firstName} className="avatar-image" />
                      ) : (
                        <span className="avatar-initials">
                          {user.firstName?.[0]?.toUpperCase() || 'U'}
                        </span>
                      )}
                    </div>
                    <div className="account-details">
                      <div className="account-name">{user.firstName} {user.lastName}</div>
                      <div className="account-email">{user.email}</div>
                      {user.role && (
                        <div className="account-role">
                          <span className={`role-badge ${user.role.toLowerCase()}`}>
                            {user.role}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  {accountMenuItems.map((item, index) => (
                    <a 
                      key={index}
                      href={item.href}
                      className={`dropdown-item ${
                        item.label === 'Sign Out' ? 'danger' : ''
                      } ${
                        item.label === 'Order History' && cart?.totalItems ? 'has-indicator' : ''
                      }`}
                      onClick={() => handleMenuItemClick(item)}
                    >
                      {item.label === 'Order History' && (
                        <svg className="item-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M3 2.5a.5.5 0 01.5-.5h9a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-9a.5.5 0 01-.5-.5v-1z" />
                        </svg>
                      )}
                      {item.label === 'Wishlist' && (
                        <svg className="item-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M4.5 1a2.5 2.5 0 00-2.45 3.02.5.5 0 00.49.48h11.92a.5.5 0 00.49-.48A2.5 2.5 0 0012 1a2.5 2.5 0 00-2.5 2.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5A2.5 2.5 0 004.5 1z" />
                        </svg>
                      )}
                      {item.label}
                      {item.label === 'Wishlist' && wishlistItemCount > 0 && (
                        <span className="item-count">{wishlistItemCount}</span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            {/* Wishlist */}
            <button 
              className="nav-wishlist"
              onClick={() => onWishlistClick?.() || (window.location.href = '/wishlist')}
              aria-label={`View wishlist (${wishlistItemCount} items)`}
            >
              <div className="wishlist-icon-wrapper">
                <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                {wishlistItemCount > 0 && (
                  <span className={`wishlist-badge ${wishlistItemCount > 0 ? 'wishlist-badge-visible' : ''}`} aria-hidden="true">
                    {wishlistItemCount > 99 ? '99+' : wishlistItemCount}
                  </span>
                )}
              </div>
              <span className="nav-text hidden lg:inline">Wishlist</span>
            </button>

            {/* Cart */}
            <button 
              className="nav-cart premium"
              onClick={onCartClick}
              aria-label={`Shopping cart with ${cartItemCount} items${cart?.totalAmount ? ` (₹${cart.totalAmount})` : ''}`}
            >
              <div className="cart-icon-wrapper">
                <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                {cartItemCount > 0 && (
                  <span className={`cart-badge ${cartItemCount > 0 ? 'cart-badge-visible' : ''}`} aria-hidden="true">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                )}
              </div>
              <div className="nav-text-wrapper hidden lg:flex">
                <span className="nav-text">Cart</span>
                {cart?.totalAmount && (
                  <span className="cart-total">₹{cart.totalAmount.toLocaleString()}</span>
                )}
              </div>
            </button>
          </div>
        </div>
        
        {/* Quick Access Bar (visible on checkout) */}
        {isCheckoutPage && (
          <div className="checkout-progress-bar">
            <div className="progress-steps">
              <div className="progress-step active">
                <span className="step-number">1</span>
                <span className="step-label">Cart</span>
              </div>
              <div className="progress-step">
                <span className="step-number">2</span>
                <span className="step-label">Address</span>
              </div>
              <div className="progress-step">
                <span className="step-number">3</span>
                <span className="step-label">Payment</span>
              </div>
              <div className="progress-step">
                <span className="step-number">4</span>
                <span className="step-label">Review</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
});

EnterpriseHeader.displayName = 'EnterpriseHeader';

export default EnterpriseHeader;