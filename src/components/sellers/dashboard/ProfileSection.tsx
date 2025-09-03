import React, { useState } from 'react';

interface SellerDashboardData {
  id: string;
  displayName: string;
  sellerType: 'business' | 'individual';
  verificationStatus: 'pending' | 'verified' | 'rejected';
  profileCompletionPercentage: number;
  totalProducts: number;
  totalSales: number;
  totalOrders: number;
  rating: number | null;
  createdAt: string;
  profilePhoto?: string;
  businessName?: string;
  email: string;
}

interface ProfileSectionProps {
  sellerData: SellerDashboardData;
}

// Profile Photo Upload Component
const ProfilePhotoUpload: React.FC<{ 
  currentPhoto?: string; 
  displayName: string;
  onPhotoChange: (file: File) => void 
}> = ({ 
  currentPhoto, 
  displayName,
  onPhotoChange 
}) => {
  const [dragOver, setDragOver] = useState(false);
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files[0] && files[0].type.startsWith('image/')) {
      onPhotoChange(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      onPhotoChange(files[0]);
    }
  };

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Profile Photo</h3>
      <div className="flex items-center space-x-6">
        {/* Current Photo */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-primary-100 flex items-center justify-center">
            {currentPhoto ? (
              <img src={currentPhoto} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl font-semibold text-primary-600">
                {displayName?.charAt(0).toUpperCase() || 'S'}
              </span>
            )}
          </div>
          {currentPhoto && (
            <button className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        
        {/* Upload Area */}
        <div 
          className={`flex-1 max-w-md border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            dragOver 
              ? 'border-primary-500 bg-primary-50' 
              : 'border-neutral-300 hover:border-primary-400 hover:bg-primary-25'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
        >
          <svg className="mx-auto h-12 w-12 text-neutral-400 mb-3" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="text-sm text-neutral-600 mb-2">
            <label className="font-medium text-primary-600 hover:text-primary-500 cursor-pointer">
              Click to upload
              <input type="file" className="hidden" accept="image/*" onChange={handleFileInput} />
            </label>
            {' '}or drag and drop
          </p>
          <p className="text-xs text-neutral-500">PNG, JPG, GIF up to 5MB</p>
        </div>
      </div>
    </div>
  );
};

// Business Information Form
const BusinessInformationForm: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const [formData, setFormData] = useState({
    businessName: sellerData.businessName || '',
    displayName: sellerData.displayName,
    email: sellerData.email,
    phone: '',
    website: '',
    description: '',
    businessAddress: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States'
    },
    socialMedia: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: ''
    }
  });

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">
        {sellerData.sellerType === 'business' ? 'Business Information' : 'Personal Information'}
      </h3>
      
      <form className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sellerData.sellerType === 'business' && (
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Business Name
              </label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Your Business Name"
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Display Name
            </label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="How you want to appear to customers"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="your@email.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>

        {/* Website for Business */}
        {sellerData.sellerType === 'business' && (
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Website (Optional)
            </label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="https://www.yourwebsite.com"
            />
          </div>
        )}

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {sellerData.sellerType === 'business' ? 'Business Description' : 'About You'}
          </label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder={
              sellerData.sellerType === 'business' 
                ? 'Tell customers about your business, products, and what makes you unique...'
                : 'Share your story, what you sell, and what makes your products special...'
            }
          />
        </div>

        {/* Address Section */}
        <div>
          <h4 className="text-base font-medium text-neutral-900 mb-4">Address Information</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Street Address
              </label>
              <input
                type="text"
                value={formData.businessAddress.street}
                onChange={(e) => setFormData({
                  ...formData,
                  businessAddress: { ...formData.businessAddress, street: e.target.value }
                })}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="123 Main Street"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">City</label>
                <input
                  type="text"
                  value={formData.businessAddress.city}
                  onChange={(e) => setFormData({
                    ...formData,
                    businessAddress: { ...formData.businessAddress, city: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="San Francisco"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">State</label>
                <select
                  value={formData.businessAddress.state}
                  onChange={(e) => setFormData({
                    ...formData,
                    businessAddress: { ...formData.businessAddress, state: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Select State</option>
                  <option value="CA">California</option>
                  <option value="NY">New York</option>
                  <option value="TX">Texas</option>
                  {/* Add more states as needed */}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">ZIP Code</label>
                <input
                  type="text"
                  value={formData.businessAddress.postalCode}
                  onChange={(e) => setFormData({
                    ...formData,
                    businessAddress: { ...formData.businessAddress, postalCode: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="94105"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div>
          <h4 className="text-base font-medium text-neutral-900 mb-4">Social Media (Optional)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Facebook</label>
              <input
                type="url"
                value={formData.socialMedia.facebook}
                onChange={(e) => setFormData({
                  ...formData,
                  socialMedia: { ...formData.socialMedia, facebook: e.target.value }
                })}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://facebook.com/yourpage"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Instagram</label>
              <input
                type="url"
                value={formData.socialMedia.instagram}
                onChange={(e) => setFormData({
                  ...formData,
                  socialMedia: { ...formData.socialMedia, instagram: e.target.value }
                })}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://instagram.com/yourusername"
              />
            </div>
            
            {sellerData.sellerType === 'business' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">LinkedIn</label>
                  <input
                    type="url"
                    value={formData.socialMedia.linkedin}
                    onChange={(e) => setFormData({
                      ...formData,
                      socialMedia: { ...formData.socialMedia, linkedin: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="https://linkedin.com/company/yourcompany"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Twitter</label>
                  <input
                    type="url"
                    value={formData.socialMedia.twitter}
                    onChange={(e) => setFormData({
                      ...formData,
                      socialMedia: { ...formData.socialMedia, twitter: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="https://twitter.com/yourhandle"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-neutral-200">
          <button
            type="button"
            className="px-6 py-2 text-sm font-medium text-neutral-700 bg-neutral-100 border border-neutral-300 rounded-md hover:bg-neutral-200 transition-colors"
          >
            Cancel Changes
          </button>
          <button
            type="submit"
            className="px-6 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

// Account Settings
const AccountSettings: React.FC = () => {
  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Account Settings</h3>
      
      <div className="space-y-6">
        {/* Password Change */}
        <div>
          <h4 className="text-base font-medium text-neutral-900 mb-3">Change Password</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Current Password
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Enter your current password"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter new password"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Confirm new password"
                />
              </div>
            </div>
            
            <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors">
              Update Password
            </button>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="border-t border-neutral-200 pt-6">
          <h4 className="text-base font-medium text-neutral-900 mb-3">Notification Preferences</h4>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 h-4 w-4 text-primary-600 rounded border-neutral-300 focus:ring-primary-500" defaultChecked />
              <span className="text-sm text-neutral-700">Email notifications for new orders</span>
            </label>
            
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 h-4 w-4 text-primary-600 rounded border-neutral-300 focus:ring-primary-500" defaultChecked />
              <span className="text-sm text-neutral-700">SMS notifications for urgent updates</span>
            </label>
            
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 h-4 w-4 text-primary-600 rounded border-neutral-300 focus:ring-primary-500" />
              <span className="text-sm text-neutral-700">Marketing emails and promotions</span>
            </label>
            
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 h-4 w-4 text-primary-600 rounded border-neutral-300 focus:ring-primary-500" defaultChecked />
              <span className="text-sm text-neutral-700">Weekly performance reports</span>
            </label>
          </div>
        </div>

        {/* Account Actions */}
        <div className="border-t border-neutral-200 pt-6">
          <h4 className="text-base font-medium text-neutral-900 mb-3">Account Actions</h4>
          <div className="space-y-3">
            <button className="px-4 py-2 text-sm font-medium text-neutral-700 bg-neutral-100 border border-neutral-300 rounded-md hover:bg-neutral-200 transition-colors">
              Download Account Data
            </button>
            
            <button className="px-4 py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 transition-colors">
              Deactivate Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Profile Section Component
export const ProfileSection: React.FC<ProfileSectionProps> = ({ sellerData }) => {
  const handlePhotoChange = (file: File) => {
    // Handle photo upload logic here
    console.log('New photo selected:', file.name);
    // In a real app, you would upload the file to your server/cloud storage
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-neutral-900 mb-2">Profile Settings</h2>
        <p className="text-neutral-600">
          Manage your {sellerData.sellerType === 'business' ? 'business' : 'personal'} information and account settings.
        </p>
      </div>

      {/* Profile Photo Upload */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <ProfilePhotoUpload 
          currentPhoto={sellerData.profilePhoto}
          displayName={sellerData.displayName}
          onPhotoChange={handlePhotoChange}
        />
      </div>

      {/* Business/Personal Information Form */}
      <BusinessInformationForm sellerData={sellerData} />

      {/* Account Settings */}
      <AccountSettings />

      {/* Verification Status */}
      {sellerData.verificationStatus !== 'verified' && (
        <div className="bg-accent-50 border border-accent-200 rounded-lg p-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-accent-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-accent-800">Account Verification Required</h3>
              <div className="mt-2 text-sm text-accent-700">
                <p>
                  Complete your profile information and upload required documents to verify your account.
                  Verified accounts receive more customer trust and higher search visibility.
                </p>
              </div>
              <div className="mt-4">
                <button className="px-4 py-2 text-sm font-medium text-accent-800 bg-accent-100 border border-accent-300 rounded-md hover:bg-accent-200 transition-colors">
                  Complete Verification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileSection;