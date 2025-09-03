import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
import * as ApolloReactHooks from '@apollo/client/react';
export type Maybe<T> = T | null | undefined;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTimeISO: { input: string; output: string; }
  JSON: { input: any; output: any; }
  JSONObject: { input: any; output: any; }
};

export type AddItemToWishlistInput = {
  currency?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  notification_price?: InputMaybe<Scalars['Float']['input']>;
  price_at_addition?: InputMaybe<Scalars['Float']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
  product_id: Scalars['String']['input'];
  variant_id?: InputMaybe<Scalars['String']['input']>;
};

export type AddressInput = {
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  line1: Scalars['String']['input'];
  line2?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  postalCode: Scalars['String']['input'];
  state: Scalars['String']['input'];
};

export type AdjustStockInput = {
  movementType: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  performedBy: Scalars['String']['input'];
  productId: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  reason: Scalars['String']['input'];
  referenceId?: InputMaybe<Scalars['String']['input']>;
  referenceType?: InputMaybe<Scalars['String']['input']>;
  unitCost?: InputMaybe<Scalars['Float']['input']>;
  variantId?: InputMaybe<Scalars['String']['input']>;
  warehouseId: Scalars['String']['input'];
};

export type AdvancedSearchInput = {
  attributes?: InputMaybe<Scalars['String']['input']>;
  category_id?: InputMaybe<Scalars['String']['input']>;
  context?: InputMaybe<SearchContext>;
  includeFacets?: InputMaybe<Scalars['Boolean']['input']>;
  includeSuggestions?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  maxPrice?: InputMaybe<Scalars['Float']['input']>;
  minPrice?: InputMaybe<Scalars['Float']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  sortBy?: InputMaybe<Scalars['String']['input']>;
  sortOrder?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type AttributeFacet = {
  __typename?: 'AttributeFacet';
  name: Scalars['String']['output'];
  values: Array<FacetBucket>;
};

export type BestPromotionsResultGql = {
  __typename?: 'BestPromotionsResultGQL';
  appliedPromotions: Array<PromotionApplicationResultGql>;
  finalAmount: Scalars['Float']['output'];
  totalDiscount: Scalars['Float']['output'];
};

export type BulkNotificationInput = {
  category: NotificationCategory;
  content: Scalars['String']['input'];
  templateKey?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  type: NotificationType;
  userIds: Array<Scalars['ID']['input']>;
};

export type BulkNotificationResult = {
  __typename?: 'BulkNotificationResult';
  failures: Array<Scalars['String']['output']>;
  successfulNotifications: Array<Notification>;
  totalFailed: Scalars['Int']['output'];
  totalSent: Scalars['Int']['output'];
};

export type BulkPromotionErrorGql = {
  __typename?: 'BulkPromotionErrorGQL';
  index: Scalars['Int']['output'];
  message: Scalars['String']['output'];
  promotionId?: Maybe<Scalars['String']['output']>;
};

export type BulkPromotionResultGql = {
  __typename?: 'BulkPromotionResultGQL';
  errors: Array<BulkPromotionErrorGql>;
  failed: Scalars['Int']['output'];
  processed: Scalars['Int']['output'];
  results?: Maybe<Array<Promotion>>;
  succeeded: Scalars['Int']['output'];
  success: Scalars['Boolean']['output'];
};

export type Cart = {
  __typename?: 'Cart';
  currency: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  items: Array<CartItem>;
  lockedUntil?: Maybe<Scalars['DateTimeISO']['output']>;
  sessionId?: Maybe<Scalars['String']['output']>;
  /** Minor units */
  shipping: Scalars['Int']['output'];
  /** Minor units */
  subtotal: Scalars['Int']['output'];
  /** Minor units */
  tax: Scalars['Int']['output'];
  /** Minor units */
  total: Scalars['Int']['output'];
  updated_at: Scalars['DateTimeISO']['output'];
  userId?: Maybe<Scalars['String']['output']>;
};

export type CartDiscountContextInput = {
  appliedCoupons?: InputMaybe<Array<Scalars['String']['input']>>;
  cartId: Scalars['String']['input'];
  currency: Scalars['String']['input'];
  customerId?: InputMaybe<Scalars['String']['input']>;
  customerInfo?: InputMaybe<CustomerInfoInput>;
  existingPromotions?: InputMaybe<Array<Scalars['String']['input']>>;
  items: Array<CartItemInput>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
  shippingAmount?: InputMaybe<Scalars['Float']['input']>;
  subtotal: Scalars['Float']['input'];
  taxAmount?: InputMaybe<Scalars['Float']['input']>;
};

export type CartItem = {
  __typename?: 'CartItem';
  attributes: Scalars['JSONObject']['output'];
  created_at: Scalars['DateTimeISO']['output'];
  currency: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  productId: Scalars['ID']['output'];
  qty: Scalars['Int']['output'];
  title?: Maybe<Scalars['String']['output']>;
  /** Minor units (e.g., paise) */
  unitPrice: Scalars['Int']['output'];
  updated_at: Scalars['DateTimeISO']['output'];
  variantId: Scalars['ID']['output'];
};

export type CartItemInput = {
  brandId?: InputMaybe<Scalars['String']['input']>;
  categoryId: Scalars['String']['input'];
  isOnSale?: InputMaybe<Scalars['Boolean']['input']>;
  productId: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  sku?: InputMaybe<Scalars['String']['input']>;
  totalPrice: Scalars['Float']['input'];
  unitPrice: Scalars['Float']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};

export type Category = {
  __typename?: 'Category';
  children?: Maybe<Array<Category>>;
  created_at?: Maybe<Scalars['DateTimeISO']['output']>;
  created_by?: Maybe<Scalars['String']['output']>;
  deleted_at?: Maybe<Scalars['DateTimeISO']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  is_active: Scalars['Boolean']['output'];
  is_deleted: Scalars['Boolean']['output'];
  localizedName: Scalars['String']['output'];
  name: Scalars['String']['output'];
  name_en?: Maybe<Scalars['String']['output']>;
  name_hi?: Maybe<Scalars['String']['output']>;
  parent_id?: Maybe<Scalars['String']['output']>;
  productCount: Scalars['Float']['output'];
  slug: Scalars['String']['output'];
  sort_order?: Maybe<Scalars['Float']['output']>;
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
  updated_by?: Maybe<Scalars['String']['output']>;
};


export type CategoryLocalizedNameArgs = {
  lang?: InputMaybe<Scalars['String']['input']>;
};

export type CategoryImportOptions = {
  dryRun?: InputMaybe<Scalars['Boolean']['input']>;
  skipValidation?: InputMaybe<Scalars['Boolean']['input']>;
  stopOnError?: InputMaybe<Scalars['Boolean']['input']>;
  updateExisting?: InputMaybe<Scalars['Boolean']['input']>;
  upsert?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CategoryImportResult = {
  __typename?: 'CategoryImportResult';
  created: Scalars['Int']['output'];
  errors: Array<ImportError>;
  processed: Scalars['Int']['output'];
  success: Scalars['Boolean']['output'];
  updated: Scalars['Int']['output'];
};

export type CategoryImportRow = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  name_en?: InputMaybe<Scalars['String']['input']>;
  name_hi?: InputMaybe<Scalars['String']['input']>;
  parent_id?: InputMaybe<Scalars['String']['input']>;
  parent_slug?: InputMaybe<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
};

export type CategoryInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  is_active?: Scalars['Boolean']['input'];
  name: Scalars['String']['input'];
  name_en?: InputMaybe<Scalars['String']['input']>;
  name_hi?: InputMaybe<Scalars['String']['input']>;
  parent_id?: InputMaybe<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
};

export type CategoryPreference = {
  __typename?: 'CategoryPreference';
  category: NotificationCategory;
  email: Scalars['Boolean']['output'];
  in_app: Scalars['Boolean']['output'];
  push: Scalars['Boolean']['output'];
  sms: Scalars['Boolean']['output'];
};

export type CategoryPreferenceInput = {
  category: NotificationCategory;
  email?: InputMaybe<Scalars['Boolean']['input']>;
  inApp?: InputMaybe<Scalars['Boolean']['input']>;
  push?: InputMaybe<Scalars['Boolean']['input']>;
  sms?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CategoryTurnover = {
  __typename?: 'CategoryTurnover';
  categoryId: Scalars['String']['output'];
  categoryName: Scalars['String']['output'];
  productCount: Scalars['Int']['output'];
  turnoverRate: Scalars['Float']['output'];
};

export type CategoryUpdateInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  name_en?: InputMaybe<Scalars['String']['input']>;
  name_hi?: InputMaybe<Scalars['String']['input']>;
  parent_id?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type ChannelPreference = {
  __typename?: 'ChannelPreference';
  channel: NotificationType;
  contact_info?: Maybe<Scalars['String']['output']>;
  enabled: Scalars['Boolean']['output'];
  quiet_hours_end?: Maybe<Array<Scalars['String']['output']>>;
  quiet_hours_start?: Maybe<Array<Scalars['String']['output']>>;
  timezone?: Maybe<Scalars['String']['output']>;
};

export type ChannelPreferenceInput = {
  channel: NotificationType;
  contactInfo?: InputMaybe<Scalars['String']['input']>;
  enabled: Scalars['Boolean']['input'];
  quietHoursEnd?: InputMaybe<Scalars['String']['input']>;
  quietHoursStart?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
};

export type CheckoutGql = {
  __typename?: 'CheckoutGQL';
  cartId: Scalars['ID']['output'];
  currency: Scalars['String']['output'];
  discountTotal: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  selectedShippingId?: Maybe<Scalars['ID']['output']>;
  shipping: Scalars['Int']['output'];
  shippingOptions: Array<ShippingMethodGql>;
  subtotal: Scalars['Int']['output'];
  tax: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
};

export type CompletePasswordResetInput = {
  newPassword: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type Coupon = {
  __typename?: 'Coupon';
  code: Scalars['String']['output'];
  expiresAt?: Maybe<Scalars['DateTimeISO']['output']>;
  generatedAt: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  maxUses?: Maybe<Scalars['Int']['output']>;
  promotionId: Scalars['String']['output'];
  usageCount: Scalars['Int']['output'];
  usedAt?: Maybe<Scalars['DateTimeISO']['output']>;
  usedBy?: Maybe<Scalars['String']['output']>;
  usedInOrder?: Maybe<Scalars['String']['output']>;
};

export type CouponGenerationInput = {
  count: Scalars['Int']['input'];
  excludeSimilar?: Scalars['Boolean']['input'];
  expiresAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
  includeLetters?: Scalars['Boolean']['input'];
  includeNumbers?: Scalars['Boolean']['input'];
  length?: Scalars['Int']['input'];
  maxUses?: InputMaybe<Scalars['Int']['input']>;
  prefix?: InputMaybe<Scalars['String']['input']>;
  promotionId: Scalars['String']['input'];
};

export type CouponValidationGql = {
  __typename?: 'CouponValidationGQL';
  coupon?: Maybe<Coupon>;
  errors?: Maybe<Array<Scalars['String']['output']>>;
  isValid: Scalars['Boolean']['output'];
  promotion?: Maybe<Promotion>;
};

export type CreateOrderInput = {
  billingAddress: OrderAddressInput;
  currency?: Scalars['String']['input'];
  customerEmail?: InputMaybe<Scalars['String']['input']>;
  customerPhone?: InputMaybe<Scalars['String']['input']>;
  discountAmount?: Scalars['Float']['input'];
  items: Array<OrderItemInput>;
  notes?: InputMaybe<Scalars['String']['input']>;
  referenceNumber?: InputMaybe<Scalars['String']['input']>;
  shippingAddress: OrderAddressInput;
  shippingAmount?: Scalars['Float']['input'];
  subtotal: Scalars['Float']['input'];
  taxAmount?: Scalars['Float']['input'];
  totalAmount: Scalars['Float']['input'];
  userId: Scalars['String']['input'];
};

export type CreatePriceAlertInput = {
  currency: Scalars['String']['input'];
  current_price: Scalars['Float']['input'];
  item_id: Scalars['String']['input'];
  metadata?: InputMaybe<Scalars['String']['input']>;
  notification_method: Scalars['String']['input'];
  product_id: Scalars['String']['input'];
  target_price: Scalars['Float']['input'];
  variant_id?: InputMaybe<Scalars['String']['input']>;
  wishlist_id: Scalars['String']['input'];
};

export type CreatePromotionInput = {
  applyAutomatically?: Scalars['Boolean']['input'];
  conditions?: InputMaybe<Array<PromotionConditionInput>>;
  customerEligibility: CustomerEligibilityInput;
  description?: InputMaybe<Scalars['String']['input']>;
  discountAction: DiscountActionInput;
  endDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  internalNotes?: InputMaybe<Scalars['String']['input']>;
  maxOrderAmount?: InputMaybe<Scalars['Float']['input']>;
  maxTotalUses?: InputMaybe<Scalars['Int']['input']>;
  maxUsesPerCustomer?: InputMaybe<Scalars['Int']['input']>;
  maxUsesPerDay?: InputMaybe<Scalars['Int']['input']>;
  minOrderAmount?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  priority?: Scalars['Int']['input'];
  requiredCoupons?: InputMaybe<Array<Scalars['String']['input']>>;
  stackable?: Scalars['Boolean']['input'];
  startDate: Scalars['DateTimeISO']['input'];
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  target: PromotionTargetInput;
  usageLimitType?: UsageLimitType;
};

export type CreateSupplierInput = {
  address: Scalars['String']['input'];
  city: Scalars['String']['input'];
  code: Scalars['String']['input'];
  contactPerson: Scalars['String']['input'];
  country: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  metadata?: InputMaybe<Scalars['JSONObject']['input']>;
  name: Scalars['String']['input'];
  paymentTerms: Scalars['Int']['input'];
  phone: Scalars['String']['input'];
  postalCode?: InputMaybe<Scalars['String']['input']>;
  state: Scalars['String']['input'];
  taxId?: InputMaybe<Scalars['String']['input']>;
};

export type CreateTemplateInput = {
  category: NotificationCategory;
  content: Array<TemplateContentInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  key: Scalars['String']['input'];
  name: Scalars['String']['input'];
  variables?: InputMaybe<Array<TemplateVariableInput>>;
};

export type CreateWarehouseInput = {
  address: Scalars['String']['input'];
  capacity?: InputMaybe<Scalars['Float']['input']>;
  city: Scalars['String']['input'];
  code: Scalars['String']['input'];
  country: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  isActive?: Scalars['Boolean']['input'];
  name: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  state: Scalars['String']['input'];
};

export type CreateWishlistInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  settings?: InputMaybe<WishlistSettingsInput>;
  type?: InputMaybe<WishlistType>;
};

export type CustomerEligibility = {
  __typename?: 'CustomerEligibility';
  customerGroups?: Maybe<Array<Scalars['String']['output']>>;
  customerIds?: Maybe<Array<Scalars['String']['output']>>;
  excludeCustomersWithActivePromotions: Scalars['Boolean']['output'];
  loyaltyTier?: Maybe<Scalars['String']['output']>;
  minLifetimeSpend?: Maybe<Scalars['Float']['output']>;
  minPreviousOrders?: Maybe<Scalars['Int']['output']>;
  type: CustomerEligibilityType;
};

export type CustomerEligibilityInput = {
  customerGroups?: InputMaybe<Array<Scalars['String']['input']>>;
  customerIds?: InputMaybe<Array<Scalars['String']['input']>>;
  excludeCustomersWithActivePromotions?: Scalars['Boolean']['input'];
  loyaltyTier?: InputMaybe<Scalars['String']['input']>;
  minLifetimeSpend?: InputMaybe<Scalars['Float']['input']>;
  minPreviousOrders?: InputMaybe<Scalars['Int']['input']>;
  type: CustomerEligibilityType;
};

export enum CustomerEligibilityType {
  ALL_CUSTOMERS = 'ALL_CUSTOMERS',
  CUSTOMER_GROUPS = 'CUSTOMER_GROUPS',
  LOYALTY_TIER = 'LOYALTY_TIER',
  NEW_CUSTOMERS = 'NEW_CUSTOMERS',
  RETURNING_CUSTOMERS = 'RETURNING_CUSTOMERS',
  SPECIFIC_CUSTOMERS = 'SPECIFIC_CUSTOMERS'
}

export type CustomerInfoInput = {
  joinedAt: Scalars['DateTimeISO']['input'];
  lifetimeSpend: Scalars['Float']['input'];
  loyaltyTier?: InputMaybe<Scalars['String']['input']>;
  previousOrderCount: Scalars['Int']['input'];
};

export type CustomerPromotionUsageGql = {
  __typename?: 'CustomerPromotionUsageGQL';
  lastUsedAt: Scalars['DateTimeISO']['output'];
  promotionId: Scalars['String']['output'];
  promotionName: Scalars['String']['output'];
  totalDiscountAmount: Scalars['Float']['output'];
  usageCount: Scalars['Int']['output'];
};

export type DateRange = {
  from: Scalars['DateTimeISO']['input'];
  to: Scalars['DateTimeISO']['input'];
};

export type DeviceGql = {
  __typename?: 'DeviceGQL';
  active: Scalars['Boolean']['output'];
  apns_token?: Maybe<Scalars['String']['output']>;
  app_version?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['DateTimeISO']['output'];
  device_id: Scalars['String']['output'];
  device_type: DeviceType;
  fcm_token?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  last_seen: Scalars['DateTimeISO']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  os_version?: Maybe<Scalars['String']['output']>;
  platform: Platform;
  push_token?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
  user_id: Scalars['ID']['output'];
};

export type DeviceListGql = {
  __typename?: 'DeviceListGQL';
  active: Scalars['Float']['output'];
  devices: Array<DeviceGql>;
  total: Scalars['Float']['output'];
};

export type DeviceMaintenanceResultGql = {
  __typename?: 'DeviceMaintenanceResultGQL';
  deactivatedDevices: Scalars['Float']['output'];
  deletedDevices: Scalars['Float']['output'];
};

export type DeviceRegistrationInput = {
  app_version?: InputMaybe<Scalars['String']['input']>;
  device_id: Scalars['String']['input'];
  device_type: DeviceType;
  metadata?: InputMaybe<Scalars['String']['input']>;
  os_version?: InputMaybe<Scalars['String']['input']>;
  platform: Platform;
  push_token?: InputMaybe<Scalars['String']['input']>;
  user_id: Scalars['ID']['input'];
};

export type DeviceStatsGql = {
  __typename?: 'DeviceStatsGQL';
  active: Scalars['Float']['output'];
  count: Scalars['Float']['output'];
  platform: Platform;
};

/** The type of device */
export enum DeviceType {
  DESKTOP = 'DESKTOP',
  MOBILE = 'MOBILE',
  TABLET = 'TABLET',
  WEB = 'WEB'
}

export type DeviceUpdateInput = {
  app_version?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
  os_version?: InputMaybe<Scalars['String']['input']>;
  push_token?: InputMaybe<Scalars['String']['input']>;
};

export type DiscountAction = {
  __typename?: 'DiscountAction';
  buyQuantity?: Maybe<Scalars['Int']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  getDiscountPercentage?: Maybe<Scalars['Float']['output']>;
  getQuantity?: Maybe<Scalars['Int']['output']>;
  maxDiscountAmount?: Maybe<Scalars['Float']['output']>;
  tieredDiscounts?: Maybe<Array<TieredDiscount>>;
  type: DiscountType;
  value?: Maybe<Scalars['Float']['output']>;
};

export type DiscountActionInput = {
  buyQuantity?: InputMaybe<Scalars['Int']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  getDiscountPercentage?: InputMaybe<Scalars['Float']['input']>;
  getQuantity?: InputMaybe<Scalars['Int']['input']>;
  maxDiscountAmount?: InputMaybe<Scalars['Float']['input']>;
  tieredDiscounts?: InputMaybe<Array<TieredDiscountInput>>;
  type: DiscountType;
  value?: InputMaybe<Scalars['Float']['input']>;
};

export enum DiscountType {
  BUY_X_GET_Y = 'BUY_X_GET_Y',
  FIXED_AMOUNT = 'FIXED_AMOUNT',
  FREE_SHIPPING = 'FREE_SHIPPING',
  PERCENTAGE = 'PERCENTAGE',
  TIERED = 'TIERED'
}

export type DraftIssue = {
  __typename?: 'DraftIssue';
  code: Scalars['String']['output'];
  field: Scalars['String']['output'];
  level: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

export type FacetBucket = {
  __typename?: 'FacetBucket';
  count: Scalars['Int']['output'];
  selected?: Maybe<Scalars['Boolean']['output']>;
  value: Scalars['String']['output'];
};

export type FastMovingProduct = {
  __typename?: 'FastMovingProduct';
  movementCount: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  productName: Scalars['String']['output'];
  turnoverRate: Scalars['Float']['output'];
};

export type FulfillmentItemInput = {
  productId: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};

export enum FulfillmentStatus {
  CANCELLED = 'CANCELLED',
  FULFILLED = 'FULFILLED',
  NOT_FULFILLED = 'NOT_FULFILLED',
  PARTIALLY_FULFILLED = 'PARTIALLY_FULFILLED',
  RETURNED = 'RETURNED'
}

export type ImportError = {
  __typename?: 'ImportError';
  message: Scalars['String']['output'];
  row: Scalars['Int']['output'];
  slug?: Maybe<Scalars['String']['output']>;
};

export type InitiatePasswordResetInput = {
  email: Scalars['String']['input'];
};

export type InteractionResponse = {
  __typename?: 'InteractionResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

/** Type of search interaction */
export enum InteractionType {
  ADD_TO_CART = 'ADD_TO_CART',
  CLICK = 'CLICK',
  PURCHASE = 'PURCHASE',
  VIEW = 'VIEW'
}

export type InventoryAnalytics = {
  __typename?: 'InventoryAnalytics';
  averageInventoryValue: Scalars['Float']['output'];
  fastMovingProducts: Array<FastMovingProduct>;
  lowStockItems: Scalars['Int']['output'];
  outOfStockItems: Scalars['Int']['output'];
  slowMovingProducts: Array<SlowMovingProduct>;
  stockTurnover: Scalars['Float']['output'];
  totalProducts: Scalars['Int']['output'];
  totalStockValue: Scalars['Float']['output'];
};

export type InventoryAnalyticsInput = {
  fromDate: Scalars['DateTimeISO']['input'];
  productIds?: InputMaybe<Array<Scalars['String']['input']>>;
  toDate: Scalars['DateTimeISO']['input'];
  warehouseId?: InputMaybe<Scalars['String']['input']>;
};

export type ItemOperationResponse = {
  __typename?: 'ItemOperationResponse';
  item?: Maybe<WishlistItem>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
  wishlist?: Maybe<Wishlist>;
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

/** Types of stock movements */
export enum MovementType {
  ADJUSTMENT = 'ADJUSTMENT',
  AUDIT = 'AUDIT',
  DAMAGE = 'DAMAGE',
  INBOUND = 'INBOUND',
  OUTBOUND = 'OUTBOUND',
  RETURN = 'RETURN',
  TRANSFER = 'TRANSFER'
}

export type Mutation = {
  __typename?: 'Mutation';
  activateDevice: Scalars['Boolean']['output'];
  activateScheduledPromotions: PromotionAutomationResultGql;
  activateTemplate: NotificationTemplate;
  /** Add item to wishlist */
  addItemToWishlist: ItemOperationResponse;
  addToCart: Cart;
  /** Add product to default wishlist */
  addToDefaultWishlist: ItemOperationResponse;
  adjustStock: StockItem;
  applyCoupon: PromotionApplicationResultGql;
  bulkCreateCategories: Array<Category>;
  bulkCreatePromotions: BulkPromotionResultGql;
  bulkDeleteCategories: Scalars['Boolean']['output'];
  bulkUpdateCategories: Array<Category>;
  /** Bulk update user's price alerts */
  bulkUpdatePriceAlerts: PriceAlertResponse;
  bulkUpdatePromotionStatus: BulkPromotionResultGql;
  cancelOrder: Scalars['Boolean']['output'];
  changePassword: Scalars['Boolean']['output'];
  cleanupOldNotifications: Scalars['Int']['output'];
  clearCart: Cart;
  /** Clear search cache */
  clearSearchCache: InteractionResponse;
  commitReservation: StockReservationGql;
  completePasswordReset: Scalars['Boolean']['output'];
  convertCartCurrency: Cart;
  createCategory: Category;
  createOrder: Order;
  /** Create a price alert */
  createPriceAlert: PriceAlertResponse;
  createProduct: Product;
  createProductVariant: ProductVariant;
  createPromotion: Promotion;
  createSupplier: Supplier;
  createTemplate: NotificationTemplate;
  createUserByAdmin: User;
  createWarehouse: Warehouse;
  /** Create a new wishlist */
  createWishlist: WishlistOperationResponse;
  deactivateCoupon: Scalars['Boolean']['output'];
  deactivateDevice: Scalars['Boolean']['output'];
  deactivateExpiredPromotions: PromotionAutomationResultGql;
  deactivateOldDevices: Scalars['Float']['output'];
  deactivateSupplier: Supplier;
  deactivateTemplate: NotificationTemplate;
  deactivateWarehouse: Warehouse;
  decreaseStock: Product;
  deleteCategory: Scalars['Boolean']['output'];
  deleteInactiveDevices: Scalars['Float']['output'];
  deleteNotification: Scalars['Boolean']['output'];
  deleteOrder: Scalars['Boolean']['output'];
  /** Delete a price alert */
  deletePriceAlert: PriceAlertResponse;
  deleteProduct: Scalars['Boolean']['output'];
  deleteProductVariant: Scalars['Boolean']['output'];
  deletePromotion: Scalars['Boolean']['output'];
  deleteTemplate: Scalars['Boolean']['output'];
  deleteUser: Scalars['Boolean']['output'];
  /** Delete a wishlist */
  deleteWishlist: WishlistOperationResponse;
  fulfillOrder: Scalars['Boolean']['output'];
  generateCoupons: Array<Coupon>;
  generateSecurePassword: Scalars['String']['output'];
  hideProduct: Product;
  importCategoriesJSON: CategoryImportResult;
  increaseStock: Product;
  initCheckout: CheckoutGql;
  initiatePasswordReset: Scalars['Boolean']['output'];
  lockCart: Scalars['Boolean']['output'];
  login: Scalars['String']['output'];
  logout: Scalars['Boolean']['output'];
  /** Make wishlist private */
  makeWishlistPrivate: ShareResponse;
  /** Make wishlist public */
  makeWishlistPublic: ShareResponse;
  markAllNotificationsAsRead: Scalars['Int']['output'];
  markNotificationAsRead: Scalars['Boolean']['output'];
  /** Move item between wishlists */
  moveItemBetweenWishlists: ItemOperationResponse;
  performDeviceMaintenance: DeviceMaintenanceResultGql;
  processAutomaticPromotions: Array<PromotionApplicationResultGql>;
  processOrderPayment: Scalars['Boolean']['output'];
  processScheduledNotifications: Scalars['Int']['output'];
  promoteDraftToLive: Product;
  publishProduct: Product;
  /** Reactivate multiple price alerts */
  reactivatePriceAlerts: PriceAlertResponse;
  recordPromotionUsage: Scalars['Boolean']['output'];
  refundOrderPayment: Scalars['Boolean']['output'];
  registerDevice: DeviceGql;
  registerUser: User;
  releaseReservation: StockReservationGql;
  removeCartItem: Cart;
  removeCoupon: Scalars['Boolean']['output'];
  removeDevice: Scalars['Boolean']['output'];
  /** Remove item from wishlist */
  removeItemFromWishlist: ItemOperationResponse;
  removePushToken: Scalars['Boolean']['output'];
  reserveStock: StockReservationGql;
  restoreCategory: Scalars['Boolean']['output'];
  retryFailedNotifications: Scalars['Int']['output'];
  selectCheckoutShipping: CheckoutGql;
  sendBulkNotifications: BulkNotificationResult;
  sendNotification: Notification;
  sendTemplatedNotification: Notification;
  sendVerificationEmail: Scalars['Boolean']['output'];
  setCheckoutAddresses: CheckoutGql;
  setQuietHours: NotificationPreference;
  /** Share wishlist with users */
  shareWishlist: ShareResponse;
  showProduct: Product;
  sweepExpiredReservations: Scalars['Int']['output'];
  syncCart: Cart;
  toggleUserActivation: User;
  /** Track search result interaction */
  trackSearchInteraction: InteractionResponse;
  transferStock: Array<StockMovement>;
  transitionOrderState: Scalars['Boolean']['output'];
  unlockCart: Scalars['Boolean']['output'];
  unpublishProduct: Product;
  unregisterDevice: Scalars['Boolean']['output'];
  updateCartItemQuantity: Cart;
  updateCategory: Category;
  updateCategoryPreference: NotificationPreference;
  updateChannelPreference: NotificationPreference;
  updateDevice?: Maybe<DeviceGql>;
  updateDeviceLastSeen: Scalars['Boolean']['output'];
  updateMe: User;
  updateMyPreferences: NotificationPreference;
  updateOrder: Order;
  /** Update a price alert */
  updatePriceAlert: PriceAlertResponse;
  updateProduct: Product;
  updateProductVariant: ProductVariant;
  updatePromotion: Promotion;
  updatePushToken: Scalars['Boolean']['output'];
  updateSupplier: Supplier;
  updateTemplate: NotificationTemplate;
  updateUser: User;
  updateWarehouse: Warehouse;
  /** Update a wishlist */
  updateWishlist: WishlistOperationResponse;
  /** Update wishlist item */
  updateWishlistItem: ItemOperationResponse;
  verifyEmail: Scalars['Boolean']['output'];
  /** Warmup search cache with popular queries */
  warmupSearchCache: InteractionResponse;
};


export type MutationActivateDeviceArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationActivateTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type MutationAddItemToWishlistArgs = {
  input: AddItemToWishlistInput;
  wishlistId: Scalars['ID']['input'];
};


export type MutationAddToCartArgs = {
  attributes?: InputMaybe<Scalars['JSONObject']['input']>;
  currency: Scalars['String']['input'];
  productId: Scalars['ID']['input'];
  qty: Scalars['Int']['input'];
  unitPrice: Scalars['Int']['input'];
  variantId: Scalars['ID']['input'];
};


export type MutationAddToDefaultWishlistArgs = {
  productId: Scalars['String']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationAdjustStockArgs = {
  data: AdjustStockInput;
};


export type MutationApplyCouponArgs = {
  cartContext: CartDiscountContextInput;
  code: Scalars['String']['input'];
};


export type MutationBulkCreateCategoriesArgs = {
  data: Array<CategoryInput>;
};


export type MutationBulkCreatePromotionsArgs = {
  inputs: Array<CreatePromotionInput>;
};


export type MutationBulkDeleteCategoriesArgs = {
  ids: Array<Scalars['String']['input']>;
};


export type MutationBulkUpdateCategoriesArgs = {
  updates: Array<CategoryUpdateInput>;
};


export type MutationBulkUpdatePriceAlertsArgs = {
  input: UpdatePriceAlertInput;
};


export type MutationBulkUpdatePromotionStatusArgs = {
  promotionIds: Array<Scalars['ID']['input']>;
  status: PromotionStatus;
};


export type MutationCancelOrderArgs = {
  cancellationData?: InputMaybe<OrderCancellationInput>;
  orderId: Scalars['String']['input'];
};


export type MutationChangePasswordArgs = {
  currentPassword: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
};


export type MutationCleanupOldNotificationsArgs = {
  olderThanDays: Scalars['Int']['input'];
};


export type MutationClearSearchCacheArgs = {
  pattern?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCommitReservationArgs = {
  reservationId: Scalars['String']['input'];
};


export type MutationCompletePasswordResetArgs = {
  data: CompletePasswordResetInput;
};


export type MutationConvertCartCurrencyArgs = {
  newCurrency: Scalars['String']['input'];
};


export type MutationCreateCategoryArgs = {
  data: CategoryInput;
};


export type MutationCreateOrderArgs = {
  input: CreateOrderInput;
};


export type MutationCreatePriceAlertArgs = {
  input: CreatePriceAlertInput;
};


export type MutationCreateProductArgs = {
  input: ProductInput;
};


export type MutationCreateProductVariantArgs = {
  input: ProductVariantInput;
  productId: Scalars['String']['input'];
};


export type MutationCreatePromotionArgs = {
  input: CreatePromotionInput;
};


export type MutationCreateSupplierArgs = {
  data: CreateSupplierInput;
};


export type MutationCreateTemplateArgs = {
  input: CreateTemplateInput;
};


export type MutationCreateUserByAdminArgs = {
  data: UserInput;
};


export type MutationCreateWarehouseArgs = {
  data: CreateWarehouseInput;
};


export type MutationCreateWishlistArgs = {
  input: CreateWishlistInput;
};


export type MutationDeactivateCouponArgs = {
  code: Scalars['String']['input'];
};


export type MutationDeactivateDeviceArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationDeactivateOldDevicesArgs = {
  olderThanDays?: Scalars['Float']['input'];
};


export type MutationDeactivateSupplierArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeactivateTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeactivateWarehouseArgs = {
  id: Scalars['String']['input'];
};


export type MutationDecreaseStockArgs = {
  amount: Scalars['Int']['input'];
  id: Scalars['String']['input'];
};


export type MutationDeleteCategoryArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteInactiveDevicesArgs = {
  olderThanDays?: Scalars['Float']['input'];
};


export type MutationDeleteNotificationArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteOrderArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeletePriceAlertArgs = {
  alertId: Scalars['ID']['input'];
};


export type MutationDeleteProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteProductVariantArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeletePromotionArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteUserArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteWishlistArgs = {
  id: Scalars['ID']['input'];
};


export type MutationFulfillOrderArgs = {
  fulfillmentData: OrderFulfillmentInput;
  orderId: Scalars['String']['input'];
};


export type MutationGenerateCouponsArgs = {
  input: CouponGenerationInput;
};


export type MutationGenerateSecurePasswordArgs = {
  length?: Scalars['Int']['input'];
};


export type MutationHideProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationImportCategoriesJsonArgs = {
  options?: InputMaybe<CategoryImportOptions>;
  rows: Array<CategoryImportRow>;
};


export type MutationIncreaseStockArgs = {
  amount: Scalars['Int']['input'];
  id: Scalars['String']['input'];
};


export type MutationInitiatePasswordResetArgs = {
  data: InitiatePasswordResetInput;
};


export type MutationLockCartArgs = {
  ttlSeconds?: Scalars['Int']['input'];
};


export type MutationLoginArgs = {
  data: LoginInput;
};


export type MutationMakeWishlistPrivateArgs = {
  wishlistId: Scalars['ID']['input'];
};


export type MutationMakeWishlistPublicArgs = {
  wishlistId: Scalars['ID']['input'];
};


export type MutationMarkNotificationAsReadArgs = {
  id: Scalars['ID']['input'];
};


export type MutationMoveItemBetweenWishlistsArgs = {
  fromWishlistId: Scalars['ID']['input'];
  itemId: Scalars['ID']['input'];
  toWishlistId: Scalars['ID']['input'];
};


export type MutationProcessAutomaticPromotionsArgs = {
  cartContext: CartDiscountContextInput;
};


export type MutationProcessOrderPaymentArgs = {
  orderId: Scalars['String']['input'];
  paymentData: PaymentProcessingInput;
};


export type MutationPromoteDraftToLiveArgs = {
  id: Scalars['String']['input'];
};


export type MutationPublishProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationReactivatePriceAlertsArgs = {
  alertIds: Array<Scalars['ID']['input']>;
};


export type MutationRecordPromotionUsageArgs = {
  appliedItems: Array<Scalars['JSONObject']['input']>;
  customerId: Scalars['ID']['input'];
  discountAmount: Scalars['Int']['input'];
  orderId: Scalars['ID']['input'];
  promotionId: Scalars['ID']['input'];
};


export type MutationRefundOrderPaymentArgs = {
  orderId: Scalars['String']['input'];
  refundData: RefundPaymentInput;
};


export type MutationRegisterDeviceArgs = {
  input: DeviceRegistrationInput;
};


export type MutationRegisterUserArgs = {
  data: UserInput;
};


export type MutationReleaseReservationArgs = {
  reservationId: Scalars['String']['input'];
};


export type MutationRemoveCartItemArgs = {
  itemId: Scalars['ID']['input'];
};


export type MutationRemoveCouponArgs = {
  cartContext: CartDiscountContextInput;
  code: Scalars['String']['input'];
};


export type MutationRemoveDeviceArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationRemoveItemFromWishlistArgs = {
  itemId: Scalars['ID']['input'];
  wishlistId: Scalars['ID']['input'];
};


export type MutationRemovePushTokenArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationReserveStockArgs = {
  quantity: Scalars['Int']['input'];
  ttlSeconds?: Scalars['Int']['input'];
  variantId: Scalars['String']['input'];
};


export type MutationRestoreCategoryArgs = {
  id: Scalars['String']['input'];
};


export type MutationSelectCheckoutShippingArgs = {
  checkoutId: Scalars['ID']['input'];
  shippingId: Scalars['String']['input'];
};


export type MutationSendBulkNotificationsArgs = {
  input: BulkNotificationInput;
  variables?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSendNotificationArgs = {
  input: SendNotificationInput;
};


export type MutationSendTemplatedNotificationArgs = {
  input: SendTemplatedNotificationInput;
  variables?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSendVerificationEmailArgs = {
  email: Scalars['String']['input'];
};


export type MutationSetCheckoutAddressesArgs = {
  billing?: InputMaybe<AddressInput>;
  checkoutId: Scalars['ID']['input'];
  shipping: AddressInput;
};


export type MutationSetQuietHoursArgs = {
  input: QuietHoursInput;
};


export type MutationShareWishlistArgs = {
  userIds: Array<Scalars['String']['input']>;
  wishlistId: Scalars['ID']['input'];
};


export type MutationShowProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationSweepExpiredReservationsArgs = {
  batchSize?: Scalars['Int']['input'];
};


export type MutationToggleUserActivationArgs = {
  id: Scalars['String']['input'];
  is_active: Scalars['Boolean']['input'];
};


export type MutationTrackSearchInteractionArgs = {
  input: SearchInteractionInput;
};


export type MutationTransferStockArgs = {
  data: TransferStockInput;
};


export type MutationTransitionOrderStateArgs = {
  id: Scalars['String']['input'];
  newState: OrderStatus;
  reason?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnpublishProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationUnregisterDeviceArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationUpdateCartItemQuantityArgs = {
  itemId: Scalars['ID']['input'];
  qty: Scalars['Int']['input'];
};


export type MutationUpdateCategoryArgs = {
  data: CategoryUpdateInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateCategoryPreferenceArgs = {
  category: NotificationCategory;
  email?: InputMaybe<Scalars['Boolean']['input']>;
  inApp?: InputMaybe<Scalars['Boolean']['input']>;
  push?: InputMaybe<Scalars['Boolean']['input']>;
  sms?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateChannelPreferenceArgs = {
  channel: NotificationType;
  contactInfo?: InputMaybe<Scalars['String']['input']>;
  enabled: Scalars['Boolean']['input'];
};


export type MutationUpdateDeviceArgs = {
  deviceId: Scalars['String']['input'];
  input: DeviceUpdateInput;
};


export type MutationUpdateDeviceLastSeenArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationUpdateMeArgs = {
  data: UpdateUserInput;
};


export type MutationUpdateMyPreferencesArgs = {
  input: UpdatePreferencesInput;
};


export type MutationUpdateOrderArgs = {
  id: Scalars['String']['input'];
  input: UpdateOrderInput;
};


export type MutationUpdatePriceAlertArgs = {
  alertId: Scalars['ID']['input'];
  input: UpdatePriceAlertInput;
};


export type MutationUpdateProductArgs = {
  id: Scalars['String']['input'];
  input: ProductUpdateInput;
};


export type MutationUpdateProductVariantArgs = {
  id: Scalars['String']['input'];
  input: ProductVariantUpdateInput;
};


export type MutationUpdatePromotionArgs = {
  id: Scalars['ID']['input'];
  input: UpdatePromotionInput;
};


export type MutationUpdatePushTokenArgs = {
  input: PushTokenUpdateInput;
};


export type MutationUpdateSupplierArgs = {
  data: UpdateSupplierInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateTemplateArgs = {
  id: Scalars['ID']['input'];
  input: UpdateTemplateInput;
};


export type MutationUpdateUserArgs = {
  data: UpdateUserInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateWarehouseArgs = {
  data: UpdateWarehouseInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateWishlistArgs = {
  id: Scalars['ID']['input'];
  input: UpdateWishlistInput;
};


export type MutationUpdateWishlistItemArgs = {
  input: UpdateWishlistItemInput;
  itemId: Scalars['ID']['input'];
  wishlistId: Scalars['ID']['input'];
};


export type MutationVerifyEmailArgs = {
  token: Scalars['String']['input'];
};


export type MutationWarmupSearchCacheArgs = {
  queries: Array<Scalars['String']['input']>;
};

export type Notification = {
  __typename?: 'Notification';
  category: NotificationCategory;
  content: Scalars['String']['output'];
  created_at: Scalars['DateTimeISO']['output'];
  created_by?: Maybe<Scalars['ID']['output']>;
  delivery_info?: Maybe<NotificationDeliveryInfo>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<NotificationMetadata>;
  priority: NotificationPriority;
  read: Scalars['Boolean']['output'];
  read_at?: Maybe<Scalars['DateTimeISO']['output']>;
  reference_id?: Maybe<Scalars['ID']['output']>;
  reference_type?: Maybe<Scalars['String']['output']>;
  scheduled_at?: Maybe<Scalars['DateTimeISO']['output']>;
  status: NotificationStatus;
  template_id?: Maybe<Scalars['ID']['output']>;
  template_variables?: Maybe<Scalars['JSONObject']['output']>;
  title: Scalars['String']['output'];
  type: NotificationType;
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
  /** Recipient user ID */
  user_id: Scalars['ID']['output'];
};

/** Notification category for user preferences */
export enum NotificationCategory {
  CUSTOMER_INTERACTION = 'CUSTOMER_INTERACTION',
  INVENTORY_ALERTS = 'INVENTORY_ALERTS',
  MARKETING = 'MARKETING',
  ORDER_UPDATES = 'ORDER_UPDATES',
  PRODUCT_UPDATES = 'PRODUCT_UPDATES',
  PROMOTIONAL = 'PROMOTIONAL',
  SALES_NOTIFICATIONS = 'SALES_NOTIFICATIONS',
  SELLER_ACCOUNT = 'SELLER_ACCOUNT',
  SOCIAL = 'SOCIAL',
  SYSTEM = 'SYSTEM',
  TRANSACTIONAL = 'TRANSACTIONAL'
}

export type NotificationCenterData = {
  __typename?: 'NotificationCenterData';
  importantNotifications: Array<Notification>;
  recentNotifications: Array<Notification>;
  unreadCount: Scalars['Int']['output'];
};

export type NotificationDeliveryInfo = {
  __typename?: 'NotificationDeliveryInfo';
  dead_letter_queued?: Maybe<Scalars['Boolean']['output']>;
  delivered_at?: Maybe<Scalars['DateTimeISO']['output']>;
  error_message?: Maybe<Scalars['String']['output']>;
  external_id?: Maybe<Scalars['String']['output']>;
  failed_at?: Maybe<Scalars['DateTimeISO']['output']>;
  failure_reason?: Maybe<Scalars['String']['output']>;
  next_retry_at?: Maybe<Scalars['DateTimeISO']['output']>;
  provider_id?: Maybe<Scalars['String']['output']>;
  retry_count: Scalars['Float']['output'];
  sent_at?: Maybe<Scalars['DateTimeISO']['output']>;
};

export type NotificationFilterInput = {
  category?: InputMaybe<NotificationCategory>;
  fromDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  toDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  type?: InputMaybe<NotificationType>;
  unreadOnly?: InputMaybe<Scalars['Boolean']['input']>;
};

export type NotificationMetadata = {
  __typename?: 'NotificationMetadata';
  custom_data?: Maybe<Scalars['JSONObject']['output']>;
  deep_link?: Maybe<Scalars['String']['output']>;
  email_subject?: Maybe<Scalars['String']['output']>;
  push_icon?: Maybe<Scalars['String']['output']>;
  push_title?: Maybe<Scalars['String']['output']>;
  sms_sender?: Maybe<Scalars['String']['output']>;
};

export type NotificationPagination = {
  __typename?: 'NotificationPagination';
  hasNext: Scalars['Boolean']['output'];
  hasPrev: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  notifications: Array<Notification>;
  offset: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type NotificationPaginationInput = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};

export type NotificationPreference = {
  __typename?: 'NotificationPreference';
  categories: Array<CategoryPreference>;
  channels: Array<ChannelPreference>;
  created_at: Scalars['DateTimeISO']['output'];
  current_daily_count: Scalars['Float']['output'];
  daily_count_reset_at?: Maybe<Scalars['DateTimeISO']['output']>;
  daily_limit: Scalars['Float']['output'];
  default_timezone?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  marketing_enabled: Scalars['Boolean']['output'];
  preferred_language?: Maybe<Scalars['String']['output']>;
  promotional_enabled: Scalars['Boolean']['output'];
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
  /** User ID these preferences belong to */
  user_id: Scalars['ID']['output'];
};

/** Notification priority level */
export enum NotificationPriority {
  HIGH = 'HIGH',
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  URGENT = 'URGENT'
}

export type NotificationStats = {
  __typename?: 'NotificationStats';
  averageDeliveryTime: Scalars['Float']['output'];
  delivered: Scalars['Int']['output'];
  deliveryRate: Scalars['Float']['output'];
  failed: Scalars['Int']['output'];
  pending: Scalars['Int']['output'];
  sent: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

/** Notification delivery status */
export enum NotificationStatus {
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED',
  PENDING = 'PENDING',
  RETRY = 'RETRY',
  SENT = 'SENT'
}

export type NotificationTemplate = {
  __typename?: 'NotificationTemplate';
  category: NotificationCategory;
  content: Array<TemplateContent>;
  created_at: Scalars['DateTimeISO']['output'];
  created_by?: Maybe<Scalars['ID']['output']>;
  default_language: Scalars['String']['output'];
  default_metadata?: Maybe<Scalars['JSONObject']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  key: Scalars['String']['output'];
  last_used_at?: Maybe<Scalars['DateTimeISO']['output']>;
  name: Scalars['String']['output'];
  status: TemplateStatus;
  supported_languages?: Maybe<Array<Scalars['String']['output']>>;
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
  updated_by?: Maybe<Scalars['ID']['output']>;
  usage_count: Scalars['Float']['output'];
  variables?: Maybe<Array<TemplateVariable>>;
  version?: Maybe<Scalars['String']['output']>;
};

/** Type of notification channel */
export enum NotificationType {
  EMAIL = 'EMAIL',
  IN_APP = 'IN_APP',
  PRICE_ALERT = 'PRICE_ALERT',
  PUSH = 'PUSH',
  SMS = 'SMS',
  WISHLIST_SHARED = 'WISHLIST_SHARED'
}

export type Order = {
  __typename?: 'Order';
  billingAddress?: Maybe<OrderAddress>;
  canCancel: Scalars['Boolean']['output'];
  canRefund: Scalars['Boolean']['output'];
  cancelReason?: Maybe<Scalars['String']['output']>;
  cancelledAt?: Maybe<Scalars['DateTimeISO']['output']>;
  cartId?: Maybe<Scalars['ID']['output']>;
  checkoutId?: Maybe<Scalars['ID']['output']>;
  createdAt: Scalars['DateTimeISO']['output'];
  createdBy: Scalars['String']['output'];
  currency: Scalars['String']['output'];
  customerNotes?: Maybe<Scalars['String']['output']>;
  discounts: Array<OrderDiscount>;
  displayFulfillmentStatus: Scalars['String']['output'];
  displayPaymentStatus: Scalars['String']['output'];
  displayStatus: Scalars['String']['output'];
  email?: Maybe<Scalars['String']['output']>;
  fulfillmentStatus: FulfillmentStatus;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  isFullyFulfilled: Scalars['Boolean']['output'];
  isFullyPaid: Scalars['Boolean']['output'];
  items: Array<OrderItem>;
  locale: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSONObject']['output']>;
  notes: Array<OrderNote>;
  orderNumber: Scalars['String']['output'];
  paymentStatus: PaymentStatus;
  payments: Array<OrderPayment>;
  phone?: Maybe<Scalars['String']['output']>;
  shipments: Array<OrderShipment>;
  shippingAddress?: Maybe<OrderAddress>;
  status: OrderStatus;
  totalAmount: Scalars['Float']['output'];
  totalQuantity: Scalars['Float']['output'];
  totalWeight: Scalars['Float']['output'];
  totals: OrderTotals;
  updatedAt: Scalars['DateTimeISO']['output'];
  updatedBy: Scalars['String']['output'];
  userId?: Maybe<Scalars['ID']['output']>;
};

export type OrderAddress = {
  __typename?: 'OrderAddress';
  address1: Scalars['String']['output'];
  address2: Scalars['String']['output'];
  city: Scalars['String']['output'];
  company: Scalars['String']['output'];
  country: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  province: Scalars['String']['output'];
  zip: Scalars['String']['output'];
};

export type OrderAddressInput = {
  address1: Scalars['String']['input'];
  address2?: InputMaybe<Scalars['String']['input']>;
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  province?: InputMaybe<Scalars['String']['input']>;
  zip: Scalars['String']['input'];
};

export type OrderCancellationInput = {
  cancelledBy?: InputMaybe<Scalars['String']['input']>;
  processRefund?: Scalars['Boolean']['input'];
  reason?: InputMaybe<Scalars['String']['input']>;
};

export type OrderDiscount = {
  __typename?: 'OrderDiscount';
  amount: Scalars['Float']['output'];
  code: Scalars['String']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  type: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type OrderFulfillmentInput = {
  expedite?: Scalars['Boolean']['input'];
  items: Array<FulfillmentItemInput>;
  shippingAddress: OrderAddressInput;
  shippingMethod: Scalars['String']['input'];
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

export type OrderItem = {
  __typename?: 'OrderItem';
  attributes?: Maybe<Scalars['JSONObject']['output']>;
  currency: Scalars['String']['output'];
  discountAmount?: Maybe<Scalars['Float']['output']>;
  fulfillmentStatus: FulfillmentStatus;
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  productId: Scalars['ID']['output'];
  quantity: Scalars['Float']['output'];
  sku: Scalars['String']['output'];
  taxAmount?: Maybe<Scalars['Float']['output']>;
  title: Scalars['String']['output'];
  totalPrice: Scalars['Float']['output'];
  unitPrice: Scalars['Float']['output'];
  variantId?: Maybe<Scalars['ID']['output']>;
  variantTitle?: Maybe<Scalars['String']['output']>;
  weight?: Maybe<Scalars['Float']['output']>;
};

export type OrderItemInput = {
  customization?: InputMaybe<Scalars['String']['input']>;
  productId: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  unitPrice: Scalars['Float']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};

export type OrderNote = {
  __typename?: 'OrderNote';
  createdAt: Scalars['DateTimeISO']['output'];
  createdBy: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isPrivate: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
};

export type OrderPagination = StandardPagination & {
  __typename?: 'OrderPagination';
  hasMore: Scalars['Boolean']['output'];
  /** @deprecated Use hasMore instead */
  hasNext: Scalars['Boolean']['output'];
  hasPrevious: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  offset: Scalars['Int']['output'];
  orders: Array<Order>;
  total: Scalars['Int']['output'];
  /** @deprecated Use total instead */
  totalCount: Scalars['Int']['output'];
};

export type OrderPayment = {
  __typename?: 'OrderPayment';
  amount: Scalars['Float']['output'];
  currency: Scalars['String']['output'];
  failureReason?: Maybe<Scalars['String']['output']>;
  gatewayResponse?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  paymentIntentId?: Maybe<Scalars['String']['output']>;
  paymentMethodId?: Maybe<Scalars['String']['output']>;
  processedAt: Scalars['DateTimeISO']['output'];
  provider: PaymentProvider;
  refundedAmount?: Maybe<Scalars['Float']['output']>;
  status: PaymentStatus;
  transactionId?: Maybe<Scalars['String']['output']>;
};

export type OrderSearchInput = {
  currency?: InputMaybe<Scalars['String']['input']>;
  customerEmail?: InputMaybe<Scalars['String']['input']>;
  customerId?: InputMaybe<Scalars['String']['input']>;
  customerPhone?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  fulfillmentStatuses?: InputMaybe<Array<FulfillmentStatus>>;
  maxAmount?: InputMaybe<Scalars['Float']['input']>;
  minAmount?: InputMaybe<Scalars['Float']['input']>;
  orderNumber?: InputMaybe<Scalars['String']['input']>;
  paymentStatuses?: InputMaybe<Array<PaymentStatus>>;
  productId?: InputMaybe<Scalars['String']['input']>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  shippingCity?: InputMaybe<Scalars['String']['input']>;
  shippingCountry?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  statuses?: InputMaybe<Array<OrderStatus>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type OrderShipment = {
  __typename?: 'OrderShipment';
  carrier?: Maybe<Scalars['String']['output']>;
  deliveredAt?: Maybe<Scalars['DateTimeISO']['output']>;
  estimatedDeliveryDate?: Maybe<Scalars['DateTimeISO']['output']>;
  id: Scalars['ID']['output'];
  items: Array<OrderItem>;
  notes?: Maybe<Scalars['String']['output']>;
  shippedAt?: Maybe<Scalars['DateTimeISO']['output']>;
  trackingNumber?: Maybe<Scalars['String']['output']>;
  trackingUrl?: Maybe<Scalars['String']['output']>;
};

export enum OrderStatus {
  CANCELLED = 'CANCELLED',
  CONFIRMED = 'CONFIRMED',
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED',
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  REFUNDED = 'REFUNDED',
  RETURNED = 'RETURNED',
  SHIPPED = 'SHIPPED'
}

export type OrderTotals = {
  __typename?: 'OrderTotals';
  currency: Scalars['String']['output'];
  discountAmount: Scalars['Float']['output'];
  shippingAmount: Scalars['Float']['output'];
  subtotal: Scalars['Float']['output'];
  taxAmount: Scalars['Float']['output'];
  total: Scalars['Float']['output'];
};

export type PaymentProcessingInput = {
  amount: Scalars['Float']['input'];
  currency?: Scalars['String']['input'];
  customerInfo?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
  paymentMethod: Scalars['String']['input'];
  provider: PaymentProvider;
};

export enum PaymentProvider {
  COD = 'COD',
  PAYPAL = 'PAYPAL',
  RAZORPAY = 'RAZORPAY',
  STRIPE = 'STRIPE'
}

export enum PaymentStatus {
  AUTHORIZED = 'AUTHORIZED',
  CAPTURED = 'CAPTURED',
  FAILED = 'FAILED',
  PARTIALLY_REFUNDED = 'PARTIALLY_REFUNDED',
  PENDING = 'PENDING',
  REFUNDED = 'REFUNDED'
}

/** The platform of the device */
export enum Platform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  LINUX = 'LINUX',
  MACOS = 'MACOS',
  WEB = 'WEB',
  WINDOWS = 'WINDOWS'
}

export type PopularProduct = {
  __typename?: 'PopularProduct';
  count: Scalars['Int']['output'];
  product_id: Scalars['String']['output'];
  variant_id?: Maybe<Scalars['String']['output']>;
};

export type PreferenceSummary = {
  __typename?: 'PreferenceSummary';
  currentDailyCount: Scalars['Int']['output'];
  dailyLimit: Scalars['Int']['output'];
  enabledCategories: Scalars['Int']['output'];
  enabledChannels: Scalars['Int']['output'];
  marketingEnabled: Scalars['Boolean']['output'];
  promotionalEnabled: Scalars['Boolean']['output'];
};

export type PreviewTemplateInput = {
  templateKey: Scalars['String']['input'];
  type: NotificationType;
};

export type PriceAlert = {
  __typename?: 'PriceAlert';
  created_at: Scalars['DateTimeISO']['output'];
  currency: Scalars['String']['output'];
  current_price: Scalars['Float']['output'];
  id?: Maybe<Scalars['ID']['output']>;
  is_active: Scalars['Boolean']['output'];
  item_id: Scalars['String']['output'];
  last_checked_at?: Maybe<Scalars['DateTimeISO']['output']>;
  metadata?: Maybe<Scalars['String']['output']>;
  notification_method: Scalars['String']['output'];
  notification_sent?: Maybe<Scalars['Boolean']['output']>;
  product_id: Scalars['String']['output'];
  target_price: Scalars['Float']['output'];
  triggered_at?: Maybe<Scalars['DateTimeISO']['output']>;
  user_id: Scalars['String']['output'];
  variant_id?: Maybe<Scalars['String']['output']>;
  wishlist_id: Scalars['String']['output'];
};

export type PriceAlertResponse = {
  __typename?: 'PriceAlertResponse';
  alert?: Maybe<PriceAlert>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type PriceAlertStatsResponse = {
  __typename?: 'PriceAlertStatsResponse';
  active_alerts: Scalars['Int']['output'];
  avg_target_discount: Scalars['Float']['output'];
  most_watched_products: Array<WatchedProduct>;
  total_alerts: Scalars['Int']['output'];
  triggered_alerts: Scalars['Int']['output'];
};

export type PriceRange = {
  __typename?: 'PriceRange';
  count: Scalars['Int']['output'];
  max: Scalars['Float']['output'];
  min: Scalars['Float']['output'];
  selected?: Maybe<Scalars['Boolean']['output']>;
};

export type Product = {
  __typename?: 'Product';
  /** Arbitrary product attributes */
  attributes: Scalars['JSONObject']['output'];
  /** Category ObjectId */
  category_id: Scalars['ID']['output'];
  created_at: Scalars['DateTimeISO']['output'];
  description?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  images?: Maybe<Array<Scalars['String']['output']>>;
  /** Visibility in listings/search */
  is_visible: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  owner_id?: Maybe<Scalars['ID']['output']>;
  /** Price in decimal format. e.g., 699.00 */
  price: Scalars['Float']['output'];
  published_at?: Maybe<Scalars['DateTimeISO']['output']>;
  status: ProductStatus;
  /** Available stock units */
  stock: Scalars['Int']['output'];
  tags?: Maybe<Array<Scalars['String']['output']>>;
  unpublished_at?: Maybe<Scalars['DateTimeISO']['output']>;
  variants: Array<ProductVariant>;
};

export type ProductInput = {
  attributes?: InputMaybe<Scalars['JSONObject']['input']>;
  category_id: Scalars['String']['input'];
  created_at?: InputMaybe<Scalars['DateTimeISO']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  images?: InputMaybe<Array<Scalars['String']['input']>>;
  name: Scalars['String']['input'];
  /** Price in decimal format. e.g., 699.00 */
  price: Scalars['Float']['input'];
  stock: Scalars['Float']['input'];
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ProductPagination = {
  __typename?: 'ProductPagination';
  hasMore: Scalars['Boolean']['output'];
  items: Array<Product>;
  total: Scalars['Float']['output'];
};

/** Publication status of a product */
export enum ProductStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  UNPUBLISHED = 'UNPUBLISHED'
}

export type ProductTurnover = {
  __typename?: 'ProductTurnover';
  averageStock: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  productName: Scalars['String']['output'];
  totalSold: Scalars['Int']['output'];
  turnoverRate: Scalars['Float']['output'];
};

export type ProductUpdateInput = {
  attributes?: InputMaybe<Scalars['JSONObject']['input']>;
  category_id?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['DateTimeISO']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  images?: InputMaybe<Array<Scalars['String']['input']>>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  stock?: InputMaybe<Scalars['Float']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ProductVariant = {
  __typename?: 'ProductVariant';
  created_at: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  images?: Maybe<Array<Scalars['String']['output']>>;
  /** e.g., { size: 'M', color: 'Blue' } */
  options: Scalars['JSONObject']['output'];
  /** Price in minor units (paise). e.g., ₹699.00 ⇒ 69900 */
  price: Scalars['Int']['output'];
  /** Parent product (SPU) id */
  product_id: Scalars['ID']['output'];
  sku: Scalars['String']['output'];
  status: VariantStatus;
  /** Available stock units */
  stock: Scalars['Int']['output'];
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
};

export type ProductVariantInput = {
  images?: InputMaybe<Array<Scalars['String']['input']>>;
  /** e.g. { size: 'M', color: 'Blue' } */
  options: Scalars['JSONObject']['input'];
  /** Price in minor units (paise) */
  price: Scalars['Int']['input'];
  /** Optional; server can auto-generate */
  sku?: InputMaybe<Scalars['String']['input']>;
  status?: VariantStatus;
  /** Available stock units */
  stock: Scalars['Int']['input'];
};

export type ProductVariantUpdateInput = {
  images?: InputMaybe<Array<Scalars['String']['input']>>;
  options?: InputMaybe<Scalars['JSON']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  sku?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
};

export type Promotion = {
  __typename?: 'Promotion';
  applyAutomatically: Scalars['Boolean']['output'];
  conditions: Array<PromotionCondition>;
  createdAt: Scalars['DateTimeISO']['output'];
  createdBy: Scalars['String']['output'];
  customerEligibility: CustomerEligibility;
  description?: Maybe<Scalars['String']['output']>;
  discountAction: DiscountAction;
  endDate?: Maybe<Scalars['DateTimeISO']['output']>;
  id: Scalars['ID']['output'];
  internalNotes?: Maybe<Scalars['String']['output']>;
  maxOrderAmount?: Maybe<Scalars['Float']['output']>;
  maxTotalUses?: Maybe<Scalars['Int']['output']>;
  maxUsesPerCustomer?: Maybe<Scalars['Int']['output']>;
  maxUsesPerDay?: Maybe<Scalars['Int']['output']>;
  minOrderAmount?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  priority: Scalars['Int']['output'];
  requiredCoupons?: Maybe<Array<Scalars['String']['output']>>;
  stackable: Scalars['Boolean']['output'];
  startDate: Scalars['DateTimeISO']['output'];
  status: PromotionStatus;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  target: PromotionTarget;
  updatedAt: Scalars['DateTimeISO']['output'];
  updatedBy?: Maybe<Scalars['String']['output']>;
  usage?: Maybe<PromotionUsage>;
  usageLimitType: UsageLimitType;
};

export type PromotionAnalyticsGql = {
  __typename?: 'PromotionAnalyticsGQL';
  averageDiscountAmount: Scalars['Float']['output'];
  conversionRate: Scalars['Float']['output'];
  performanceScore: Scalars['Float']['output'];
  promotionId: Scalars['String']['output'];
  revenue: Scalars['Float']['output'];
  revenueImpact: Scalars['Float']['output'];
  topCustomers: Array<PromotionTopCustomerGql>;
  totalDiscountAmount: Scalars['Float']['output'];
  totalUses: Scalars['Int']['output'];
  uniqueCustomers: Scalars['Int']['output'];
  usageByDay: Array<PromotionUsageByDayGql>;
};

export type PromotionApplicationItemGql = {
  __typename?: 'PromotionApplicationItemGQL';
  discountAmount: Scalars['Float']['output'];
  finalPrice: Scalars['Float']['output'];
  originalPrice: Scalars['Float']['output'];
  productId: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  variantId?: Maybe<Scalars['String']['output']>;
};

export type PromotionApplicationResultGql = {
  __typename?: 'PromotionApplicationResultGQL';
  appliedToItems: Array<PromotionApplicationItemGql>;
  discountAmount: Scalars['Float']['output'];
  discountType: DiscountType;
  errors?: Maybe<Array<Scalars['String']['output']>>;
  freeShipping?: Maybe<Scalars['Boolean']['output']>;
  message: Scalars['String']['output'];
  promotionId: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type PromotionAutomationErrorGql = {
  __typename?: 'PromotionAutomationErrorGQL';
  error: Scalars['String']['output'];
  id: Scalars['String']['output'];
};

export type PromotionAutomationResultGql = {
  __typename?: 'PromotionAutomationResultGQL';
  activated: Array<Scalars['String']['output']>;
  failed: Array<PromotionAutomationErrorGql>;
};

export type PromotionCondition = {
  __typename?: 'PromotionCondition';
  description?: Maybe<Scalars['String']['output']>;
  operator: Scalars['String']['output'];
  type: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type PromotionConditionInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  operator: Scalars['String']['input'];
  type: Scalars['String']['input'];
  value: Scalars['String']['input'];
};

export type PromotionConfigValidationGql = {
  __typename?: 'PromotionConfigValidationGQL';
  errors: Array<Scalars['String']['output']>;
  isValid: Scalars['Boolean']['output'];
  warnings: Array<Scalars['String']['output']>;
};

export type PromotionConflictGql = {
  __typename?: 'PromotionConflictGQL';
  conflictType: Scalars['String']['output'];
  conflictingPromotionId: Scalars['String']['output'];
  description: Scalars['String']['output'];
};

export type PromotionConflictResultGql = {
  __typename?: 'PromotionConflictResultGQL';
  conflicts: Array<PromotionConflictGql>;
  hasConflicts: Scalars['Boolean']['output'];
};

export type PromotionEligibleItemGql = {
  __typename?: 'PromotionEligibleItemGQL';
  productId: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  reason: Scalars['String']['output'];
  variantId?: Maybe<Scalars['String']['output']>;
};

export type PromotionPaginationInput = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
  sortBy?: InputMaybe<Scalars['String']['input']>;
  sortOrder?: InputMaybe<Scalars['String']['input']>;
};

export type PromotionPerformanceComparisonGql = {
  __typename?: 'PromotionPerformanceComparisonGQL';
  metrics: PromotionAnalyticsGql;
  name: Scalars['String']['output'];
  promotionId: Scalars['String']['output'];
  ranking: Scalars['Int']['output'];
};

export type PromotionRecommendationGql = {
  __typename?: 'PromotionRecommendationGQL';
  actionRequired: Scalars['String']['output'];
  potentialDiscount: Scalars['Float']['output'];
  priority: Scalars['Int']['output'];
  promotionId: Scalars['String']['output'];
  promotionName: Scalars['String']['output'];
};

export type PromotionSearchInput = {
  createdBy?: InputMaybe<Scalars['String']['input']>;
  discountType?: InputMaybe<Scalars['String']['input']>;
  endDateFrom?: InputMaybe<Scalars['DateTimeISO']['input']>;
  endDateTo?: InputMaybe<Scalars['DateTimeISO']['input']>;
  hasUsageLimit?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  startDateFrom?: InputMaybe<Scalars['DateTimeISO']['input']>;
  startDateTo?: InputMaybe<Scalars['DateTimeISO']['input']>;
  status?: InputMaybe<PromotionStatus>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  targetType?: InputMaybe<Scalars['String']['input']>;
};

export type PromotionSearchResultGql = {
  __typename?: 'PromotionSearchResultGQL';
  hasMore: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  offset: Scalars['Int']['output'];
  promotions: Array<Promotion>;
  total: Scalars['Int']['output'];
};

export enum PromotionStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
  DRAFT = 'DRAFT',
  EXPIRED = 'EXPIRED',
  PAUSED = 'PAUSED',
  SCHEDULED = 'SCHEDULED'
}

export type PromotionTarget = {
  __typename?: 'PromotionTarget';
  brandIds?: Maybe<Array<Scalars['String']['output']>>;
  categoryIds?: Maybe<Array<Scalars['String']['output']>>;
  excludeSaleItems: Scalars['Boolean']['output'];
  includeVariants: Scalars['Boolean']['output'];
  productIds?: Maybe<Array<Scalars['String']['output']>>;
  skus?: Maybe<Array<Scalars['String']['output']>>;
  type: PromotionTargetType;
};

export type PromotionTargetInput = {
  brandIds?: InputMaybe<Array<Scalars['String']['input']>>;
  categoryIds?: InputMaybe<Array<Scalars['String']['input']>>;
  excludeSaleItems?: Scalars['Boolean']['input'];
  includeVariants?: Scalars['Boolean']['input'];
  productIds?: InputMaybe<Array<Scalars['String']['input']>>;
  skus?: InputMaybe<Array<Scalars['String']['input']>>;
  type: PromotionTargetType;
};

export enum PromotionTargetType {
  ALL_PRODUCTS = 'ALL_PRODUCTS',
  BRANDS = 'BRANDS',
  CART_TOTAL = 'CART_TOTAL',
  CATEGORIES = 'CATEGORIES',
  SHIPPING = 'SHIPPING',
  SPECIFIC_PRODUCTS = 'SPECIFIC_PRODUCTS'
}

export type PromotionTopCustomerGql = {
  __typename?: 'PromotionTopCustomerGQL';
  customerId: Scalars['String']['output'];
  discountAmount: Scalars['Float']['output'];
  uses: Scalars['Int']['output'];
};

export type PromotionUsage = {
  __typename?: 'PromotionUsage';
  customerUses: Scalars['Int']['output'];
  lastUsedAt: Scalars['DateTimeISO']['output'];
  recentOrderIds: Array<Scalars['String']['output']>;
  totalDiscountAmount: Scalars['Float']['output'];
  totalUses: Scalars['Int']['output'];
};

export type PromotionUsageByDayGql = {
  __typename?: 'PromotionUsageByDayGQL';
  date: Scalars['String']['output'];
  discountAmount: Scalars['Float']['output'];
  uses: Scalars['Int']['output'];
};

export type PromotionUsagePeriodGql = {
  __typename?: 'PromotionUsagePeriodGQL';
  discountAmount: Scalars['Float']['output'];
  period: Scalars['String']['output'];
  uses: Scalars['Int']['output'];
};

export type PromotionUsageStatsGql = {
  __typename?: 'PromotionUsageStatsGQL';
  averageDiscountPerUse: Scalars['Float']['output'];
  totalDiscountAmount: Scalars['Float']['output'];
  totalUses: Scalars['Int']['output'];
  uniqueCustomers: Scalars['Int']['output'];
  usageByPeriod: Array<PromotionUsagePeriodGql>;
};

export type PromotionValidationResultGql = {
  __typename?: 'PromotionValidationResultGQL';
  canApply: Scalars['Boolean']['output'];
  eligibleItems: Array<PromotionEligibleItemGql>;
  errors: Array<Scalars['String']['output']>;
  estimatedDiscount: Scalars['Float']['output'];
  ineligibleItems: Array<PromotionEligibleItemGql>;
  isValid: Scalars['Boolean']['output'];
  warnings: Array<Scalars['String']['output']>;
};

export type PushTokenUpdateInput = {
  device_id: Scalars['String']['input'];
  push_token: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  activePromotions: Array<Promotion>;
  applyBestPromotions: BestPromotionsResultGql;
  calculatePromotions: Array<PromotionApplicationResultGql>;
  categories: Array<Category>;
  category: Category;
  categoryBySlug: Category;
  categoryPath: Array<Category>;
  categoryTree: Array<Category>;
  checkPromotionConflicts: PromotionConflictResultGql;
  childrenOf: Array<Category>;
  comparePromotionPerformance: Array<PromotionPerformanceComparisonGql>;
  exportCategoriesCSV: Scalars['String']['output'];
  exportCategoriesJSON: Scalars['String']['output'];
  findDevicesByPushToken: Array<DeviceGql>;
  getAllOrders: OrderPagination;
  getAllProducts: ProductPagination;
  getCouponByCode?: Maybe<Coupon>;
  getCouponsForPromotion: Array<Coupon>;
  getCustomerPromotionUsage: Array<CustomerPromotionUsageGql>;
  getDevice?: Maybe<DeviceGql>;
  getDeviceStatsByPlatform: Array<DeviceStatsGql>;
  getDevicesByPlatform: Array<DeviceGql>;
  getMyDevices: Array<UserDevice>;
  getMyOrders: OrderPagination;
  getMyPreferences: NotificationPreference;
  getNotification?: Maybe<Notification>;
  getNotificationCenter: NotificationCenterData;
  getNotificationStats: NotificationStats;
  getOrder?: Maybe<Order>;
  getOrderAnalytics: Scalars['String']['output'];
  getOrderByNumber?: Maybe<Order>;
  getOrderCounts: Scalars['String']['output'];
  getOrderState: Scalars['String']['output'];
  getOrderTrends: Scalars['String']['output'];
  /** Get popular search terms */
  getPopularSearchTerms: Array<Scalars['String']['output']>;
  getPreferenceSummary: PreferenceSummary;
  getProductDetails?: Maybe<Product>;
  getPromotionAnalytics: PromotionAnalyticsGql;
  getPromotionRecommendations: Array<PromotionRecommendationGql>;
  getPromotionUsage: PromotionUsageStatsGql;
  getRecentOrders: Array<Order>;
  /** Get available search facets for filtering */
  getSearchFacets: SearchFacets;
  /** Get search analytics and metrics */
  getSearchMetrics: SearchAnalyticsResponse;
  /** Get search suggestions for autocomplete */
  getSearchSuggestions: SuggestionResponse;
  getSupportedCurrencies: Array<Scalars['String']['output']>;
  getTemplate?: Maybe<NotificationTemplate>;
  getTemplates: TemplatePagination;
  /** Get top search terms with analytics */
  getTopSearchTerms: Array<TopSearchTerm>;
  getUnreadCount: Scalars['Int']['output'];
  getUserActiveDevices: Array<DeviceGql>;
  getUserDeviceCount: UserDeviceCountGql;
  getUserDevices: DeviceListGql;
  getUserEngagementStats: UserEngagementStats;
  getUserNotifications: NotificationPagination;
  /** Get queries that returned zero results */
  getZeroResultQueries: Array<ZeroResultQuery>;
  hasCart: Scalars['Boolean']['output'];
  inventoryAnalytics: InventoryAnalytics;
  isCartLocked: Scalars['Boolean']['output'];
  lowStockAlerts: Array<StockAlert>;
  me: User;
  /** Get current user's price alerts */
  myPriceAlerts: Array<PriceAlert>;
  /** Get current user's wishlists */
  myWishlists: Array<Wishlist>;
  /** Get current user's wishlists by type */
  myWishlistsByType: Array<Wishlist>;
  previewTemplate: TemplatePreview;
  /** Get price alert statistics */
  priceAlertStats: PriceAlertStatsResponse;
  product?: Maybe<Product>;
  /** Get price alerts for a specific product */
  productPriceAlerts: Array<PriceAlert>;
  promotion?: Maybe<Promotion>;
  /** Get public wishlist by share code */
  publicWishlist?: Maybe<Wishlist>;
  reorderSuggestions: Array<ReorderSuggestion>;
  searchOrders: OrderPagination;
  /** Advanced product search with facets and suggestions */
  searchProducts: SearchResult;
  /** Admin product search (no visibility restrictions) */
  searchProductsAdmin: SearchResult;
  /** Seller product search (scoped to seller) */
  searchProductsSeller: SearchResult;
  searchPromotions: PromotionSearchResultGql;
  searchUsers: UserPagination;
  /** Search user's wishlists */
  searchWishlists: Array<Wishlist>;
  /** Get wishlists shared with current user */
  sharedWishlists: Array<Wishlist>;
  stockLevel: StockItem;
  stockLevelsAcrossWarehouses: Array<StockItem>;
  stockTurnoverReport: StockTurnoverReport;
  suppliers: SupplierPagination;
  user: User;
  users: UserPagination;
  validateCoupon: CouponValidationGql;
  validateOrder: Scalars['String']['output'];
  validateOrderCreate: Scalars['String']['output'];
  validateProductDraft: Array<DraftIssue>;
  validatePromotionConfiguration: PromotionConfigValidationGql;
  validatePromotionEligibility: PromotionValidationResultGql;
  validateTemplate: TemplateValidationResult;
  viewCart: Cart;
  warehouses: WarehousePagination;
  /** Get wishlist by ID */
  wishlist?: Maybe<Wishlist>;
  /** Get price alerts for a specific wishlist */
  wishlistPriceAlerts: Array<PriceAlert>;
  /** Get wishlist statistics */
  wishlistStats: WishlistStatsResponse;
  /** Find wishlists containing a product */
  wishlistsContaining: Array<Wishlist>;
};


export type QueryApplyBestPromotionsArgs = {
  cartContext: CartDiscountContextInput;
};


export type QueryCalculatePromotionsArgs = {
  cartContext: CartDiscountContextInput;
};


export type QueryCategoryArgs = {
  id: Scalars['String']['input'];
};


export type QueryCategoryBySlugArgs = {
  slug: Scalars['String']['input'];
};


export type QueryCategoryPathArgs = {
  id: Scalars['String']['input'];
};


export type QueryCheckPromotionConflictsArgs = {
  promotionId: Scalars['ID']['input'];
};


export type QueryChildrenOfArgs = {
  parent_id?: InputMaybe<Scalars['String']['input']>;
};


export type QueryComparePromotionPerformanceArgs = {
  dateFrom: Scalars['DateTimeISO']['input'];
  dateTo: Scalars['DateTimeISO']['input'];
  promotionIds: Array<Scalars['ID']['input']>;
};


export type QueryFindDevicesByPushTokenArgs = {
  pushToken: Scalars['String']['input'];
};


export type QueryGetAllOrdersArgs = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};


export type QueryGetAllProductsArgs = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};


export type QueryGetCouponByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryGetCouponsForPromotionArgs = {
  promotionId: Scalars['ID']['input'];
};


export type QueryGetCustomerPromotionUsageArgs = {
  customerId: Scalars['ID']['input'];
};


export type QueryGetDeviceArgs = {
  deviceId: Scalars['String']['input'];
};


export type QueryGetDevicesByPlatformArgs = {
  platform: Platform;
};


export type QueryGetMyOrdersArgs = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};


export type QueryGetNotificationArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetNotificationStatsArgs = {
  fromDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  toDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
};


export type QueryGetOrderArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetOrderAnalyticsArgs = {
  endDate: Scalars['DateTimeISO']['input'];
  groupBy?: Scalars['String']['input'];
  startDate: Scalars['DateTimeISO']['input'];
};


export type QueryGetOrderByNumberArgs = {
  orderNumber: Scalars['String']['input'];
};


export type QueryGetOrderStateArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetOrderTrendsArgs = {
  days?: Scalars['Int']['input'];
};


export type QueryGetPopularSearchTermsArgs = {
  category?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetProductDetailsArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetPromotionAnalyticsArgs = {
  dateFrom: Scalars['DateTimeISO']['input'];
  dateTo: Scalars['DateTimeISO']['input'];
  promotionId: Scalars['ID']['input'];
};


export type QueryGetPromotionRecommendationsArgs = {
  cartContext: CartDiscountContextInput;
};


export type QueryGetPromotionUsageArgs = {
  promotionId: Scalars['ID']['input'];
};


export type QueryGetRecentOrdersArgs = {
  limit?: Scalars['Int']['input'];
};


export type QueryGetSearchFacetsArgs = {
  category?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetSearchMetricsArgs = {
  timeRange: DateRange;
};


export type QueryGetSearchSuggestionsArgs = {
  context?: InputMaybe<SearchContext>;
  prefix: Scalars['String']['input'];
};


export type QueryGetTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetTemplatesArgs = {
  filters?: InputMaybe<TemplateFilterInput>;
  pagination: NotificationPaginationInput;
};


export type QueryGetTopSearchTermsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  timeRange: DateRange;
};


export type QueryGetUserActiveDevicesArgs = {
  userId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryGetUserDeviceCountArgs = {
  userId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryGetUserDevicesArgs = {
  userId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryGetUserEngagementStatsArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryGetUserNotificationsArgs = {
  filters?: InputMaybe<NotificationFilterInput>;
  pagination: NotificationPaginationInput;
};


export type QueryGetZeroResultQueriesArgs = {
  timeRange: DateRange;
};


export type QueryInventoryAnalyticsArgs = {
  data: InventoryAnalyticsInput;
};


export type QueryLowStockAlertsArgs = {
  warehouseId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMyPriceAlertsArgs = {
  activeOnly?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryMyWishlistsByTypeArgs = {
  type: Scalars['String']['input'];
};


export type QueryPreviewTemplateArgs = {
  input: PreviewTemplateInput;
  variables?: InputMaybe<Scalars['String']['input']>;
};


export type QueryProductArgs = {
  id: Scalars['String']['input'];
};


export type QueryProductPriceAlertsArgs = {
  productId: Scalars['String']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryPromotionArgs = {
  id: Scalars['ID']['input'];
};


export type QueryPublicWishlistArgs = {
  shareCode: Scalars['String']['input'];
};


export type QueryReorderSuggestionsArgs = {
  warehouseId?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySearchOrdersArgs = {
  criteria: OrderSearchInput;
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};


export type QuerySearchProductsArgs = {
  input: AdvancedSearchInput;
};


export type QuerySearchProductsAdminArgs = {
  input: AdvancedSearchInput;
};


export type QuerySearchProductsSellerArgs = {
  input: AdvancedSearchInput;
};


export type QuerySearchPromotionsArgs = {
  filters?: InputMaybe<PromotionSearchInput>;
  pagination?: InputMaybe<PromotionPaginationInput>;
};


export type QuerySearchUsersArgs = {
  filter: UserSearchInput;
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};


export type QuerySearchWishlistsArgs = {
  query: Scalars['String']['input'];
};


export type QueryStockLevelArgs = {
  productId: Scalars['String']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
  warehouseId: Scalars['String']['input'];
};


export type QueryStockLevelsAcrossWarehousesArgs = {
  productId: Scalars['String']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryStockTurnoverReportArgs = {
  data: StockTurnoverInput;
};


export type QuerySuppliersArgs = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};


export type QueryUserArgs = {
  id: Scalars['String']['input'];
};


export type QueryUsersArgs = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
};


export type QueryValidateCouponArgs = {
  cartContext?: InputMaybe<CartDiscountContextInput>;
  code: Scalars['String']['input'];
};


export type QueryValidateOrderArgs = {
  orderId: Scalars['String']['input'];
};


export type QueryValidateOrderCreateArgs = {
  input: CreateOrderInput;
};


export type QueryValidateProductDraftArgs = {
  id: Scalars['String']['input'];
};


export type QueryValidatePromotionConfigurationArgs = {
  promotionId: Scalars['ID']['input'];
};


export type QueryValidatePromotionEligibilityArgs = {
  cartContext: CartDiscountContextInput;
  promotionId: Scalars['ID']['input'];
};


export type QueryValidateTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarehousesArgs = {
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryWishlistArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWishlistPriceAlertsArgs = {
  wishlistId: Scalars['ID']['input'];
};


export type QueryWishlistsContainingArgs = {
  productId: Scalars['String']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};

export type QuietHoursInput = {
  channel: NotificationType;
  endTime: Scalars['String']['input'];
  startTime: Scalars['String']['input'];
  timezone?: InputMaybe<Scalars['String']['input']>;
};

export type RefundPaymentInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  reason?: InputMaybe<Scalars['String']['input']>;
  refundedBy?: InputMaybe<Scalars['String']['input']>;
};

export type ReorderSuggestion = {
  __typename?: 'ReorderSuggestion';
  currentStock: Scalars['Int']['output'];
  estimatedCost: Scalars['Float']['output'];
  priority: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  productName: Scalars['String']['output'];
  reorderPoint: Scalars['Int']['output'];
  stockItemId: Scalars['String']['output'];
  suggestedQuantity: Scalars['Int']['output'];
  warehouseId: Scalars['String']['output'];
  warehouseName: Scalars['String']['output'];
};

export type SearchAnalyticsResponse = {
  __typename?: 'SearchAnalyticsResponse';
  message?: Maybe<Scalars['String']['output']>;
  metrics?: Maybe<SearchMetrics>;
  success: Scalars['Boolean']['output'];
};

export type SearchContext = {
  currentCategory?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  previousSearches?: InputMaybe<Array<Scalars['String']['input']>>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type SearchFacets = {
  __typename?: 'SearchFacets';
  attributes: Array<AttributeFacet>;
  availability: Array<FacetBucket>;
  brands: Array<FacetBucket>;
  categories: Array<FacetBucket>;
  priceRanges: Array<PriceRange>;
  tags: Array<FacetBucket>;
};

export type SearchInteractionInput = {
  interactionType: InteractionType;
  position: Scalars['Int']['input'];
  productId: Scalars['String']['input'];
  searchId: Scalars['String']['input'];
  sessionId?: InputMaybe<Scalars['String']['input']>;
};

export type SearchMetrics = {
  __typename?: 'SearchMetrics';
  averageResultCount: Scalars['Float']['output'];
  averageSearchDuration: Scalars['Float']['output'];
  clickThroughRate: Scalars['Float']['output'];
  conversionRate: Scalars['Float']['output'];
  topSearchTerms: Array<TopSearchTerm>;
  totalQueries: Scalars['Int']['output'];
  zeroResultRate: Scalars['Float']['output'];
};

export type SearchResult = {
  __typename?: 'SearchResult';
  facets?: Maybe<SearchFacets>;
  hasMore: Scalars['Boolean']['output'];
  items: Array<Product>;
  searchId: Scalars['String']['output'];
  suggestions?: Maybe<Array<SearchSuggestion>>;
  took?: Maybe<Scalars['Int']['output']>;
  total: Scalars['Int']['output'];
};

export type SearchSuggestion = {
  __typename?: 'SearchSuggestion';
  context?: Maybe<Scalars['String']['output']>;
  score: Scalars['Float']['output'];
  text: Scalars['String']['output'];
  type: SuggestionType;
};

export type SendNotificationInput = {
  category: NotificationCategory;
  content: Scalars['String']['input'];
  priority?: InputMaybe<NotificationPriority>;
  referenceId?: InputMaybe<Scalars['ID']['input']>;
  referenceType?: InputMaybe<Scalars['String']['input']>;
  scheduledAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
  title: Scalars['String']['input'];
  type: NotificationType;
  userId: Scalars['ID']['input'];
};

export type SendTemplatedNotificationInput = {
  referenceId?: InputMaybe<Scalars['ID']['input']>;
  referenceType?: InputMaybe<Scalars['String']['input']>;
  scheduledAt?: InputMaybe<Scalars['DateTimeISO']['input']>;
  templateKey: Scalars['String']['input'];
  type?: InputMaybe<NotificationType>;
  userId: Scalars['ID']['input'];
};

export type ShareResponse = {
  __typename?: 'ShareResponse';
  message?: Maybe<Scalars['String']['output']>;
  share_code?: Maybe<Scalars['String']['output']>;
  share_url?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type ShippingMethodGql = {
  __typename?: 'ShippingMethodGQL';
  carrier?: Maybe<Scalars['String']['output']>;
  etaDays: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  price: Scalars['Int']['output'];
  serviceLevel?: Maybe<Scalars['String']['output']>;
};

export type SlowMovingProduct = {
  __typename?: 'SlowMovingProduct';
  currentStock: Scalars['Int']['output'];
  daysSinceLastMovement: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  productName: Scalars['String']['output'];
  stockValue: Scalars['Float']['output'];
};

export type StandardPagination = {
  hasMore: Scalars['Boolean']['output'];
  hasPrevious: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  offset: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type StockAlert = {
  __typename?: 'StockAlert';
  acknowledgedAt?: Maybe<Scalars['DateTimeISO']['output']>;
  acknowledgedBy?: Maybe<Scalars['String']['output']>;
  alertType: Scalars['String']['output'];
  createdAt: Scalars['DateTimeISO']['output'];
  currentQuantity: Scalars['Int']['output'];
  id: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  productId: Scalars['String']['output'];
  stockItemId: Scalars['String']['output'];
  threshold: Scalars['Int']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
  warehouseId: Scalars['String']['output'];
};

export type StockItem = {
  __typename?: 'StockItem';
  availableQuantity: Scalars['Int']['output'];
  averageCost: Scalars['Float']['output'];
  createdAt: Scalars['DateTimeISO']['output'];
  id: Scalars['String']['output'];
  lastMovementAt?: Maybe<Scalars['DateTimeISO']['output']>;
  lastRestockedAt?: Maybe<Scalars['DateTimeISO']['output']>;
  maxStockLevel: Scalars['Int']['output'];
  minStockLevel: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  reorderPoint: Scalars['Int']['output'];
  reorderQuantity: Scalars['Int']['output'];
  reservedQuantity: Scalars['Int']['output'];
  status: StockStatus;
  totalQuantity: Scalars['Int']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
  variantId?: Maybe<Scalars['String']['output']>;
  warehouseId: Scalars['String']['output'];
};

export type StockMovement = {
  __typename?: 'StockMovement';
  createdAt: Scalars['DateTimeISO']['output'];
  id: Scalars['String']['output'];
  movementType: MovementType;
  newQuantity: Scalars['Int']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  performedAt: Scalars['DateTimeISO']['output'];
  performedBy: Scalars['String']['output'];
  previousQuantity: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  reason?: Maybe<Scalars['String']['output']>;
  referenceId?: Maybe<Scalars['String']['output']>;
  referenceType?: Maybe<Scalars['String']['output']>;
  stockItemId: Scalars['String']['output'];
  totalCost?: Maybe<Scalars['Float']['output']>;
  unitCost?: Maybe<Scalars['Float']['output']>;
  warehouseId: Scalars['String']['output'];
};

export type StockReservationGql = {
  __typename?: 'StockReservationGQL';
  committed_at?: Maybe<Scalars['DateTimeISO']['output']>;
  created_at: Scalars['DateTimeISO']['output'];
  expires_at: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  product_id: Scalars['ID']['output'];
  qty: Scalars['Int']['output'];
  released_at?: Maybe<Scalars['DateTimeISO']['output']>;
  status: Scalars['String']['output'];
  user_id?: Maybe<Scalars['String']['output']>;
  variant_id: Scalars['ID']['output'];
};

/** Stock status levels */
export enum StockStatus {
  DISCONTINUED = 'DISCONTINUED',
  IN_STOCK = 'IN_STOCK',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK'
}

export type StockTurnoverInput = {
  fromDate: Scalars['DateTimeISO']['input'];
  productIds?: InputMaybe<Array<Scalars['String']['input']>>;
  toDate: Scalars['DateTimeISO']['input'];
  warehouseId?: InputMaybe<Scalars['String']['input']>;
};

export type StockTurnoverReport = {
  __typename?: 'StockTurnoverReport';
  categoryTurnovers: Array<CategoryTurnover>;
  overallTurnover: Scalars['Float']['output'];
  productTurnovers: Array<ProductTurnover>;
  recommendations: Array<TurnoverRecommendation>;
};

export type SuggestionResponse = {
  __typename?: 'SuggestionResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
  suggestions: Array<SearchSuggestion>;
};

/** Type of search suggestion */
export enum SuggestionType {
  BRAND = 'BRAND',
  CATEGORY = 'CATEGORY',
  PRODUCT = 'PRODUCT',
  QUERY = 'QUERY'
}

export type Supplier = {
  __typename?: 'Supplier';
  address: Scalars['String']['output'];
  city?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  contactPerson: Scalars['String']['output'];
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTimeISO']['output'];
  description?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSONObject']['output']>;
  name: Scalars['String']['output'];
  paymentTerms: Scalars['Int']['output'];
  phone?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  status: SupplierStatus;
  taxId?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTimeISO']['output'];
};

export type SupplierPagination = {
  __typename?: 'SupplierPagination';
  hasMore: Scalars['Boolean']['output'];
  items: Array<Supplier>;
  total: Scalars['Int']['output'];
};

/** Supplier status levels */
export enum SupplierStatus {
  ACTIVE = 'ACTIVE',
  BLACKLISTED = 'BLACKLISTED',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED'
}

export type TemplateContent = {
  __typename?: 'TemplateContent';
  body: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSONObject']['output']>;
  subject?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  type: NotificationType;
};

export type TemplateContentInput = {
  body: Scalars['String']['input'];
  subject?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  type: NotificationType;
};

export type TemplateFilterInput = {
  category?: InputMaybe<NotificationCategory>;
  searchQuery?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<TemplateStatus>;
};

export type TemplatePagination = {
  __typename?: 'TemplatePagination';
  hasNext: Scalars['Boolean']['output'];
  hasPrev: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  offset: Scalars['Int']['output'];
  templates: Array<NotificationTemplate>;
  total: Scalars['Int']['output'];
};

export type TemplatePreview = {
  __typename?: 'TemplatePreview';
  body: Scalars['String']['output'];
  subject?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
};

/** Template status */
export enum TemplateStatus {
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
  DRAFT = 'DRAFT',
  INACTIVE = 'INACTIVE'
}

export type TemplateValidationResult = {
  __typename?: 'TemplateValidationResult';
  errors: Array<Scalars['String']['output']>;
  isValid: Scalars['Boolean']['output'];
  warnings: Array<Scalars['String']['output']>;
};

export type TemplateVariable = {
  __typename?: 'TemplateVariable';
  default_value?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  required: Scalars['Boolean']['output'];
  type: Scalars['String']['output'];
  validation_regex?: Maybe<Scalars['String']['output']>;
};

export type TemplateVariableInput = {
  defaultValue?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  required?: InputMaybe<Scalars['Boolean']['input']>;
  type: Scalars['String']['input'];
};

export type TieredDiscount = {
  __typename?: 'TieredDiscount';
  description?: Maybe<Scalars['String']['output']>;
  discountPercentage?: Maybe<Scalars['Float']['output']>;
  fixedPrice?: Maybe<Scalars['Float']['output']>;
  minQuantity: Scalars['Int']['output'];
};

export type TieredDiscountInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  discountPercentage?: InputMaybe<Scalars['Float']['input']>;
  fixedPrice?: InputMaybe<Scalars['Float']['input']>;
  minQuantity: Scalars['Int']['input'];
};

export type TopSearchTerm = {
  __typename?: 'TopSearchTerm';
  avgResults: Scalars['Float']['output'];
  count: Scalars['Int']['output'];
  term: Scalars['String']['output'];
};

export type TransferStockInput = {
  fromWarehouseId: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  performedBy: Scalars['String']['input'];
  productId: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  reason?: InputMaybe<Scalars['String']['input']>;
  toWarehouseId: Scalars['String']['input'];
  variantId?: InputMaybe<Scalars['String']['input']>;
};

export type TurnoverRecommendation = {
  __typename?: 'TurnoverRecommendation';
  currentStock: Scalars['Int']['output'];
  productId: Scalars['String']['output'];
  productName: Scalars['String']['output'];
  reason: Scalars['String']['output'];
  recommendedStock: Scalars['Int']['output'];
  type: Scalars['String']['output'];
};

export type UpdateOrderInput = {
  billingAddress?: InputMaybe<OrderAddressInput>;
  customerEmail?: InputMaybe<Scalars['String']['input']>;
  customerPhone?: InputMaybe<Scalars['String']['input']>;
  discountAmount?: InputMaybe<Scalars['Float']['input']>;
  items?: InputMaybe<Array<OrderItemInput>>;
  notes?: InputMaybe<Scalars['String']['input']>;
  shippingAddress?: InputMaybe<OrderAddressInput>;
  shippingAmount?: InputMaybe<Scalars['Float']['input']>;
  subtotal?: InputMaybe<Scalars['Float']['input']>;
  taxAmount?: InputMaybe<Scalars['Float']['input']>;
  totalAmount?: InputMaybe<Scalars['Float']['input']>;
  updatedBy?: InputMaybe<Scalars['String']['input']>;
};

export type UpdatePreferencesInput = {
  categories?: InputMaybe<Array<CategoryPreferenceInput>>;
  channels?: InputMaybe<Array<ChannelPreferenceInput>>;
  dailyLimit?: InputMaybe<Scalars['Int']['input']>;
  defaultTimezone?: InputMaybe<Scalars['String']['input']>;
  marketingEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  preferredLanguage?: InputMaybe<Scalars['String']['input']>;
  promotionalEnabled?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdatePriceAlertInput = {
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
  notification_method?: InputMaybe<Scalars['String']['input']>;
  target_price?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdatePromotionInput = {
  applyAutomatically?: InputMaybe<Scalars['Boolean']['input']>;
  conditions?: InputMaybe<Array<PromotionConditionInput>>;
  customerEligibility?: InputMaybe<CustomerEligibilityInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  discountAction?: InputMaybe<DiscountActionInput>;
  endDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  internalNotes?: InputMaybe<Scalars['String']['input']>;
  maxOrderAmount?: InputMaybe<Scalars['Float']['input']>;
  maxTotalUses?: InputMaybe<Scalars['Int']['input']>;
  maxUsesPerCustomer?: InputMaybe<Scalars['Int']['input']>;
  maxUsesPerDay?: InputMaybe<Scalars['Int']['input']>;
  minOrderAmount?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
  requiredCoupons?: InputMaybe<Array<Scalars['String']['input']>>;
  stackable?: InputMaybe<Scalars['Boolean']['input']>;
  startDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  status?: InputMaybe<PromotionStatus>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  target?: InputMaybe<PromotionTargetInput>;
  usageLimitType?: InputMaybe<UsageLimitType>;
};

export type UpdateSupplierInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  contactPerson?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['JSONObject']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  paymentTerms?: InputMaybe<Scalars['Int']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
  taxId?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateTemplateInput = {
  content?: InputMaybe<Array<TemplateContentInput>>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<TemplateStatus>;
  variables?: InputMaybe<Array<TemplateVariableInput>>;
};

export type UpdateUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  mobile?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<UserRole>;
};

export type UpdateWarehouseInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  capacity?: InputMaybe<Scalars['Float']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateWishlistInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<WishlistSettingsInput>;
};

export type UpdateWishlistItemInput = {
  metadata?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  notification_price?: InputMaybe<Scalars['Float']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
};

export enum UsageLimitType {
  PER_CUSTOMER = 'PER_CUSTOMER',
  PER_DAY = 'PER_DAY',
  TOTAL_USES = 'TOTAL_USES',
  UNLIMITED = 'UNLIMITED'
}

export type User = {
  __typename?: 'User';
  created_at: Scalars['DateTimeISO']['output'];
  deleted_at?: Maybe<Scalars['DateTimeISO']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  is_active: Scalars['Boolean']['output'];
  is_verified?: Maybe<Scalars['Boolean']['output']>;
  last_login?: Maybe<Scalars['DateTimeISO']['output']>;
  mobile?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  role: UserRole;
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
};

export type UserDevice = {
  __typename?: 'UserDevice';
  active: Scalars['Boolean']['output'];
  appVersion?: Maybe<Scalars['String']['output']>;
  deviceId: Scalars['String']['output'];
  lastSeen: Scalars['DateTimeISO']['output'];
  platform: Scalars['String']['output'];
};

export type UserDeviceCountGql = {
  __typename?: 'UserDeviceCountGQL';
  active: Scalars['Float']['output'];
  total: Scalars['Float']['output'];
};

export type UserEngagementStats = {
  __typename?: 'UserEngagementStats';
  lastActivity?: Maybe<Scalars['DateTimeISO']['output']>;
  preferredChannels: Array<Scalars['String']['output']>;
  readRate: Scalars['Float']['output'];
  totalRead: Scalars['Int']['output'];
  totalReceived: Scalars['Int']['output'];
};

export type UserInput = {
  email: Scalars['String']['input'];
  mobile?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  role: UserRole;
};

export type UserPagination = {
  __typename?: 'UserPagination';
  hasMore: Scalars['Boolean']['output'];
  items: Array<User>;
  total: Scalars['Int']['output'];
};

export enum UserRole {
  ADMIN = 'ADMIN',
  BUYER = 'BUYER',
  SELLER = 'SELLER'
}

export type UserSearchInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<UserRole>;
};

export enum VariantStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED'
}

export type Warehouse = {
  __typename?: 'Warehouse';
  address: Scalars['String']['output'];
  city?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTimeISO']['output'];
  description?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  phone?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTimeISO']['output'];
};

export type WarehousePagination = {
  __typename?: 'WarehousePagination';
  hasMore: Scalars['Boolean']['output'];
  items: Array<Warehouse>;
  total: Scalars['Int']['output'];
};

export type WatchedProduct = {
  __typename?: 'WatchedProduct';
  alert_count: Scalars['Int']['output'];
  product_id: Scalars['String']['output'];
  variant_id?: Maybe<Scalars['String']['output']>;
};

export type Wishlist = {
  __typename?: 'Wishlist';
  /** Whether requesting user can modify this wishlist */
  can_modify: Scalars['Boolean']['output'];
  /** Whether requesting user can view this wishlist */
  can_view: Scalars['Boolean']['output'];
  created_at: Scalars['DateTimeISO']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  is_active: Scalars['Boolean']['output'];
  items: Array<WishlistItem>;
  name: Scalars['String']['output'];
  settings: WishlistSettings;
  /** Public share URL if public */
  share_url?: Maybe<Scalars['String']['output']>;
  /** Wishlist statistics */
  stats: WishlistStats;
  total_items: Scalars['Int']['output'];
  type: WishlistType;
  updated_at?: Maybe<Scalars['DateTimeISO']['output']>;
  user_id: Scalars['String']['output'];
};

export type WishlistItem = {
  __typename?: 'WishlistItem';
  added_at: Scalars['DateTimeISO']['output'];
  currency?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  metadata?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  notification_price?: Maybe<Scalars['Float']['output']>;
  price_at_addition?: Maybe<Scalars['Float']['output']>;
  /** Priority from 1-5 */
  priority?: Maybe<Scalars['Int']['output']>;
  product_id: Scalars['String']['output'];
  variant_id?: Maybe<Scalars['String']['output']>;
};

export type WishlistOperationResponse = {
  __typename?: 'WishlistOperationResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
  wishlist?: Maybe<Wishlist>;
};

/** Privacy settings for wishlists */
export enum WishlistPrivacy {
  PRIVATE = 'PRIVATE',
  PUBLIC = 'PUBLIC',
  SHARED = 'SHARED'
}

export type WishlistSettings = {
  __typename?: 'WishlistSettings';
  allow_price_alerts: Scalars['Boolean']['output'];
  email_notifications: Scalars['Boolean']['output'];
  privacy: WishlistPrivacy;
  public_share_code?: Maybe<Scalars['String']['output']>;
  push_notifications: Scalars['Boolean']['output'];
  share_with_users?: Maybe<Array<Scalars['String']['output']>>;
};

export type WishlistSettingsInput = {
  allow_price_alerts?: InputMaybe<Scalars['Boolean']['input']>;
  email_notifications?: InputMaybe<Scalars['Boolean']['input']>;
  privacy?: InputMaybe<WishlistPrivacy>;
  push_notifications?: InputMaybe<Scalars['Boolean']['input']>;
  share_with_users?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type WishlistStats = {
  __typename?: 'WishlistStats';
  average_price: Scalars['Float']['output'];
  items_with_alerts: Scalars['Int']['output'];
  recent_additions: Scalars['Int']['output'];
  total_items: Scalars['Int']['output'];
  total_value: Scalars['Float']['output'];
};

export type WishlistStatsResponse = {
  __typename?: 'WishlistStatsResponse';
  active_wishlists: Scalars['Int']['output'];
  avg_items_per_wishlist: Scalars['Float']['output'];
  most_popular_products: Array<PopularProduct>;
  total_items: Scalars['Int']['output'];
  total_wishlists: Scalars['Int']['output'];
  wishlists_with_alerts: Scalars['Int']['output'];
};

/** Types of wishlists */
export enum WishlistType {
  CUSTOM = 'CUSTOM',
  DEFAULT = 'DEFAULT',
  FAVORITES = 'FAVORITES',
  GIFT_REGISTRY = 'GIFT_REGISTRY'
}

export type ZeroResultQuery = {
  __typename?: 'ZeroResultQuery';
  count: Scalars['Int']['output'];
  query: Scalars['String']['output'];
};

export type CartItemCardFragment = { __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string };

export type CartDetailsFragment = { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> };

export type CartSummaryFragment = { __typename?: 'Cart', id: string, currency: string, subtotal: number, shipping: number, tax: number, total: number, items: Array<{ __typename?: 'CartItem', id: string, qty: number, unitPrice: number }> };

export type CategoryCardFragment = { __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, created_at?: string | null | undefined, updated_at?: string | null | undefined };

export type CategoryTreeFragment = { __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, children?: Array<{ __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string }> | null | undefined };

export type ProductCardFragment = { __typename?: 'Product', id: string, name: string, description?: string | null | undefined, price: number, stock: number, images?: Array<string> | null | undefined, tags?: Array<string> | null | undefined, is_visible: boolean, status: ProductStatus, category_id: string, created_at: string };

export type ProductDetailsFragment = { __typename?: 'Product', id: string, name: string, description?: string | null | undefined, price: number, stock: number, images?: Array<string> | null | undefined, tags?: Array<string> | null | undefined, attributes: any, is_visible: boolean, status: ProductStatus, category_id: string, gender?: string | null | undefined, owner_id?: string | null | undefined, published_at?: string | null | undefined, unpublished_at?: string | null | undefined, created_at: string, variants: Array<{ __typename?: 'ProductVariant', id: string, sku: string, price: number, stock: number, status: VariantStatus, options: any, images?: Array<string> | null | undefined, product_id: string, created_at: string, updated_at?: string | null | undefined }> };

export type ProductVariantCardFragment = { __typename?: 'ProductVariant', id: string, sku: string, price: number, stock: number, status: VariantStatus, options: any, images?: Array<string> | null | undefined, product_id: string, created_at: string, updated_at?: string | null | undefined };

export type UserBasicFragment = { __typename?: 'User', id: string, email: string, name: string, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, last_login?: string | null | undefined };

export type UserProfileFragment = { __typename?: 'User', id: string, email: string, name: string, mobile?: string | null | undefined, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, updated_at?: string | null | undefined, last_login?: string | null | undefined, deleted_at?: string | null | undefined };

export type LoginMutationVariables = Exact<{
  data: LoginInput;
}>;


export type LoginMutation = { __typename?: 'Mutation', login: string };

export type RegisterUserMutationVariables = Exact<{
  data: UserInput;
}>;


export type RegisterUserMutation = { __typename?: 'Mutation', registerUser: { __typename?: 'User', id: string, email: string, name: string, mobile?: string | null | undefined, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, updated_at?: string | null | undefined, last_login?: string | null | undefined, deleted_at?: string | null | undefined } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { __typename?: 'Mutation', logout: boolean };

export type ChangePasswordMutationVariables = Exact<{
  currentPassword: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
}>;


export type ChangePasswordMutation = { __typename?: 'Mutation', changePassword: boolean };

export type InitiatePasswordResetMutationVariables = Exact<{
  data: InitiatePasswordResetInput;
}>;


export type InitiatePasswordResetMutation = { __typename?: 'Mutation', initiatePasswordReset: boolean };

export type CompletePasswordResetMutationVariables = Exact<{
  data: CompletePasswordResetInput;
}>;


export type CompletePasswordResetMutation = { __typename?: 'Mutation', completePasswordReset: boolean };

export type SendVerificationEmailMutationVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type SendVerificationEmailMutation = { __typename?: 'Mutation', sendVerificationEmail: boolean };

export type VerifyEmailMutationVariables = Exact<{
  token: Scalars['String']['input'];
}>;


export type VerifyEmailMutation = { __typename?: 'Mutation', verifyEmail: boolean };

export type UpdateMeMutationVariables = Exact<{
  data: UpdateUserInput;
}>;


export type UpdateMeMutation = { __typename?: 'Mutation', updateMe: { __typename?: 'User', id: string, email: string, name: string, mobile?: string | null | undefined, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, updated_at?: string | null | undefined, last_login?: string | null | undefined, deleted_at?: string | null | undefined } };

export type AddToCartMutationVariables = Exact<{
  productId: Scalars['ID']['input'];
  variantId: Scalars['ID']['input'];
  qty: Scalars['Int']['input'];
  unitPrice: Scalars['Int']['input'];
  currency: Scalars['String']['input'];
  attributes?: InputMaybe<Scalars['JSONObject']['input']>;
}>;


export type AddToCartMutation = { __typename?: 'Mutation', addToCart: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type UpdateCartItemQuantityMutationVariables = Exact<{
  itemId: Scalars['ID']['input'];
  qty: Scalars['Int']['input'];
}>;


export type UpdateCartItemQuantityMutation = { __typename?: 'Mutation', updateCartItemQuantity: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type RemoveCartItemMutationVariables = Exact<{
  itemId: Scalars['ID']['input'];
}>;


export type RemoveCartItemMutation = { __typename?: 'Mutation', removeCartItem: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type ClearCartMutationVariables = Exact<{ [key: string]: never; }>;


export type ClearCartMutation = { __typename?: 'Mutation', clearCart: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type LockCartMutationVariables = Exact<{
  ttlSeconds?: InputMaybe<Scalars['Int']['input']>;
}>;


export type LockCartMutation = { __typename?: 'Mutation', lockCart: boolean };

export type UnlockCartMutationVariables = Exact<{ [key: string]: never; }>;


export type UnlockCartMutation = { __typename?: 'Mutation', unlockCart: boolean };

export type SyncCartMutationVariables = Exact<{ [key: string]: never; }>;


export type SyncCartMutation = { __typename?: 'Mutation', syncCart: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type ConvertCartCurrencyMutationVariables = Exact<{
  newCurrency: Scalars['String']['input'];
}>;


export type ConvertCartCurrencyMutation = { __typename?: 'Mutation', convertCartCurrency: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type TrackSearchInteractionMutationVariables = Exact<{
  input: SearchInteractionInput;
}>;


export type TrackSearchInteractionMutation = { __typename?: 'Mutation', trackSearchInteraction: { __typename?: 'InteractionResponse', success: boolean, message?: string | null | undefined } };

export type ClearSearchCacheMutationVariables = Exact<{
  pattern?: InputMaybe<Scalars['String']['input']>;
}>;


export type ClearSearchCacheMutation = { __typename?: 'Mutation', clearSearchCache: { __typename?: 'InteractionResponse', success: boolean, message?: string | null | undefined } };

export type WarmupSearchCacheMutationVariables = Exact<{
  queries: Array<Scalars['String']['input']> | Scalars['String']['input'];
}>;


export type WarmupSearchCacheMutation = { __typename?: 'Mutation', warmupSearchCache: { __typename?: 'InteractionResponse', success: boolean, message?: string | null | undefined } };

export type ViewCartQueryVariables = Exact<{ [key: string]: never; }>;


export type ViewCartQuery = { __typename?: 'Query', viewCart: { __typename?: 'Cart', id: string, userId?: string | null | undefined, sessionId?: string | null | undefined, currency: string, subtotal: number, shipping: number, tax: number, total: number, lockedUntil?: string | null | undefined, updated_at: string, items: Array<{ __typename?: 'CartItem', id: string, productId: string, variantId: string, qty: number, unitPrice: number, title?: string | null | undefined, image?: string | null | undefined, currency: string, attributes: any, created_at: string, updated_at: string }> } };

export type HasCartQueryVariables = Exact<{ [key: string]: never; }>;


export type HasCartQuery = { __typename?: 'Query', hasCart: boolean };

export type IsCartLockedQueryVariables = Exact<{ [key: string]: never; }>;


export type IsCartLockedQuery = { __typename?: 'Query', isCartLocked: boolean };

export type GetCategoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCategoriesQuery = { __typename?: 'Query', categories: Array<{ __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, created_at?: string | null | undefined, updated_at?: string | null | undefined }> };

export type GetCategoryTreeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCategoryTreeQuery = { __typename?: 'Query', categoryTree: Array<{ __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, children?: Array<{ __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string }> | null | undefined }> };

export type GetCategoryQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetCategoryQuery = { __typename?: 'Query', category: { __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, created_at?: string | null | undefined, updated_at?: string | null | undefined } };

export type GetCategoryBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetCategoryBySlugQuery = { __typename?: 'Query', categoryBySlug: { __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, created_at?: string | null | undefined, updated_at?: string | null | undefined } };

export type GetCategoryPathQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetCategoryPathQuery = { __typename?: 'Query', categoryPath: Array<{ __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, created_at?: string | null | undefined, updated_at?: string | null | undefined }> };

export type GetChildCategoriesQueryVariables = Exact<{
  parent_id?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetChildCategoriesQuery = { __typename?: 'Query', childrenOf: Array<{ __typename?: 'Category', id: string, name: string, slug: string, description?: string | null | undefined, is_active: boolean, parent_id?: string | null | undefined, sort_order?: number | null | undefined, productCount: number, localizedName: string, created_at?: string | null | undefined, updated_at?: string | null | undefined }> };

export type GetAllProductsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAllProductsQuery = { __typename?: 'Query', getAllProducts: { __typename?: 'ProductPagination', total: number, hasMore: boolean, items: Array<{ __typename?: 'Product', id: string, name: string, description?: string | null | undefined, price: number, stock: number, images?: Array<string> | null | undefined, tags?: Array<string> | null | undefined, is_visible: boolean, status: ProductStatus, category_id: string, created_at: string }> } };

export type GetProductDetailsQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetProductDetailsQuery = { __typename?: 'Query', product?: { __typename?: 'Product', id: string, name: string, description?: string | null | undefined, price: number, stock: number, images?: Array<string> | null | undefined, tags?: Array<string> | null | undefined, attributes: any, is_visible: boolean, status: ProductStatus, category_id: string, gender?: string | null | undefined, owner_id?: string | null | undefined, published_at?: string | null | undefined, unpublished_at?: string | null | undefined, created_at: string, variants: Array<{ __typename?: 'ProductVariant', id: string, sku: string, price: number, stock: number, status: VariantStatus, options: any, images?: Array<string> | null | undefined, product_id: string, created_at: string, updated_at?: string | null | undefined }> } | null | undefined };

export type SearchProductsQueryVariables = Exact<{
  input: AdvancedSearchInput;
}>;


export type SearchProductsQuery = { __typename?: 'Query', searchProducts: { __typename?: 'SearchResult', total: number, hasMore: boolean, searchId: string, took?: number | null | undefined, items: Array<{ __typename?: 'Product', id: string, name: string, description?: string | null | undefined, price: number, stock: number, images?: Array<string> | null | undefined, tags?: Array<string> | null | undefined, is_visible: boolean, status: ProductStatus, category_id: string, created_at: string }>, facets?: { __typename?: 'SearchFacets', categories: Array<{ __typename?: 'FacetBucket', value: string, count: number, selected?: boolean | null | undefined }>, brands: Array<{ __typename?: 'FacetBucket', value: string, count: number, selected?: boolean | null | undefined }>, priceRanges: Array<{ __typename?: 'PriceRange', min: number, max: number, count: number, selected?: boolean | null | undefined }>, availability: Array<{ __typename?: 'FacetBucket', value: string, count: number, selected?: boolean | null | undefined }>, tags: Array<{ __typename?: 'FacetBucket', value: string, count: number, selected?: boolean | null | undefined }> } | null | undefined, suggestions?: Array<{ __typename?: 'SearchSuggestion', text: string, type: SuggestionType, score: number, context?: string | null | undefined }> | null | undefined } };

export type GetPopularSearchTermsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetPopularSearchTermsQuery = { __typename?: 'Query', getPopularSearchTerms: Array<string> };

export type GetSearchSuggestionsQueryVariables = Exact<{
  prefix: Scalars['String']['input'];
  context?: InputMaybe<SearchContext>;
}>;


export type GetSearchSuggestionsQuery = { __typename?: 'Query', getSearchSuggestions: { __typename?: 'SuggestionResponse', success: boolean, message?: string | null | undefined, suggestions: Array<{ __typename?: 'SearchSuggestion', text: string, type: SuggestionType, score: number, context?: string | null | undefined }> } };

export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = { __typename?: 'Query', me: { __typename?: 'User', id: string, email: string, name: string, mobile?: string | null | undefined, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, updated_at?: string | null | undefined, last_login?: string | null | undefined, deleted_at?: string | null | undefined } };

export type GetUserQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetUserQuery = { __typename?: 'Query', user: { __typename?: 'User', id: string, email: string, name: string, mobile?: string | null | undefined, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, updated_at?: string | null | undefined, last_login?: string | null | undefined, deleted_at?: string | null | undefined } };

export type SearchUsersQueryVariables = Exact<{
  filter: UserSearchInput;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type SearchUsersQuery = { __typename?: 'Query', searchUsers: { __typename?: 'UserPagination', total: number, hasMore: boolean, items: Array<{ __typename?: 'User', id: string, email: string, name: string, role: UserRole, is_active: boolean, is_verified?: boolean | null | undefined, created_at: string, last_login?: string | null | undefined }> } };

export const CartItemCardFragmentDoc = gql`
    fragment CartItemCard on CartItem {
  id
  productId
  variantId
  qty
  unitPrice
  title
  image
  currency
  attributes
  created_at
  updated_at
}
    `;
export const CartDetailsFragmentDoc = gql`
    fragment CartDetails on Cart {
  id
  userId
  sessionId
  currency
  subtotal
  shipping
  tax
  total
  lockedUntil
  updated_at
  items {
    ...CartItemCard
  }
}
    ${CartItemCardFragmentDoc}`;
export const CartSummaryFragmentDoc = gql`
    fragment CartSummary on Cart {
  id
  currency
  subtotal
  shipping
  tax
  total
  items {
    id
    qty
    unitPrice
  }
}
    `;
export const CategoryCardFragmentDoc = gql`
    fragment CategoryCard on Category {
  id
  name
  slug
  description
  is_active
  parent_id
  sort_order
  productCount
  localizedName(lang: "en")
  created_at
  updated_at
}
    `;
export const CategoryTreeFragmentDoc = gql`
    fragment CategoryTree on Category {
  id
  name
  slug
  description
  is_active
  parent_id
  sort_order
  productCount
  localizedName(lang: "en")
  children {
    id
    name
    slug
    description
    is_active
    parent_id
    sort_order
    productCount
    localizedName(lang: "en")
  }
}
    `;
export const ProductCardFragmentDoc = gql`
    fragment ProductCard on Product {
  id
  name
  description
  price
  stock
  images
  tags
  is_visible
  status
  category_id
  created_at
}
    `;
export const ProductDetailsFragmentDoc = gql`
    fragment ProductDetails on Product {
  id
  name
  description
  price
  stock
  images
  tags
  attributes
  is_visible
  status
  category_id
  gender
  owner_id
  published_at
  unpublished_at
  created_at
  variants {
    id
    sku
    price
    stock
    status
    options
    images
    product_id
    created_at
    updated_at
  }
}
    `;
export const ProductVariantCardFragmentDoc = gql`
    fragment ProductVariantCard on ProductVariant {
  id
  sku
  price
  stock
  status
  options
  images
  product_id
  created_at
  updated_at
}
    `;
export const UserBasicFragmentDoc = gql`
    fragment UserBasic on User {
  id
  email
  name
  role
  is_active
  is_verified
  created_at
  last_login
}
    `;
export const UserProfileFragmentDoc = gql`
    fragment UserProfile on User {
  id
  email
  name
  mobile
  role
  is_active
  is_verified
  created_at
  updated_at
  last_login
  deleted_at
}
    `;
export const LoginDocument = gql`
    mutation Login($data: LoginInput!) {
  login(data: $data)
}
    `;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export const RegisterUserDocument = gql`
    mutation RegisterUser($data: UserInput!) {
  registerUser(data: $data) {
    ...UserProfile
  }
}
    ${UserProfileFragmentDoc}`;

/**
 * __useRegisterUserMutation__
 *
 * To run a mutation, you first call `useRegisterUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerUserMutation, { data, loading, error }] = useRegisterUserMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useRegisterUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RegisterUserMutation, RegisterUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RegisterUserMutation, RegisterUserMutationVariables>(RegisterUserDocument, options);
      }
export type RegisterUserMutationHookResult = ReturnType<typeof useRegisterUserMutation>;
export const LogoutDocument = gql`
    mutation Logout {
  logout
}
    `;

/**
 * __useLogoutMutation__
 *
 * To run a mutation, you first call `useLogoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLogoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [logoutMutation, { data, loading, error }] = useLogoutMutation({
 *   variables: {
 *   },
 * });
 */
export function useLogoutMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LogoutMutation, LogoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LogoutMutation, LogoutMutationVariables>(LogoutDocument, options);
      }
export type LogoutMutationHookResult = ReturnType<typeof useLogoutMutation>;
export const ChangePasswordDocument = gql`
    mutation ChangePassword($currentPassword: String!, $newPassword: String!) {
  changePassword(currentPassword: $currentPassword, newPassword: $newPassword)
}
    `;

/**
 * __useChangePasswordMutation__
 *
 * To run a mutation, you first call `useChangePasswordMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useChangePasswordMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [changePasswordMutation, { data, loading, error }] = useChangePasswordMutation({
 *   variables: {
 *      currentPassword: // value for 'currentPassword'
 *      newPassword: // value for 'newPassword'
 *   },
 * });
 */
export function useChangePasswordMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ChangePasswordMutation, ChangePasswordMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ChangePasswordMutation, ChangePasswordMutationVariables>(ChangePasswordDocument, options);
      }
export type ChangePasswordMutationHookResult = ReturnType<typeof useChangePasswordMutation>;
export const InitiatePasswordResetDocument = gql`
    mutation InitiatePasswordReset($data: InitiatePasswordResetInput!) {
  initiatePasswordReset(data: $data)
}
    `;

/**
 * __useInitiatePasswordResetMutation__
 *
 * To run a mutation, you first call `useInitiatePasswordResetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useInitiatePasswordResetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [initiatePasswordResetMutation, { data, loading, error }] = useInitiatePasswordResetMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useInitiatePasswordResetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<InitiatePasswordResetMutation, InitiatePasswordResetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<InitiatePasswordResetMutation, InitiatePasswordResetMutationVariables>(InitiatePasswordResetDocument, options);
      }
export type InitiatePasswordResetMutationHookResult = ReturnType<typeof useInitiatePasswordResetMutation>;
export const CompletePasswordResetDocument = gql`
    mutation CompletePasswordReset($data: CompletePasswordResetInput!) {
  completePasswordReset(data: $data)
}
    `;

/**
 * __useCompletePasswordResetMutation__
 *
 * To run a mutation, you first call `useCompletePasswordResetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCompletePasswordResetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [completePasswordResetMutation, { data, loading, error }] = useCompletePasswordResetMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useCompletePasswordResetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CompletePasswordResetMutation, CompletePasswordResetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CompletePasswordResetMutation, CompletePasswordResetMutationVariables>(CompletePasswordResetDocument, options);
      }
export type CompletePasswordResetMutationHookResult = ReturnType<typeof useCompletePasswordResetMutation>;
export const SendVerificationEmailDocument = gql`
    mutation SendVerificationEmail($email: String!) {
  sendVerificationEmail(email: $email)
}
    `;

/**
 * __useSendVerificationEmailMutation__
 *
 * To run a mutation, you first call `useSendVerificationEmailMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSendVerificationEmailMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sendVerificationEmailMutation, { data, loading, error }] = useSendVerificationEmailMutation({
 *   variables: {
 *      email: // value for 'email'
 *   },
 * });
 */
export function useSendVerificationEmailMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SendVerificationEmailMutation, SendVerificationEmailMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SendVerificationEmailMutation, SendVerificationEmailMutationVariables>(SendVerificationEmailDocument, options);
      }
export type SendVerificationEmailMutationHookResult = ReturnType<typeof useSendVerificationEmailMutation>;
export const VerifyEmailDocument = gql`
    mutation VerifyEmail($token: String!) {
  verifyEmail(token: $token)
}
    `;

/**
 * __useVerifyEmailMutation__
 *
 * To run a mutation, you first call `useVerifyEmailMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useVerifyEmailMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [verifyEmailMutation, { data, loading, error }] = useVerifyEmailMutation({
 *   variables: {
 *      token: // value for 'token'
 *   },
 * });
 */
export function useVerifyEmailMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<VerifyEmailMutation, VerifyEmailMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<VerifyEmailMutation, VerifyEmailMutationVariables>(VerifyEmailDocument, options);
      }
export type VerifyEmailMutationHookResult = ReturnType<typeof useVerifyEmailMutation>;
export const UpdateMeDocument = gql`
    mutation UpdateMe($data: UpdateUserInput!) {
  updateMe(data: $data) {
    ...UserProfile
  }
}
    ${UserProfileFragmentDoc}`;

/**
 * __useUpdateMeMutation__
 *
 * To run a mutation, you first call `useUpdateMeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateMeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateMeMutation, { data, loading, error }] = useUpdateMeMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useUpdateMeMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateMeMutation, UpdateMeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateMeMutation, UpdateMeMutationVariables>(UpdateMeDocument, options);
      }
export type UpdateMeMutationHookResult = ReturnType<typeof useUpdateMeMutation>;
export const AddToCartDocument = gql`
    mutation AddToCart($productId: ID!, $variantId: ID!, $qty: Int!, $unitPrice: Int!, $currency: String!, $attributes: JSONObject) {
  addToCart(
    productId: $productId
    variantId: $variantId
    qty: $qty
    unitPrice: $unitPrice
    currency: $currency
    attributes: $attributes
  ) {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useAddToCartMutation__
 *
 * To run a mutation, you first call `useAddToCartMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddToCartMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addToCartMutation, { data, loading, error }] = useAddToCartMutation({
 *   variables: {
 *      productId: // value for 'productId'
 *      variantId: // value for 'variantId'
 *      qty: // value for 'qty'
 *      unitPrice: // value for 'unitPrice'
 *      currency: // value for 'currency'
 *      attributes: // value for 'attributes'
 *   },
 * });
 */
export function useAddToCartMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddToCartMutation, AddToCartMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AddToCartMutation, AddToCartMutationVariables>(AddToCartDocument, options);
      }
export type AddToCartMutationHookResult = ReturnType<typeof useAddToCartMutation>;
export const UpdateCartItemQuantityDocument = gql`
    mutation UpdateCartItemQuantity($itemId: ID!, $qty: Int!) {
  updateCartItemQuantity(itemId: $itemId, qty: $qty) {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useUpdateCartItemQuantityMutation__
 *
 * To run a mutation, you first call `useUpdateCartItemQuantityMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCartItemQuantityMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCartItemQuantityMutation, { data, loading, error }] = useUpdateCartItemQuantityMutation({
 *   variables: {
 *      itemId: // value for 'itemId'
 *      qty: // value for 'qty'
 *   },
 * });
 */
export function useUpdateCartItemQuantityMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateCartItemQuantityMutation, UpdateCartItemQuantityMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateCartItemQuantityMutation, UpdateCartItemQuantityMutationVariables>(UpdateCartItemQuantityDocument, options);
      }
export type UpdateCartItemQuantityMutationHookResult = ReturnType<typeof useUpdateCartItemQuantityMutation>;
export const RemoveCartItemDocument = gql`
    mutation RemoveCartItem($itemId: ID!) {
  removeCartItem(itemId: $itemId) {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useRemoveCartItemMutation__
 *
 * To run a mutation, you first call `useRemoveCartItemMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveCartItemMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeCartItemMutation, { data, loading, error }] = useRemoveCartItemMutation({
 *   variables: {
 *      itemId: // value for 'itemId'
 *   },
 * });
 */
export function useRemoveCartItemMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RemoveCartItemMutation, RemoveCartItemMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RemoveCartItemMutation, RemoveCartItemMutationVariables>(RemoveCartItemDocument, options);
      }
export type RemoveCartItemMutationHookResult = ReturnType<typeof useRemoveCartItemMutation>;
export const ClearCartDocument = gql`
    mutation ClearCart {
  clearCart {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useClearCartMutation__
 *
 * To run a mutation, you first call `useClearCartMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useClearCartMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [clearCartMutation, { data, loading, error }] = useClearCartMutation({
 *   variables: {
 *   },
 * });
 */
export function useClearCartMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ClearCartMutation, ClearCartMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ClearCartMutation, ClearCartMutationVariables>(ClearCartDocument, options);
      }
export type ClearCartMutationHookResult = ReturnType<typeof useClearCartMutation>;
export const LockCartDocument = gql`
    mutation LockCart($ttlSeconds: Int = 900) {
  lockCart(ttlSeconds: $ttlSeconds)
}
    `;

/**
 * __useLockCartMutation__
 *
 * To run a mutation, you first call `useLockCartMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLockCartMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [lockCartMutation, { data, loading, error }] = useLockCartMutation({
 *   variables: {
 *      ttlSeconds: // value for 'ttlSeconds'
 *   },
 * });
 */
export function useLockCartMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LockCartMutation, LockCartMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LockCartMutation, LockCartMutationVariables>(LockCartDocument, options);
      }
export type LockCartMutationHookResult = ReturnType<typeof useLockCartMutation>;
export const UnlockCartDocument = gql`
    mutation UnlockCart {
  unlockCart
}
    `;

/**
 * __useUnlockCartMutation__
 *
 * To run a mutation, you first call `useUnlockCartMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnlockCartMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unlockCartMutation, { data, loading, error }] = useUnlockCartMutation({
 *   variables: {
 *   },
 * });
 */
export function useUnlockCartMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UnlockCartMutation, UnlockCartMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UnlockCartMutation, UnlockCartMutationVariables>(UnlockCartDocument, options);
      }
export type UnlockCartMutationHookResult = ReturnType<typeof useUnlockCartMutation>;
export const SyncCartDocument = gql`
    mutation SyncCart {
  syncCart {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useSyncCartMutation__
 *
 * To run a mutation, you first call `useSyncCartMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSyncCartMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [syncCartMutation, { data, loading, error }] = useSyncCartMutation({
 *   variables: {
 *   },
 * });
 */
export function useSyncCartMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SyncCartMutation, SyncCartMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SyncCartMutation, SyncCartMutationVariables>(SyncCartDocument, options);
      }
export type SyncCartMutationHookResult = ReturnType<typeof useSyncCartMutation>;
export const ConvertCartCurrencyDocument = gql`
    mutation ConvertCartCurrency($newCurrency: String!) {
  convertCartCurrency(newCurrency: $newCurrency) {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useConvertCartCurrencyMutation__
 *
 * To run a mutation, you first call `useConvertCartCurrencyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useConvertCartCurrencyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [convertCartCurrencyMutation, { data, loading, error }] = useConvertCartCurrencyMutation({
 *   variables: {
 *      newCurrency: // value for 'newCurrency'
 *   },
 * });
 */
export function useConvertCartCurrencyMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ConvertCartCurrencyMutation, ConvertCartCurrencyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ConvertCartCurrencyMutation, ConvertCartCurrencyMutationVariables>(ConvertCartCurrencyDocument, options);
      }
export type ConvertCartCurrencyMutationHookResult = ReturnType<typeof useConvertCartCurrencyMutation>;
export const TrackSearchInteractionDocument = gql`
    mutation TrackSearchInteraction($input: SearchInteractionInput!) {
  trackSearchInteraction(input: $input) {
    success
    message
  }
}
    `;

/**
 * __useTrackSearchInteractionMutation__
 *
 * To run a mutation, you first call `useTrackSearchInteractionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useTrackSearchInteractionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [trackSearchInteractionMutation, { data, loading, error }] = useTrackSearchInteractionMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useTrackSearchInteractionMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<TrackSearchInteractionMutation, TrackSearchInteractionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<TrackSearchInteractionMutation, TrackSearchInteractionMutationVariables>(TrackSearchInteractionDocument, options);
      }
export type TrackSearchInteractionMutationHookResult = ReturnType<typeof useTrackSearchInteractionMutation>;
export const ClearSearchCacheDocument = gql`
    mutation ClearSearchCache($pattern: String) {
  clearSearchCache(pattern: $pattern) {
    success
    message
  }
}
    `;

/**
 * __useClearSearchCacheMutation__
 *
 * To run a mutation, you first call `useClearSearchCacheMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useClearSearchCacheMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [clearSearchCacheMutation, { data, loading, error }] = useClearSearchCacheMutation({
 *   variables: {
 *      pattern: // value for 'pattern'
 *   },
 * });
 */
export function useClearSearchCacheMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ClearSearchCacheMutation, ClearSearchCacheMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ClearSearchCacheMutation, ClearSearchCacheMutationVariables>(ClearSearchCacheDocument, options);
      }
export type ClearSearchCacheMutationHookResult = ReturnType<typeof useClearSearchCacheMutation>;
export const WarmupSearchCacheDocument = gql`
    mutation WarmupSearchCache($queries: [String!]!) {
  warmupSearchCache(queries: $queries) {
    success
    message
  }
}
    `;

/**
 * __useWarmupSearchCacheMutation__
 *
 * To run a mutation, you first call `useWarmupSearchCacheMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useWarmupSearchCacheMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [warmupSearchCacheMutation, { data, loading, error }] = useWarmupSearchCacheMutation({
 *   variables: {
 *      queries: // value for 'queries'
 *   },
 * });
 */
export function useWarmupSearchCacheMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<WarmupSearchCacheMutation, WarmupSearchCacheMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<WarmupSearchCacheMutation, WarmupSearchCacheMutationVariables>(WarmupSearchCacheDocument, options);
      }
export type WarmupSearchCacheMutationHookResult = ReturnType<typeof useWarmupSearchCacheMutation>;
export const ViewCartDocument = gql`
    query ViewCart {
  viewCart {
    ...CartDetails
  }
}
    ${CartDetailsFragmentDoc}`;

/**
 * __useViewCartQuery__
 *
 * To run a query within a React component, call `useViewCartQuery` and pass it any options that fit your needs.
 * When your component renders, `useViewCartQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useViewCartQuery({
 *   variables: {
 *   },
 * });
 */
export function useViewCartQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ViewCartQuery, ViewCartQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ViewCartQuery, ViewCartQueryVariables>(ViewCartDocument, options);
      }
export function useViewCartLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ViewCartQuery, ViewCartQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ViewCartQuery, ViewCartQueryVariables>(ViewCartDocument, options);
        }
export function useViewCartSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ViewCartQuery, ViewCartQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<ViewCartQuery, ViewCartQueryVariables>(ViewCartDocument, options);
        }
export type ViewCartQueryHookResult = ReturnType<typeof useViewCartQuery>;
export type ViewCartLazyQueryHookResult = ReturnType<typeof useViewCartLazyQuery>;
export type ViewCartSuspenseQueryHookResult = ReturnType<typeof useViewCartSuspenseQuery>;
export const HasCartDocument = gql`
    query HasCart {
  hasCart
}
    `;

/**
 * __useHasCartQuery__
 *
 * To run a query within a React component, call `useHasCartQuery` and pass it any options that fit your needs.
 * When your component renders, `useHasCartQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useHasCartQuery({
 *   variables: {
 *   },
 * });
 */
export function useHasCartQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<HasCartQuery, HasCartQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<HasCartQuery, HasCartQueryVariables>(HasCartDocument, options);
      }
export function useHasCartLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<HasCartQuery, HasCartQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<HasCartQuery, HasCartQueryVariables>(HasCartDocument, options);
        }
export function useHasCartSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<HasCartQuery, HasCartQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<HasCartQuery, HasCartQueryVariables>(HasCartDocument, options);
        }
export type HasCartQueryHookResult = ReturnType<typeof useHasCartQuery>;
export type HasCartLazyQueryHookResult = ReturnType<typeof useHasCartLazyQuery>;
export type HasCartSuspenseQueryHookResult = ReturnType<typeof useHasCartSuspenseQuery>;
export const IsCartLockedDocument = gql`
    query IsCartLocked {
  isCartLocked
}
    `;

/**
 * __useIsCartLockedQuery__
 *
 * To run a query within a React component, call `useIsCartLockedQuery` and pass it any options that fit your needs.
 * When your component renders, `useIsCartLockedQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useIsCartLockedQuery({
 *   variables: {
 *   },
 * });
 */
export function useIsCartLockedQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<IsCartLockedQuery, IsCartLockedQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<IsCartLockedQuery, IsCartLockedQueryVariables>(IsCartLockedDocument, options);
      }
export function useIsCartLockedLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<IsCartLockedQuery, IsCartLockedQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<IsCartLockedQuery, IsCartLockedQueryVariables>(IsCartLockedDocument, options);
        }
export function useIsCartLockedSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<IsCartLockedQuery, IsCartLockedQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<IsCartLockedQuery, IsCartLockedQueryVariables>(IsCartLockedDocument, options);
        }
export type IsCartLockedQueryHookResult = ReturnType<typeof useIsCartLockedQuery>;
export type IsCartLockedLazyQueryHookResult = ReturnType<typeof useIsCartLockedLazyQuery>;
export type IsCartLockedSuspenseQueryHookResult = ReturnType<typeof useIsCartLockedSuspenseQuery>;
export const GetCategoriesDocument = gql`
    query GetCategories {
  categories {
    ...CategoryCard
  }
}
    ${CategoryCardFragmentDoc}`;

/**
 * __useGetCategoriesQuery__
 *
 * To run a query within a React component, call `useGetCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoriesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetCategoriesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetCategoriesQuery, GetCategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetCategoriesQuery, GetCategoriesQueryVariables>(GetCategoriesDocument, options);
      }
export function useGetCategoriesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetCategoriesQuery, GetCategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetCategoriesQuery, GetCategoriesQueryVariables>(GetCategoriesDocument, options);
        }
export function useGetCategoriesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCategoriesQuery, GetCategoriesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetCategoriesQuery, GetCategoriesQueryVariables>(GetCategoriesDocument, options);
        }
export type GetCategoriesQueryHookResult = ReturnType<typeof useGetCategoriesQuery>;
export type GetCategoriesLazyQueryHookResult = ReturnType<typeof useGetCategoriesLazyQuery>;
export type GetCategoriesSuspenseQueryHookResult = ReturnType<typeof useGetCategoriesSuspenseQuery>;
export const GetCategoryTreeDocument = gql`
    query GetCategoryTree {
  categoryTree {
    ...CategoryTree
  }
}
    ${CategoryTreeFragmentDoc}`;

/**
 * __useGetCategoryTreeQuery__
 *
 * To run a query within a React component, call `useGetCategoryTreeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoryTreeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoryTreeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetCategoryTreeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetCategoryTreeQuery, GetCategoryTreeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetCategoryTreeQuery, GetCategoryTreeQueryVariables>(GetCategoryTreeDocument, options);
      }
export function useGetCategoryTreeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetCategoryTreeQuery, GetCategoryTreeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetCategoryTreeQuery, GetCategoryTreeQueryVariables>(GetCategoryTreeDocument, options);
        }
export function useGetCategoryTreeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCategoryTreeQuery, GetCategoryTreeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetCategoryTreeQuery, GetCategoryTreeQueryVariables>(GetCategoryTreeDocument, options);
        }
export type GetCategoryTreeQueryHookResult = ReturnType<typeof useGetCategoryTreeQuery>;
export type GetCategoryTreeLazyQueryHookResult = ReturnType<typeof useGetCategoryTreeLazyQuery>;
export type GetCategoryTreeSuspenseQueryHookResult = ReturnType<typeof useGetCategoryTreeSuspenseQuery>;
export const GetCategoryDocument = gql`
    query GetCategory($id: String!) {
  category(id: $id) {
    ...CategoryCard
  }
}
    ${CategoryCardFragmentDoc}`;

/**
 * __useGetCategoryQuery__
 *
 * To run a query within a React component, call `useGetCategoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoryQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetCategoryQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetCategoryQuery, GetCategoryQueryVariables> & ({ variables: GetCategoryQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetCategoryQuery, GetCategoryQueryVariables>(GetCategoryDocument, options);
      }
export function useGetCategoryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetCategoryQuery, GetCategoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetCategoryQuery, GetCategoryQueryVariables>(GetCategoryDocument, options);
        }
export function useGetCategorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCategoryQuery, GetCategoryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetCategoryQuery, GetCategoryQueryVariables>(GetCategoryDocument, options);
        }
export type GetCategoryQueryHookResult = ReturnType<typeof useGetCategoryQuery>;
export type GetCategoryLazyQueryHookResult = ReturnType<typeof useGetCategoryLazyQuery>;
export type GetCategorySuspenseQueryHookResult = ReturnType<typeof useGetCategorySuspenseQuery>;
export const GetCategoryBySlugDocument = gql`
    query GetCategoryBySlug($slug: String!) {
  categoryBySlug(slug: $slug) {
    ...CategoryCard
  }
}
    ${CategoryCardFragmentDoc}`;

/**
 * __useGetCategoryBySlugQuery__
 *
 * To run a query within a React component, call `useGetCategoryBySlugQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoryBySlugQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoryBySlugQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useGetCategoryBySlugQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetCategoryBySlugQuery, GetCategoryBySlugQueryVariables> & ({ variables: GetCategoryBySlugQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetCategoryBySlugQuery, GetCategoryBySlugQueryVariables>(GetCategoryBySlugDocument, options);
      }
export function useGetCategoryBySlugLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetCategoryBySlugQuery, GetCategoryBySlugQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetCategoryBySlugQuery, GetCategoryBySlugQueryVariables>(GetCategoryBySlugDocument, options);
        }
export function useGetCategoryBySlugSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCategoryBySlugQuery, GetCategoryBySlugQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetCategoryBySlugQuery, GetCategoryBySlugQueryVariables>(GetCategoryBySlugDocument, options);
        }
export type GetCategoryBySlugQueryHookResult = ReturnType<typeof useGetCategoryBySlugQuery>;
export type GetCategoryBySlugLazyQueryHookResult = ReturnType<typeof useGetCategoryBySlugLazyQuery>;
export type GetCategoryBySlugSuspenseQueryHookResult = ReturnType<typeof useGetCategoryBySlugSuspenseQuery>;
export const GetCategoryPathDocument = gql`
    query GetCategoryPath($id: String!) {
  categoryPath(id: $id) {
    ...CategoryCard
  }
}
    ${CategoryCardFragmentDoc}`;

/**
 * __useGetCategoryPathQuery__
 *
 * To run a query within a React component, call `useGetCategoryPathQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoryPathQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoryPathQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetCategoryPathQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetCategoryPathQuery, GetCategoryPathQueryVariables> & ({ variables: GetCategoryPathQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetCategoryPathQuery, GetCategoryPathQueryVariables>(GetCategoryPathDocument, options);
      }
export function useGetCategoryPathLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetCategoryPathQuery, GetCategoryPathQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetCategoryPathQuery, GetCategoryPathQueryVariables>(GetCategoryPathDocument, options);
        }
export function useGetCategoryPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCategoryPathQuery, GetCategoryPathQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetCategoryPathQuery, GetCategoryPathQueryVariables>(GetCategoryPathDocument, options);
        }
export type GetCategoryPathQueryHookResult = ReturnType<typeof useGetCategoryPathQuery>;
export type GetCategoryPathLazyQueryHookResult = ReturnType<typeof useGetCategoryPathLazyQuery>;
export type GetCategoryPathSuspenseQueryHookResult = ReturnType<typeof useGetCategoryPathSuspenseQuery>;
export const GetChildCategoriesDocument = gql`
    query GetChildCategories($parent_id: String) {
  childrenOf(parent_id: $parent_id) {
    ...CategoryCard
  }
}
    ${CategoryCardFragmentDoc}`;

/**
 * __useGetChildCategoriesQuery__
 *
 * To run a query within a React component, call `useGetChildCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetChildCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetChildCategoriesQuery({
 *   variables: {
 *      parent_id: // value for 'parent_id'
 *   },
 * });
 */
export function useGetChildCategoriesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetChildCategoriesQuery, GetChildCategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetChildCategoriesQuery, GetChildCategoriesQueryVariables>(GetChildCategoriesDocument, options);
      }
export function useGetChildCategoriesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetChildCategoriesQuery, GetChildCategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetChildCategoriesQuery, GetChildCategoriesQueryVariables>(GetChildCategoriesDocument, options);
        }
export function useGetChildCategoriesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetChildCategoriesQuery, GetChildCategoriesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetChildCategoriesQuery, GetChildCategoriesQueryVariables>(GetChildCategoriesDocument, options);
        }
export type GetChildCategoriesQueryHookResult = ReturnType<typeof useGetChildCategoriesQuery>;
export type GetChildCategoriesLazyQueryHookResult = ReturnType<typeof useGetChildCategoriesLazyQuery>;
export type GetChildCategoriesSuspenseQueryHookResult = ReturnType<typeof useGetChildCategoriesSuspenseQuery>;
export const GetAllProductsDocument = gql`
    query GetAllProducts($limit: Int = 20, $offset: Int = 0) {
  getAllProducts(limit: $limit, offset: $offset) {
    items {
      ...ProductCard
    }
    total
    hasMore
  }
}
    ${ProductCardFragmentDoc}`;

/**
 * __useGetAllProductsQuery__
 *
 * To run a query within a React component, call `useGetAllProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllProductsQuery({
 *   variables: {
 *      limit: // value for 'limit'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useGetAllProductsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetAllProductsQuery, GetAllProductsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetAllProductsQuery, GetAllProductsQueryVariables>(GetAllProductsDocument, options);
      }
export function useGetAllProductsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetAllProductsQuery, GetAllProductsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetAllProductsQuery, GetAllProductsQueryVariables>(GetAllProductsDocument, options);
        }
export function useGetAllProductsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAllProductsQuery, GetAllProductsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetAllProductsQuery, GetAllProductsQueryVariables>(GetAllProductsDocument, options);
        }
export type GetAllProductsQueryHookResult = ReturnType<typeof useGetAllProductsQuery>;
export type GetAllProductsLazyQueryHookResult = ReturnType<typeof useGetAllProductsLazyQuery>;
export type GetAllProductsSuspenseQueryHookResult = ReturnType<typeof useGetAllProductsSuspenseQuery>;
export const GetProductDetailsDocument = gql`
    query GetProductDetails($id: String!) {
  product(id: $id) {
    ...ProductDetails
  }
}
    ${ProductDetailsFragmentDoc}`;

/**
 * __useGetProductDetailsQuery__
 *
 * To run a query within a React component, call `useGetProductDetailsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductDetailsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductDetailsQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetProductDetailsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetProductDetailsQuery, GetProductDetailsQueryVariables> & ({ variables: GetProductDetailsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetProductDetailsQuery, GetProductDetailsQueryVariables>(GetProductDetailsDocument, options);
      }
export function useGetProductDetailsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetProductDetailsQuery, GetProductDetailsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetProductDetailsQuery, GetProductDetailsQueryVariables>(GetProductDetailsDocument, options);
        }
export function useGetProductDetailsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetProductDetailsQuery, GetProductDetailsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetProductDetailsQuery, GetProductDetailsQueryVariables>(GetProductDetailsDocument, options);
        }
export type GetProductDetailsQueryHookResult = ReturnType<typeof useGetProductDetailsQuery>;
export type GetProductDetailsLazyQueryHookResult = ReturnType<typeof useGetProductDetailsLazyQuery>;
export type GetProductDetailsSuspenseQueryHookResult = ReturnType<typeof useGetProductDetailsSuspenseQuery>;
export const SearchProductsDocument = gql`
    query SearchProducts($input: AdvancedSearchInput!) {
  searchProducts(input: $input) {
    items {
      ...ProductCard
    }
    total
    hasMore
    searchId
    took
    facets {
      categories {
        value
        count
        selected
      }
      brands {
        value
        count
        selected
      }
      priceRanges {
        min
        max
        count
        selected
      }
      availability {
        value
        count
        selected
      }
      tags {
        value
        count
        selected
      }
    }
    suggestions {
      text
      type
      score
      context
    }
  }
}
    ${ProductCardFragmentDoc}`;

/**
 * __useSearchProductsQuery__
 *
 * To run a query within a React component, call `useSearchProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSearchProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSearchProductsQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSearchProductsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SearchProductsQuery, SearchProductsQueryVariables> & ({ variables: SearchProductsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SearchProductsQuery, SearchProductsQueryVariables>(SearchProductsDocument, options);
      }
export function useSearchProductsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SearchProductsQuery, SearchProductsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SearchProductsQuery, SearchProductsQueryVariables>(SearchProductsDocument, options);
        }
export function useSearchProductsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchProductsQuery, SearchProductsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<SearchProductsQuery, SearchProductsQueryVariables>(SearchProductsDocument, options);
        }
export type SearchProductsQueryHookResult = ReturnType<typeof useSearchProductsQuery>;
export type SearchProductsLazyQueryHookResult = ReturnType<typeof useSearchProductsLazyQuery>;
export type SearchProductsSuspenseQueryHookResult = ReturnType<typeof useSearchProductsSuspenseQuery>;
export const GetPopularSearchTermsDocument = gql`
    query GetPopularSearchTerms($limit: Int = 10, $category: String) {
  getPopularSearchTerms(limit: $limit, category: $category)
}
    `;

/**
 * __useGetPopularSearchTermsQuery__
 *
 * To run a query within a React component, call `useGetPopularSearchTermsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPopularSearchTermsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPopularSearchTermsQuery({
 *   variables: {
 *      limit: // value for 'limit'
 *      category: // value for 'category'
 *   },
 * });
 */
export function useGetPopularSearchTermsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetPopularSearchTermsQuery, GetPopularSearchTermsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetPopularSearchTermsQuery, GetPopularSearchTermsQueryVariables>(GetPopularSearchTermsDocument, options);
      }
export function useGetPopularSearchTermsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetPopularSearchTermsQuery, GetPopularSearchTermsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetPopularSearchTermsQuery, GetPopularSearchTermsQueryVariables>(GetPopularSearchTermsDocument, options);
        }
export function useGetPopularSearchTermsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetPopularSearchTermsQuery, GetPopularSearchTermsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetPopularSearchTermsQuery, GetPopularSearchTermsQueryVariables>(GetPopularSearchTermsDocument, options);
        }
export type GetPopularSearchTermsQueryHookResult = ReturnType<typeof useGetPopularSearchTermsQuery>;
export type GetPopularSearchTermsLazyQueryHookResult = ReturnType<typeof useGetPopularSearchTermsLazyQuery>;
export type GetPopularSearchTermsSuspenseQueryHookResult = ReturnType<typeof useGetPopularSearchTermsSuspenseQuery>;
export const GetSearchSuggestionsDocument = gql`
    query GetSearchSuggestions($prefix: String!, $context: SearchContext) {
  getSearchSuggestions(prefix: $prefix, context: $context) {
    success
    message
    suggestions {
      text
      type
      score
      context
    }
  }
}
    `;

/**
 * __useGetSearchSuggestionsQuery__
 *
 * To run a query within a React component, call `useGetSearchSuggestionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSearchSuggestionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSearchSuggestionsQuery({
 *   variables: {
 *      prefix: // value for 'prefix'
 *      context: // value for 'context'
 *   },
 * });
 */
export function useGetSearchSuggestionsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetSearchSuggestionsQuery, GetSearchSuggestionsQueryVariables> & ({ variables: GetSearchSuggestionsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetSearchSuggestionsQuery, GetSearchSuggestionsQueryVariables>(GetSearchSuggestionsDocument, options);
      }
export function useGetSearchSuggestionsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetSearchSuggestionsQuery, GetSearchSuggestionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetSearchSuggestionsQuery, GetSearchSuggestionsQueryVariables>(GetSearchSuggestionsDocument, options);
        }
export function useGetSearchSuggestionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetSearchSuggestionsQuery, GetSearchSuggestionsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetSearchSuggestionsQuery, GetSearchSuggestionsQueryVariables>(GetSearchSuggestionsDocument, options);
        }
export type GetSearchSuggestionsQueryHookResult = ReturnType<typeof useGetSearchSuggestionsQuery>;
export type GetSearchSuggestionsLazyQueryHookResult = ReturnType<typeof useGetSearchSuggestionsLazyQuery>;
export type GetSearchSuggestionsSuspenseQueryHookResult = ReturnType<typeof useGetSearchSuggestionsSuspenseQuery>;
export const GetMeDocument = gql`
    query GetMe {
  me {
    ...UserProfile
  }
}
    ${UserProfileFragmentDoc}`;

/**
 * __useGetMeQuery__
 *
 * To run a query within a React component, call `useGetMeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetMeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetMeQuery, GetMeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetMeQuery, GetMeQueryVariables>(GetMeDocument, options);
      }
export function useGetMeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetMeQuery, GetMeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetMeQuery, GetMeQueryVariables>(GetMeDocument, options);
        }
export function useGetMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetMeQuery, GetMeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetMeQuery, GetMeQueryVariables>(GetMeDocument, options);
        }
export type GetMeQueryHookResult = ReturnType<typeof useGetMeQuery>;
export type GetMeLazyQueryHookResult = ReturnType<typeof useGetMeLazyQuery>;
export type GetMeSuspenseQueryHookResult = ReturnType<typeof useGetMeSuspenseQuery>;
export const GetUserDocument = gql`
    query GetUser($id: String!) {
  user(id: $id) {
    ...UserProfile
  }
}
    ${UserProfileFragmentDoc}`;

/**
 * __useGetUserQuery__
 *
 * To run a query within a React component, call `useGetUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetUserQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetUserQuery, GetUserQueryVariables> & ({ variables: GetUserQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetUserQuery, GetUserQueryVariables>(GetUserDocument, options);
      }
export function useGetUserLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetUserQuery, GetUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetUserQuery, GetUserQueryVariables>(GetUserDocument, options);
        }
export function useGetUserSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetUserQuery, GetUserQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<GetUserQuery, GetUserQueryVariables>(GetUserDocument, options);
        }
export type GetUserQueryHookResult = ReturnType<typeof useGetUserQuery>;
export type GetUserLazyQueryHookResult = ReturnType<typeof useGetUserLazyQuery>;
export type GetUserSuspenseQueryHookResult = ReturnType<typeof useGetUserSuspenseQuery>;
export const SearchUsersDocument = gql`
    query SearchUsers($filter: UserSearchInput!, $limit: Int = 20, $offset: Int = 0) {
  searchUsers(filter: $filter, limit: $limit, offset: $offset) {
    items {
      ...UserBasic
    }
    total
    hasMore
  }
}
    ${UserBasicFragmentDoc}`;

/**
 * __useSearchUsersQuery__
 *
 * To run a query within a React component, call `useSearchUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useSearchUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSearchUsersQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      limit: // value for 'limit'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useSearchUsersQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SearchUsersQuery, SearchUsersQueryVariables> & ({ variables: SearchUsersQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SearchUsersQuery, SearchUsersQueryVariables>(SearchUsersDocument, options);
      }
export function useSearchUsersLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SearchUsersQuery, SearchUsersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SearchUsersQuery, SearchUsersQueryVariables>(SearchUsersDocument, options);
        }
export function useSearchUsersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchUsersQuery, SearchUsersQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          // @ts-ignore
        return ApolloReactHooks.useSuspenseQuery<SearchUsersQuery, SearchUsersQueryVariables>(SearchUsersDocument, options);
        }
export type SearchUsersQueryHookResult = ReturnType<typeof useSearchUsersQuery>;
export type SearchUsersLazyQueryHookResult = ReturnType<typeof useSearchUsersLazyQuery>;
export type SearchUsersSuspenseQueryHookResult = ReturnType<typeof useSearchUsersSuspenseQuery>;