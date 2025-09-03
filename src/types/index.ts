// Core API Types
export interface Product {
  id: string;
  name: string;
  description?: string;
  category_id: string;
  gender?: string;
  price: number;
  stock: number;
  images: string[];
  tags: string[];
  attributes: Record<string, string | number | boolean | string[]>;
  created_at: Date;
  owner_id?: string;
  status: ProductStatus;
  published_at?: Date | null;
  unpublished_at?: Date | null;
  is_visible: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  is_active: boolean;
  parent_id?: string | null;
  sort_order?: number | null;
  children?: Category[];
  is_deleted: boolean;
  deleted_at?: Date | null;
  created_by?: string | null;
  updated_by?: string | null;
  created_at?: Date | null;
  updated_at?: Date | null;
  name_en?: string | null;
  name_hi?: string | null;
}

export enum ProductStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  UNPUBLISHED = 'UNPUBLISHED'
}

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profilePicture?: string;
  role?: UserRole;
  isActive: boolean;
  createdAt: Date;
}

export enum UserRole {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  ADMIN = 'ADMIN'
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface Cart {
  id: string;
  userId?: string;
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  updatedAt: Date;
}

// Component Prop Types
export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  showActions?: boolean;
  className?: string;
}

export interface CategoryCardProps {
  category: Category;
  itemCount?: number;
  onClick?: (category: Category) => void;
  className?: string;
}

export interface SearchBarProps {
  onSearch: (query: string) => void;
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  placeholder?: string;
  className?: string;
  showSuggestions?: boolean;
  showRecentSearches?: boolean;
  showTrending?: boolean;
  showSmartSuggestions?: boolean;
  maxSuggestions?: number;
  recentSearches?: RecentSearch[];
  trendingSearches?: TrendingSearch[];
  onClearRecentSearches?: () => void;
}

export interface SearchSuggestion {
  id: string;
  text: string;
  type: 'product' | 'category' | 'search';
  image?: string;
  metadata?: {
    price?: number;
    stock?: number;
    trending?: boolean;
    score?: number;
    recent?: boolean;
    popular?: boolean;
    resultCount?: number;
    timestamp?: Date;
    trendDirection?: 'up' | 'down' | 'new';
    trendChange?: number;
    inStock?: boolean;
  };
}

// Homepage Specific Types
export interface HeroStats {
  products: string;
  customers: string;
  sellers: string;
}

export interface TrustFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    rating: number;
  };
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface PaymentMethod {
  name: string;
  icon: string;
  alt: string;
}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

// Loading and Error States
export interface LoadingState {
  isLoading: boolean;
  error?: string | null;
}

export interface ComponentState<T = unknown> extends LoadingState {
  data?: T;
}

// Error Types
export interface ApiError {
  code: string;
  message: string;
  field?: string;
  details?: Record<string, unknown>;
}

export interface ValidationError extends ApiError {
  field: string;
  value?: unknown;
}

export interface NetworkError {
  message: string;
  status?: number;
  statusText?: string;
}

export type AppError = ApiError | ValidationError | NetworkError | Error;

// Form Types
export interface SearchFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'created_desc';
  tags?: string[];
}

export interface ProductSearchInput {
  query?: string;
  filters?: SearchFilters;
  page?: number;
  limit?: number;
}

// Navigation Types
export interface NavLink {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface MenuItem extends NavLink {
  children?: MenuItem[];
}

// Auth Types
export interface AuthState {
  isAuthenticated: boolean;
  user?: User | null;
  token?: string | null;
}

// Common UI Props
export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ClickableProps extends BaseProps {
  onClick?: () => void;
  disabled?: boolean;
}

export interface FormProps extends BaseProps {
  onSubmit?: (event: React.FormEvent) => void;
}

// Event Handlers
export type ProductEventHandler = (product: Product) => void;
export type CategoryEventHandler = (category: Category) => void;
export type SearchEventHandler = (query: string) => void;
export type CartEventHandler = (item: CartItem) => void;

// Notification Types
export interface Notification {
  id: string;
  type: 'order' | 'promo' | 'system' | 'security' | 'recommendation';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  isImportant: boolean;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: {
    orderId?: string;
    productId?: string;
    discountCode?: string;
    image?: string;
  };
}

// Mega Menu Types
export interface MegaMenuCategory {
  id: string;
  name: string;
  href: string;
  featured?: boolean;
  subcategories: {
    id: string;
    name: string;
    href: string;
    items: {
      id: string;
      name: string;
      href: string;
      description?: string;
      badge?: string;
    }[];
  }[];
  featuredProducts?: {
    id: string;
    name: string;
    price: number;
    image: string;
    href: string;
  }[];
  promotions?: {
    id: string;
    title: string;
    description: string;
    image: string;
    href: string;
  }[];
}

// Search Enhancement Types
export interface RecentSearch {
  id: string;
  query: string;
  timestamp: Date;
  resultCount: number;
}

export interface TrendingSearch {
  id: string;
  query: string;
  trend: 'up' | 'down' | 'new';
  change: number;
}

export interface SmartSuggestion extends SearchSuggestion {
  highlighted?: string;
  category?: string;
  tags?: string[];
  popularity?: number;
  inStock?: boolean;
}

// Wishlist Types
export interface WishlistItem {
  id: string;
  productId: string;
  product: Product;
  addedAt: Date;
  isAvailable: boolean;
  priceChanged: boolean;
  originalPrice?: number;
}

export interface Wishlist {
  id: string;
  userId: string;
  items: WishlistItem[];
  totalItems: number;
  updatedAt: Date;
}

// Constants
export const CURRENCY = '₹';
export const DEFAULT_PRODUCT_IMAGE = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&auto=format';
export const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1494790108755-2616b6833533?w=150&h=150&fit=crop&auto=format';

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;