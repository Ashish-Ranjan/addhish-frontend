import React from 'react';
import { TrustFeature, Testimonial } from '../../types';
import './TrustSection.css';

interface TrustSectionProps {
  trustFeatures?: TrustFeature[];
  testimonials?: Testimonial[];
  showTestimonials?: boolean;
  className?: string;
}

// Trust features with SVG icons
const defaultTrustFeatures: TrustFeature[] = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 6L9 17l-5-5" />
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z" />
      </svg>
    ),
    title: 'Free Shipping',
    description: 'On orders above ₹499'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Secure Payments',
    description: '100% protected transactions'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 17l3-2.94c-.39-.04-.68-.06-1-.06-2.67 0-8 1.34-8 4v2h9l-3-3z" />
        <circle cx="9" cy="9" r="4" />
        <path d="M15.5 7.5L14 9l-2-2" />
        <path d="M23 15l-4 4-2-2" />
      </svg>
    ),
    title: 'Easy Returns',
    description: '30-day return policy'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
      </svg>
    ),
    title: '24/7 Support',
    description: 'Dedicated customer service'
  }
];

// Mock testimonials data
const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    content: "Amazing selection and super fast delivery. This has become my go-to shopping platform!",
    author: {
      name: 'Priya Sharma',
      avatar: '/images/customers/customer-1.webp',
      rating: 5
    }
  },
  {
    id: '2',
    content: "Great prices and excellent customer service. Highly recommend to everyone!",
    author: {
      name: 'Rahul Gupta',
      avatar: '/images/customers/customer-2.webp',
      rating: 5
    }
  },
  {
    id: '3',
    content: "The quality of products is outstanding and delivery is always on time. Love shopping here!",
    author: {
      name: 'Anjali Patel',
      avatar: '/images/customers/customer-3.webp',
      rating: 5
    }
  }
];

interface TrustFeatureCardProps {
  feature: TrustFeature;
  index: number;
}

const TrustFeatureCard: React.FC<TrustFeatureCardProps> = ({ feature, index }) => {
  return (
    <div
      className="trust-item"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="trust-icon" aria-hidden="true">
        {feature.icon}
      </div>
      <div className="trust-content">
        <h3 className="trust-title">{feature.title}</h3>
        <p className="trust-description">{feature.description}</p>
      </div>
    </div>
  );
};

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, index }) => {
  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'star filled' : 'star'}>
        ★
      </span>
    ));
  };

  return (
    <blockquote
      className="testimonial"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="testimonial-content">
        <p className="testimonial-text">"{testimonial.content}"</p>
      </div>
      <div className="testimonial-author">
        <img
          src={testimonial.author.avatar}
          alt={testimonial.author.name}
          className="author-avatar"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1494790108755-2616b6833533?w=150&h=150&fit=crop&auto=format';
          }}
        />
        <div className="author-info">
          <span className="author-name">{testimonial.author.name}</span>
          <div className="author-rating" aria-label={`${testimonial.author.rating} out of 5 stars`}>
            {getRatingStars(testimonial.author.rating)}
          </div>
        </div>
      </div>
    </blockquote>
  );
};

export const TrustSection: React.FC<TrustSectionProps> = ({
  trustFeatures = defaultTrustFeatures,
  testimonials = defaultTestimonials,
  showTestimonials = true,
  className = ""
}) => {
  return (
    <section className={`trust-section ${className}`} aria-label="Trust indicators and testimonials">
      <div className="container">
        {/* Trust Features */}
        <div className="trust-grid" role="group" aria-label="Trust features">
          {trustFeatures.map((feature, index) => (
            <TrustFeatureCard
              key={index}
              feature={feature}
              index={index}
            />
          ))}
        </div>

        {/* Testimonials Section */}
        {showTestimonials && testimonials.length > 0 && (
          <div className="testimonials-section">
            <div className="testimonials-header">
              <h3 className="testimonials-title">What Our Customers Say</h3>
              <p className="testimonials-subtitle">
                Join thousands of satisfied customers who trust us
              </p>
            </div>

            <div className="testimonials-grid" role="group" aria-label="Customer testimonials">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={testimonial.id}
                  testimonial={testimonial}
                  index={index}
                />
              ))}
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                  </svg>
                </div>
                <div className="badge-text">
                  <span className="badge-title">SSL Secured</span>
                  <span className="badge-subtitle">256-bit encryption</span>
                </div>
              </div>

              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path d="M8 12.5l2.5 2.5 5-5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                  </svg>
                </div>
                <div className="badge-text">
                  <span className="badge-title">Money Back</span>
                  <span className="badge-subtitle">100% guarantee</span>
                </div>
              </div>

              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <div className="badge-text">
                  <span className="badge-title">5 Star Rated</span>
                  <span className="badge-subtitle">By our customers</span>
                </div>
              </div>

              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516" />
                  </svg>
                </div>
                <div className="badge-text">
                  <span className="badge-title">24/7 Chat</span>
                  <span className="badge-subtitle">Instant support</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TrustSection;