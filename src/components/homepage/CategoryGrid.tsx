import React, { useState } from 'react';
import { Category, CategoryEventHandler } from '../../types';
import './CategoryGrid.css';

interface CategoryGridProps {
  categories?: Category[];
  onCategoryClick?: CategoryEventHandler;
  title?: string;
  description?: string;
  showViewAll?: boolean;
  onViewAllClick?: () => void;
  loading?: boolean;
  className?: string;
}

// Mock category data for demonstration
const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets & tech',
    is_active: true,
    is_deleted: false,
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trending styles',
    is_active: true,
    is_deleted: false,
  },
  {
    id: '3',
    name: 'Books',
    slug: 'books',
    description: 'Knowledge & entertainment',
    is_active: true,
    is_deleted: false,
  },
  {
    id: '4',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Make your space beautiful',
    is_active: true,
    is_deleted: false,
  },
  {
    id: '5',
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description: 'Stay active & healthy',
    is_active: true,
    is_deleted: false,
  },
  {
    id: '6',
    name: 'Beauty & Care',
    slug: 'beauty-care',
    description: 'Look and feel great',
    is_active: true,
    is_deleted: false,
  }
];

const categoryImages: Record<string, string> = {
  'electronics': '/images/categories/electronics.webp',
  'fashion': '/images/categories/fashion.webp',
  'books': '/images/categories/books.webp',
  'home-garden': '/images/categories/home-garden.webp',
  'sports-fitness': '/images/categories/sports.webp',
  'beauty-care': '/images/categories/beauty.webp'
};

const categoryItemCounts: Record<string, number> = {
  'electronics': 15000,
  'fashion': 25000,
  'books': 8000,
  'home-garden': 12000,
  'sports-fitness': 9500,
  'beauty-care': 7200
};

interface CategoryCardProps {
  category: Category;
  onClick?: CategoryEventHandler;
  loading?: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ 
  category, 
  onClick, 
  loading = false 
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleClick = () => {
    if (!loading) {
      onClick?.(category);
    }
  };

  const getCategoryImage = () => {
    if (imageError) {
      return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format';
    }
    return categoryImages[category.slug] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format';
  };

  const getItemCount = () => {
    return categoryItemCounts[category.slug] || 0;
  };

  const formatItemCount = (count: number) => {
    if (count >= 1000) {
      return `${Math.floor(count / 1000)}k+`;
    }
    return `${count}+`;
  };

  if (loading) {
    return (
      <article className="category-card category-card-loading">
        <div className="category-image-skeleton loading-shimmer"></div>
        <div className="category-content">
          <div className="category-title-skeleton loading-shimmer"></div>
          <div className="category-description-skeleton loading-shimmer"></div>
          <div className="category-count-skeleton loading-shimmer"></div>
        </div>
      </article>
    );
  }

  return (
    <article 
      className="category-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`Browse ${category.name} - ${category.description}`}
    >
      <div className="category-image">
        {imageLoading && (
          <div className="category-image-skeleton loading-shimmer" aria-hidden="true"></div>
        )}
        <img 
          src={getCategoryImage()}
          alt={`${category.name} category`}
          loading="lazy"
          onError={handleImageError}
          onLoad={handleImageLoad}
          className={`category-img ${imageLoading ? 'loading' : ''}`}
        />
        <div className="category-overlay">
          <button 
            className="btn-primary category-btn"
            aria-hidden="true"
            tabIndex={-1}
          >
            Explore Now
          </button>
        </div>
      </div>
      
      <div className="category-content">
        <h3 className="category-title">{category.name}</h3>
        <p className="category-subtitle">{category.description}</p>
        <span className="category-count">
          {formatItemCount(getItemCount())} items
        </span>
      </div>
    </article>
  );
};

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories = mockCategories,
  onCategoryClick,
  title = "Shop by Category",
  description = "Explore our wide range of categories and find exactly what you're looking for",
  showViewAll = true,
  onViewAllClick,
  loading = false,
  className = ""
}) => {
  const handleCategoryClick = (category: Category) => {
    onCategoryClick?.(category);
    // Default behavior: navigate to category page
    window.location.href = `/categories/${category.slug}`;
  };

  const handleViewAllClick = () => {
    onViewAllClick?.();
    // Default behavior: navigate to categories page
    window.location.href = '/categories';
  };

  const displayCategories = loading 
    ? Array.from({ length: 6 }, (_, index) => ({
        id: `loading-${index}`,
        name: '',
        slug: '',
        is_active: true,
        is_deleted: false
      } as Category))
    : categories.slice(0, 6);

  return (
    <section className={`featured-categories ${className}`} id="featured-categories">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          <p className="section-description">{description}</p>
          {showViewAll && !loading && (
            <button 
              className="btn-secondary view-all-btn"
              onClick={handleViewAllClick}
              aria-label="View all categories"
            >
              View All Categories
              <svg className="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
              </svg>
            </button>
          )}
        </div>
        
        <div className="categories-grid">
          {displayCategories.map((category, index) => (
            <CategoryCard
              key={category.id || `loading-${index}`}
              category={category}
              onClick={handleCategoryClick}
              loading={loading}
            />
          ))}
        </div>

        {/* Mobile View All Button */}
        {showViewAll && !loading && (
          <div className="mobile-view-all">
            <button 
              className="btn-secondary btn-full-width"
              onClick={handleViewAllClick}
            >
              View All Categories
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryGrid;