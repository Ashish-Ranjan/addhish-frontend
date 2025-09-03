import { gql } from '@apollo/client';

// Seller Registration Mutation
export const REGISTER_SELLER = gql`
  mutation RegisterSeller($input: SellerRegistrationInput!) {
    registerSeller(input: $input) {
      id
      email
      displayName
      sellerType
      verificationStatus
      createdAt
      profile {
        businessName
        firstName
        lastName
        phone
        socialMediaHandles {
          instagram
          tiktok
          youtube
          facebook
        }
        businessAddress {
          street
          city
          state
          postalCode
          country
        }
        sellingCategories
        personalInterests
      }
      documents {
        id
        type
        status
        uploadedAt
      }
      bankAccount {
        id
        accountHolderName
        bankName
        status
      }
    }
  }
`;

// Upload Seller Documents Mutation
export const UPLOAD_SELLER_DOCUMENTS = gql`
  mutation UploadSellerDocuments($sellerId: ID!, $files: [Upload!]!) {
    uploadSellerDocuments(sellerId: $sellerId, files: $files) {
      success
      uploadedFiles {
        id
        filename
        type
        status
        uploadedAt
      }
      pendingDocuments
      errors
    }
  }
`;

// Update Seller Profile Mutation
export const UPDATE_SELLER_PROFILE = gql`
  mutation UpdateSellerProfile($sellerId: ID!, $updates: SellerProfileUpdateInput!) {
    updateSellerProfile(sellerId: $sellerId, updates: $updates) {
      id
      displayName
      profile {
        businessName
        firstName
        lastName
        phone
        socialMediaHandles {
          instagram
          tiktok
          youtube
          facebook
        }
        businessAddress {
          street
          city
          state
          postalCode
          country
        }
        sellingCategories
        personalInterests
        businessType
        taxId
        businessLicense
      }
      verificationStatus
      updatedAt
    }
  }
`;

// Verify Seller Email Mutation
export const VERIFY_SELLER_EMAIL = gql`
  mutation VerifySellerEmail($token: String!) {
    verifySellerEmail(token: $token) {
      success
      seller {
        id
        email
        verificationStatus
      }
      message
    }
  }
`;

// Resend Verification Email Mutation
export const RESEND_VERIFICATION_EMAIL = gql`
  mutation ResendVerificationEmail($email: String!) {
    resendVerificationEmail(email: $email) {
      success
      message
    }
  }
`;

// Input Types (for TypeScript)
export interface SellerRegistrationInput {
  // Basic Information
  email: string;
  phone: string;
  displayName: string;
  
  // Seller Type
  sellerType: 'BUSINESS' | 'INDIVIDUAL';
  
  // Business Details (for Gary)
  businessName?: string;
  businessType?: string;
  taxId?: string;
  businessLicense?: string;
  businessAddress?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  
  // Individual Details (for Sarah)
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  socialMediaHandles?: {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    facebook?: string;
  };
  sellingCategories?: string[];
  personalInterests?: string[];
  
  // Banking Information
  bankAccount?: {
    accountNumber: string;
    routingNumber: string;
    accountHolderName: string;
    bankName: string;
  };
  
  // Agreement
  agreesToTerms: boolean;
  agreesToPrivacy: boolean;
}

export interface SellerProfileUpdateInput {
  displayName?: string;
  businessName?: string;
  businessType?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  socialMediaHandles?: {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    facebook?: string;
  };
  businessAddress?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  sellingCategories?: string[];
  personalInterests?: string[];
}

// Response Types
export interface SellerRegistrationResponse {
  registerSeller: {
    id: string;
    email: string;
    displayName: string;
    sellerType: 'BUSINESS' | 'INDIVIDUAL';
    verificationStatus: string;
    createdAt: string;
    profile: {
      businessName?: string;
      firstName?: string;
      lastName?: string;
      phone: string;
      socialMediaHandles?: {
        instagram?: string;
        tiktok?: string;
        youtube?: string;
        facebook?: string;
      };
      businessAddress?: {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
      };
      sellingCategories?: string[];
      personalInterests?: string[];
    };
    documents: Array<{
      id: string;
      type: string;
      status: string;
      uploadedAt: string;
    }>;
    bankAccount: {
      id: string;
      accountHolderName: string;
      bankName: string;
      status: string;
    };
  };
}

export interface DocumentUploadResponse {
  uploadSellerDocuments: {
    success: boolean;
    uploadedFiles: Array<{
      id: string;
      filename: string;
      type: string;
      status: string;
      uploadedAt: string;
    }>;
    pendingDocuments: string[];
    errors: string[];
  };
}

export interface SellerProfileUpdateResponse {
  updateSellerProfile: {
    id: string;
    displayName: string;
    profile: {
      businessName?: string;
      firstName?: string;
      lastName?: string;
      phone: string;
      socialMediaHandles?: {
        instagram?: string;
        tiktok?: string;
        youtube?: string;
        facebook?: string;
      };
      businessAddress?: {
        street: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
      };
      sellingCategories?: string[];
      personalInterests?: string[];
      businessType?: string;
      taxId?: string;
      businessLicense?: string;
    };
    verificationStatus: string;
    updatedAt: string;
  };
}

export interface EmailVerificationResponse {
  verifySellerEmail: {
    success: boolean;
    seller: {
      id: string;
      email: string;
      verificationStatus: string;
    };
    message: string;
  };
}

export interface ResendVerificationResponse {
  resendVerificationEmail: {
    success: boolean;
    message: string;
  };
}