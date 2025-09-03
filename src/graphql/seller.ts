import { gql } from '@apollo/client';

// Query to get seller dashboard data
export const GET_SELLER_DASHBOARD = gql`
  query GetSellerDashboard($sellerId: ID!) {
    seller(id: $sellerId) {
      id
      displayName
      email
      sellerType
      verificationStatus
      profileCompletionPercentage
      totalProducts
      totalSales
      totalOrders
      rating
      createdAt
      updatedAt
      profilePhoto
      businessName
      status
    }
  }
`;

// Query to get current user as seller
export const GET_CURRENT_SELLER = gql`
  query GetCurrentSeller {
    me {
      id
      email
      profile {
        displayName
        firstName
        lastName
        profilePhoto
      }
      sellerProfile {
        id
        displayName
        sellerType
        verificationStatus
        profileCompletionPercentage
        totalProducts
        totalSales
        totalOrders
        rating
        createdAt
        businessName
        status
      }
    }
  }
`;

// Mutation to update seller profile
export const UPDATE_SELLER_PROFILE = gql`
  mutation UpdateSellerProfile($input: UpdateSellerProfileInput!) {
    updateSellerProfile(input: $input) {
      id
      displayName
      email
      sellerType
      verificationStatus
      profileCompletionPercentage
      businessName
      status
    }
  }
`;

// TypeScript interfaces for GraphQL data
export interface SellerDashboardData {
  id: string;
  displayName: string;
  email: string;
  sellerType: 'business' | 'individual';
  verificationStatus: 'pending' | 'verified' | 'rejected';
  profileCompletionPercentage: number;
  totalProducts: number;
  totalSales: number;
  totalOrders: number;
  rating: number | null;
  createdAt: string;
  updatedAt?: string;
  profilePhoto?: string;
  businessName?: string;
  status?: string;
}

export interface CurrentUserData {
  id: string;
  email: string;
  profile: {
    displayName: string;
    firstName?: string;
    lastName?: string;
    profilePhoto?: string;
  };
  sellerProfile?: SellerDashboardData;
}

export interface UpdateSellerProfileInput {
  displayName?: string;
  businessName?: string;
  profilePhoto?: string;
}