import { useState, useCallback } from 'react';
import { useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';

// GraphQL mutations aligned with backend SellerResolver
const REGISTER_SELLER_MUTATION = gql`
  mutation RegisterSeller($input: SellerRegistrationInput!) {
    registerSeller(input: $input) {
      success
      message
      seller {
        id
        email
        displayName
        sellerType
        status
        verification {
          status
          submittedAt
          reviewedAt
        }
        businessName
        personalName
        phone
        taxId
        businessLicense
        businessAddress {
          street
          city
          state
          country
          postalCode
        }
        businessDescription
        socialMediaHandles {
          instagram
          facebook
          twitter
          tiktok
          youtube
        }
        paymentDetails {
          accountHolderName
          bankName
          accountNumber
          routingNumber
        }
        commissionRate
        subscriptionTier
        enabledFeatures
        termsAccepted
        createdAt
      }
      validationErrors {
        field
        message
        code
      }
      conflicts {
        field
        value
        message
        existingSellerId
      }
    }
  }
`;

const UPLOAD_SELLER_DOCUMENT_MUTATION = gql`
  mutation UploadSellerDocument($documentType: String!, $filename: String!, $base64Data: String!) {
    uploadSellerDocument(documentType: $documentType, filename: $filename, base64Data: $base64Data) {
      success
      message
      documentId
      filename
      url
    }
  }
`;

const GET_SELLER_ONBOARDING_PROGRESS = gql`
  query GetSellerOnboardingProgress {
    getSellerOnboardingProgress {
      sellerId
      totalSteps
      completedSteps
      completionPercentage
      nextSteps {
        stepId
        title
        description
        isComplete
        isRequired
        estimatedTime
        actionUrl
      }
      isComplete
      estimatedTimeToComplete
    }
  }
`;

const GET_SELLER_VERIFICATION_STATUS = gql`
  query GetSellerVerificationStatus {
    getSellerVerificationStatus {
      sellerId
      status
      submittedAt
      reviewedAt
      reviewedBy
      rejectionReasons
      nextSteps
      canResubmit
      documentsUploaded
      documentsRequired
    }
  }
`;

const SUBMIT_SELLER_FOR_VERIFICATION = gql`
  mutation SubmitSellerForVerification {
    submitSellerForVerification {
      success
      message
      status
      nextSteps
      estimatedProcessingTime
    }
  }
`;

// TypeScript interfaces matching the exact backend GraphQL schema
export interface SellerRegistrationInput {
  // Required fields
  sellerType: 'BUSINESS' | 'INDIVIDUAL';
  displayName: string;
  email: string;
  phone: string;
  paymentDetails: {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    routingNumber: string;
    swiftCode?: string;
    iban?: string;
  };
  termsAccepted: boolean;
  
  // Optional Business Details (for "Growth-Focused Gary")
  businessName?: string;
  taxId?: string;
  businessLicense?: string;
  businessAddress?: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  businessDescription?: string;
  
  // Optional Individual Details (for "Side-Hustle Sarah")
  personalName?: string;
  socialMediaHandles?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    tiktok?: string;
    youtube?: string;
  };
  
  // Optional Store Configuration
  storeName?: string;
  storeDescription?: string;
}

export interface SellerRegistrationResponse {
  success: boolean;
  message: string;
  seller?: {
    id: string;
    email: string;
    displayName: string;
    sellerType: 'BUSINESS' | 'INDIVIDUAL';
    status: string;
    verification: {
      status: string;
      submittedAt?: string;
      reviewedAt?: string;
    };
    businessName?: string;
    personalName?: string;
    phone: string;
    taxId?: string;
    businessLicense?: string;
    businessAddress?: {
      street: string;
      city: string;
      state: string;
      country: string;
      postalCode: string;
    };
    businessDescription?: string;
    socialMediaHandles?: {
      instagram?: string;
      facebook?: string;
      twitter?: string;
      tiktok?: string;
      youtube?: string;
    };
    paymentDetails: {
      accountHolderName: string;
      bankName: string;
      accountNumber: string;
      routingNumber: string;
    };
    commissionRate: number;
    subscriptionTier: string;
    enabledFeatures: string[];
    termsAccepted: boolean;
    createdAt: string;
  };
  validationErrors?: Array<{
    field: string;
    message: string;
    code: string;
  }>;
  conflicts?: Array<{
    field: string;
    value: string;
    message: string;
    existingSellerId?: string;
  }>;
}

export interface DocumentUploadResponse {
  success: boolean;
  message: string;
  documentId: string;
  filename: string;
  url: string;
}

export interface OnboardingProgress {
  sellerId: string;
  totalSteps: number;
  completedSteps: number;
  completionPercentage: number;
  nextSteps: Array<{
    stepId: string;
    title: string;
    description: string;
    isComplete: boolean;
    isRequired: boolean;
    estimatedTime: number;
    actionUrl?: string;
  }>;
  isComplete: boolean;
  estimatedTimeToComplete: number;
}

export interface VerificationStatus {
  sellerId: string;
  status: string;
  submittedAt?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReasons?: string[];
  nextSteps: string[];
  canResubmit: boolean;
  documentsUploaded: number;
  documentsRequired: number;
}

interface UseSellerRegistrationAPIReturn {
  // Registration
  registerSeller: (input: SellerRegistrationInput) => Promise<SellerRegistrationResponse>;
  registrationLoading: boolean;
  registrationError: string | null;
  
  // Document Upload
  uploadDocument: (documentType: string, file: File) => Promise<DocumentUploadResponse>;
  uploadLoading: boolean;
  uploadError: string | null;
  
  // Verification
  submitForVerification: () => Promise<any>;
  verificationLoading: boolean;
  verificationError: string | null;
  
  // General State
  clearErrors: () => void;
}

export const useSellerRegistrationAPI = (): UseSellerRegistrationAPIReturn => {
  // Apollo Client mutations
  const [registerSellerMutation, { loading: registrationLoading }] = useMutation(REGISTER_SELLER_MUTATION);
  const [uploadDocumentMutation, { loading: uploadLoading }] = useMutation(UPLOAD_SELLER_DOCUMENT_MUTATION);
  const [submitForVerificationMutation, { loading: verificationLoading }] = useMutation(SUBMIT_SELLER_FOR_VERIFICATION);
  
  // Custom error states
  const [registrationError, setRegistrationError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [verificationError, setVerificationError] = useState<string | null>(null);

  // Helper function to extract meaningful error messages
  const getErrorMessage = (error: any): string => {
    if (!error) return '';
    
    if (error.graphQLErrors?.length > 0) {
      const graphQLError = error.graphQLErrors[0];
      return graphQLError.message || 'GraphQL error occurred';
    }
    
    if (error.networkError) {
      return 'Network error. Please check your connection and try again.';
    }
    
    return error.message || 'An unexpected error occurred';
  };

  // Register Seller - Connects to real GraphQL backend
  const registerSeller = useCallback(async (input: SellerRegistrationInput): Promise<SellerRegistrationResponse> => {
    try {
      setRegistrationError(null);
      
      console.log('🚀 Calling GraphQL registerSeller mutation:', input);
      
      const { data } = await registerSellerMutation({
        variables: { input },
        errorPolicy: 'all' // Continue even if there are GraphQL errors
      });

      console.log('✅ GraphQL registerSeller response:', data);
      
      if (data?.registerSeller) {
        const response = data.registerSeller;
        
        if (response.success) {
          return response;
        } else {
          // Handle business logic errors (validation, conflicts)
          if (response.validationErrors?.length > 0) {
            const errorMessages = response.validationErrors.map((err: any) => `${err.field}: ${err.message}`).join('; ');
            setRegistrationError(`Validation errors: ${errorMessages}`);
          } else if (response.conflicts?.length > 0) {
            const conflictMessages = response.conflicts.map((conflict: any) => `${conflict.field}: ${conflict.message}`).join('; ');
            setRegistrationError(`Data conflicts: ${conflictMessages}`);
          } else {
            setRegistrationError(response.message || 'Registration failed');
          }
          
          return response;
        }
      } else {
        setRegistrationError('No response from server');
        return { success: false, message: 'No response from server' };
      }
    } catch (error: any) {
      const errorMessage = getErrorMessage(error);
      setRegistrationError(errorMessage);
      console.error('❌ GraphQL registerSeller error:', error);
      
      // Return error response that matches expected interface
      return {
        success: false,
        message: errorMessage,
        validationErrors: [],
        conflicts: []
      };
    }
  }, [registerSellerMutation]);

  // Upload Document - Converts File to base64 and calls GraphQL
  const uploadDocument = useCallback(async (documentType: string, file: File): Promise<DocumentUploadResponse> => {
    try {
      setUploadError(null);
      
      // Convert File to base64
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          // Remove the data:mime/type;base64, prefix
          const base64 = result.split(',')[1];
          resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      console.log('📄 Calling GraphQL uploadSellerDocument mutation:', {
        documentType,
        filename: file.name,
        base64Length: base64Data.length
      });
      
      const { data } = await uploadDocumentMutation({
        variables: {
          documentType,
          filename: file.name,
          base64Data
        }
      });

      console.log('✅ GraphQL uploadSellerDocument response:', data);
      
      if (data?.uploadSellerDocument?.success) {
        return data.uploadSellerDocument;
      } else {
        const errorMessage = data?.uploadSellerDocument?.message || 'Document upload failed';
        setUploadError(errorMessage);
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      const errorMessage = getErrorMessage(error);
      setUploadError(errorMessage);
      console.error('❌ GraphQL uploadSellerDocument error:', error);
      throw error;
    }
  }, [uploadDocumentMutation]);

  // Submit for Verification
  const submitForVerification = useCallback(async () => {
    try {
      setVerificationError(null);
      
      console.log('🔍 Calling GraphQL submitSellerForVerification mutation');
      
      const { data } = await submitForVerificationMutation();

      console.log('✅ GraphQL submitSellerForVerification response:', data);
      
      if (data?.submitSellerForVerification?.success) {
        return data.submitSellerForVerification;
      } else {
        const errorMessage = data?.submitSellerForVerification?.message || 'Verification submission failed';
        setVerificationError(errorMessage);
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      const errorMessage = getErrorMessage(error);
      setVerificationError(errorMessage);
      console.error('❌ GraphQL submitSellerForVerification error:', error);
      throw error;
    }
  }, [submitForVerificationMutation]);

  // Clear all errors
  const clearErrors = useCallback(() => {
    setRegistrationError(null);
    setUploadError(null);
    setVerificationError(null);
  }, []);

  return {
    // Registration
    registerSeller,
    registrationLoading,
    registrationError,
    
    // Document Upload
    uploadDocument,
    uploadLoading,
    uploadError,
    
    // Verification
    submitForVerification,
    verificationLoading,
    verificationError,
    
    // General
    clearErrors
  };
};