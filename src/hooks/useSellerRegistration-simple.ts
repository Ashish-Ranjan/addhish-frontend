import { useState, useCallback } from 'react';

// Simplified mock version for testing the UI without backend
export const useSellerRegistration = () => {
  const [registrationLoading, setRegistrationLoading] = useState(false);
  const [registrationError, setRegistrationError] = useState<string | null>(null);

  const registerSeller = useCallback(async (data: any) => {
    setRegistrationLoading(true);
    setRegistrationError(null);
    
    try {
      // Mock registration process
      console.log('🚀 Mock Seller Registration:', data);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock success response
      const mockResponse = {
        id: 'seller_' + Math.random().toString(36).substr(2, 9),
        email: data.email,
        displayName: data.displayName,
        sellerType: data.sellerType,
        verificationStatus: 'PENDING',
        profileCompletionPercentage: 75
      };
      
      return mockResponse;
    } catch (error) {
      setRegistrationError('Registration failed. Please try again.');
      throw error;
    } finally {
      setRegistrationLoading(false);
    }
  }, []);

  const uploadDocuments = useCallback(async (sellerId: string, files: File[]) => {
    console.log('📄 Mock Document Upload:', sellerId, files);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, uploadedFiles: files.length };
  }, []);

  const updateProfile = useCallback(async (sellerId: string, profileData: any) => {
    console.log('👤 Mock Profile Update:', sellerId, profileData);
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  }, []);

  return {
    registerSeller,
    registrationLoading,
    registrationError,
    uploadDocuments,
    updateProfile,
    // Additional properties expected by SellerRegistrationForm
    uploadLoading: false,
    uploadError: null,
    clearErrors: () => {
      setRegistrationError(null);
    }
  };
};