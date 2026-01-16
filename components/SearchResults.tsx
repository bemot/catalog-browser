'use client';

import { useMemo, useState, useEffect } from 'react';
import { CatalogNode, BookNode, searchCatalog } from '@/lib/parser';
import SearchResultCard from './SearchResultCard';

interface SearchResultsProps {
  catalog: CatalogNode;
  searchQuery: string;
  onBookUpdate?: (bookPath: string, updatedBook: BookNode) => void;
}

const RESULTS_PER_PAGE = 100;

export default function SearchResults({ catalog, searchQuery, onBookUpdate }: SearchResultsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  
  const results = useMemo(() => {
    return searchCatalog(catalog, searchQuery);
  }, [catalog, searchQuery]);

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleBookUpdate = (book: BookNode & { driveName: string; basePath: string }, updatedBook: BookNode) => {
    if (onBookUpdate) {
      const bookPath = `${book.driveName}/${book.path || ''}/${book.name}`;
      onBookUpdate(bookPath, updatedBook);
    }
  };

  if (results.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-slate-600 dark:text-slate-400 text-lg font-medium">
          No books found matching &quot;{searchQuery}&quot;
        </p>
        <p className="text-slate-400 text-sm mt-2">Try different keywords or check your spelling</p>
      </div>
    );
  }

  const totalPages = Math.ceil(results.length / RESULTS_PER_PAGE);
  const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;
  const endIndex = startIndex + RESULTS_PER_PAGE;
  const displayedResults = results.slice(startIndex, endIndex);

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
      <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-slate-100 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
          Found {results.length} {results.length === 1 ? 'book' : 'books'}
        </h2>
        {results.length > RESULTS_PER_PAGE && (
          <span className="text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-lg font-medium">
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>
      
      <div className="space-y-4">
        {displayedResults.map((book, index) => (
          <SearchResultCard
            key={startIndex + index}
            book={book}
            onUpdate={(updatedBook) => handleBookUpdate(book, updatedBook)}
          />
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={goToFirstPage}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            title="First page"
          >
            ⟪ First
          </button>
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            title="Previous page"
          >
            ← Previous
          </button>
          <span className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg font-semibold">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            title="Next page"
          >
            Next →
          </button>
          <button
            onClick={goToLastPage}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            title="Last page"
          >
            Last ⟫
          </button>
        </div>
      )}
    </div>
  );
}
