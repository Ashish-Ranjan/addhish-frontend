import React from 'react';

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

interface ProductsSectionProps {
  sellerData: SellerDashboardData;
}

// Empty State for No Products
const EmptyProductsState: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const categoryPresets = sellerData.sellerType === 'business' 
    ? [
        { name: 'Electronics', icon: '💻', description: 'Computers, phones, accessories' },
        { name: 'Tools & Hardware', icon: '🔧', description: 'Professional tools, equipment' },
        { name: 'Office Supplies', icon: '📎', description: 'Stationery, furniture, equipment' },
        { name: 'Industrial', icon: '🏭', description: 'Manufacturing, wholesale items' }
      ]
    : [
        { name: 'Fashion', icon: '👕', description: 'Clothing, accessories, jewelry' },
        { name: 'Handmade', icon: '🎨', description: 'Crafts, art, custom items' },
        { name: 'Vintage', icon: '📻', description: 'Collectibles, antiques, retro items' },
        { name: 'Beauty', icon: '💄', description: 'Cosmetics, skincare, wellness' }
      ];

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-8">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <div className="mx-auto w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-neutral-900 mb-3">
          {sellerData.sellerType === 'business' ? 'Build Your Product Catalog' : 'Share What You Love'}
        </h3>
        <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
          {sellerData.sellerType === 'business' 
            ? 'List your inventory and reach thousands of potential customers. Our platform makes it easy to manage your entire product catalog.'
            : 'Turn your passion into profit! Whether it\'s handmade crafts or vintage finds, there\'s a customer waiting for what you offer.'
          }
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl">
            🚀 Add Your First Product
          </button>
          <button className="px-8 py-3 bg-neutral-100 text-neutral-700 font-medium rounded-lg hover:bg-neutral-200 transition-colors">
            📋 Import Products (CSV)
          </button>
        </div>
      </div>

      {/* Category Suggestions */}
      <div className="border-t border-neutral-200 pt-8">
        <h4 className="text-lg font-semibold text-neutral-900 mb-4">
          Popular Categories for {sellerData.sellerType === 'business' ? 'Business' : 'Individual'} Sellers
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categoryPresets.map((category) => (
            <div key={category.name} className="p-4 border border-neutral-200 rounded-lg hover:border-primary-300 hover:bg-primary-25 transition-all cursor-pointer">
              <div className="text-2xl mb-2">{category.icon}</div>
              <h5 className="font-semibold text-neutral-900 mb-1">{category.name}</h5>
              <p className="text-xs text-neutral-600">{category.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories */}
      <div className="mt-8 bg-gradient-to-r from-secondary-50 to-primary-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-neutral-900 mb-4">💡 Success Tip</h4>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <span className="text-secondary-600 font-bold">1.</span>
            <p className="text-sm text-neutral-700">
              <strong>High-quality photos</strong> increase sales by 40%. Use natural lighting and multiple angles.
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-secondary-600 font-bold">2.</span>
            <p className="text-sm text-neutral-700">
              <strong>Detailed descriptions</strong> with specifications help customers make confident purchases.
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-secondary-600 font-bold">3.</span>
            <p className="text-sm text-neutral-700">
              <strong>Competitive pricing</strong> research similar products to find the sweet spot.
            </p>
          </div>
        </div>
      </div>

      {/* Getting Started Checklist */}
      <div className="mt-8 border-t border-neutral-200 pt-6">
        <h4 className="text-lg font-semibold text-neutral-900 mb-4">📝 Before You List</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-semibold text-neutral-800 mb-2">Product Information</h5>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Product title and description</li>
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Pricing and inventory count</li>
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Category and tags</li>
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Shipping information</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-neutral-800 mb-2">Media & Details</h5>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> High-resolution images (3-5 photos)</li>
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Product specifications</li>
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Size/weight/dimensions</li>
              <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> Return policy details</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// Product Quick Stats
const ProductQuickStats: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const stats = [
    { 
      label: 'Active Products', 
      value: sellerData.totalProducts, 
      icon: '📦',
      color: 'primary' 
    },
    { 
      label: 'Draft Products', 
      value: 2, // Mock data - would come from API
      icon: '📝',
      color: 'neutral' 
    },
    { 
      label: 'Out of Stock', 
      value: 0, // Mock data
      icon: '⚠️',
      color: 'accent' 
    },
    { 
      label: 'Total Views', 
      value: 0, // Mock data
      icon: '👁️',
      color: 'secondary' 
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div key={stat.label} className={`bg-${stat.color}-50 border border-${stat.color}-200 rounded-lg p-4`}>
          <div className="flex items-center justify-between">
            <span className="text-lg">{stat.icon}</span>
            <span className={`text-2xl font-bold text-${stat.color}-700`}>{stat.value}</span>
          </div>
          <p className={`text-sm text-${stat.color}-600 mt-2`}>{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

// Products List (when products exist)
const ProductsList: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  // Mock products data - would come from GraphQL
  const products = [
    {
      id: '1',
      title: 'Professional Wireless Headphones',
      price: 149.99,
      status: 'active',
      stock: 15,
      views: 234,
      orders: 12,
      image: '/api/placeholder/150/150'
    },
    // More products would be loaded here
  ];

  return (
    <div className="bg-white border border-neutral-200 rounded-lg">
      <div className="p-6 border-b border-neutral-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-neutral-900">Your Products</h3>
          <div className="flex space-x-3">
            <button className="px-4 py-2 text-sm font-medium text-neutral-700 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors">
              Filter
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
              Add Product
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-neutral-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Views
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                      <img className="h-12 w-12 rounded-lg object-cover" src={product.image} alt={product.title} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900 max-w-48 truncate">
                        {product.title}
                      </div>
                      <div className="text-sm text-neutral-500">
                        ID: {product.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  ${product.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {product.stock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {product.views}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    product.status === 'active' 
                      ? 'bg-secondary-100 text-secondary-800'
                      : 'bg-neutral-100 text-neutral-800'
                  }`}>
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-primary-600 hover:text-primary-900">Edit</button>
                    <button className="text-neutral-600 hover:text-neutral-900">View</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Week 2 Preparation Banner
const Week2PreparationBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-accent-500 to-primary-600 text-white rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-2">🎯 Coming in Week 2: Full Product Management</h3>
          <p className="text-accent-100 text-sm">
            Product creation, editing, inventory management, and bulk operations will be available next week!
          </p>
        </div>
        <div className="flex-shrink-0">
          <button className="px-4 py-2 bg-white bg-opacity-20 text-white font-medium rounded-lg hover:bg-opacity-30 transition-colors">
            Get Notified
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Products Section Component
export const ProductsSection: React.FC<ProductsSectionProps> = ({ sellerData }) => {
  const hasProducts = sellerData.totalProducts > 0;

  return (
    <div className="space-y-6">
      {/* Week 2 Coming Soon Banner */}
      <Week2PreparationBanner />

      {hasProducts ? (
        <>
          {/* Product Stats */}
          <ProductQuickStats sellerData={sellerData} />
          
          {/* Products List */}
          <ProductsList sellerData={sellerData} />
        </>
      ) : (
        <>
          {/* Empty State */}
          <EmptyProductsState sellerData={sellerData} />
        </>
      )}

      {/* Additional Resources */}
      <div className="bg-neutral-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-neutral-900 mb-4">📚 Resources to Get Started</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="#" className="block p-4 bg-white rounded-lg border border-neutral-200 hover:border-primary-300 transition-colors">
            <h5 className="font-semibold text-neutral-900 mb-2">📖 Seller Guide</h5>
            <p className="text-sm text-neutral-600">Complete guide to selling successfully</p>
          </a>
          <a href="#" className="block p-4 bg-white rounded-lg border border-neutral-200 hover:border-primary-300 transition-colors">
            <h5 className="font-semibold text-neutral-900 mb-2">📷 Photo Tips</h5>
            <p className="text-sm text-neutral-600">How to take professional product photos</p>
          </a>
          <a href="#" className="block p-4 bg-white rounded-lg border border-neutral-200 hover:border-primary-300 transition-colors">
            <h5 className="font-semibold text-neutral-900 mb-2">💰 Pricing Strategy</h5>
            <p className="text-sm text-neutral-600">Research and price your products competitively</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductsSection;