import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import LoadingSpinner from '../common/LoadingSpinner';

export interface SearchResultsProps {
  // Add props as needed
}

const SearchResults: React.FC<SearchResultsProps> = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  return (
    <>
      <Helmet>
        <title>{query ? `Search Results for "${query}"` : 'Search Results'} - Addhish</title>
        <meta name="description" content={`Search results for ${query}`} />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Search Results
          </h1>
          
          {query && (
            <p className="text-lg text-gray-700 mb-4">
              Showing results for: <strong>"{query}"</strong>
            </p>
          )}
          
          <div className="text-center">
            <LoadingSpinner size="large" text="Searching products..." />
            <p className="text-sm text-gray-500 mt-4">
              This component is under development. Search results will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchResults;