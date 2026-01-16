'use client';

import { useState } from 'react';
import { CatalogNode, DirectoryNode, BookNode, countBooks } from '@/lib/parser';
import { ChevronRight, ChevronDown, Folder, FolderOpen, HardDrive } from 'lucide-react';
import BookCard from './BookCard';

interface CatalogBrowserProps {
  catalog: CatalogNode;
  onBookUpdate?: (bookPath: string, updatedBook: BookNode) => void;
}

export default function CatalogBrowser({ catalog, onBookUpdate }: CatalogBrowserProps) {
  return (
    <div className="space-y-6">
      {catalog.drives.map((drive, index) => (
        <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b-2 border-slate-100">
            <div className="p-3 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-xl">
              <HardDrive className="w-7 h-7 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{drive.driveName}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-mono">{drive.basePath}</p>
            </div>
            <span className="ml-auto text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-lg font-semibold">
              {countBooks(drive.directory).toLocaleString()} books
            </span>
          </div>
          <DirectoryView 
            directory={drive.directory} 
            level={0} 
            driveName={drive.driveName}
            basePath={drive.basePath}
            onBookUpdate={onBookUpdate}
          />
        </div>
      ))}
    </div>
  );
}

interface DirectoryViewProps {
  directory: DirectoryNode;
  level: number;
  driveName: string;
  basePath: string;
  onBookUpdate?: (bookPath: string, updatedBook: BookNode) => void;
}

function DirectoryView({ directory, level, driveName, basePath, onBookUpdate }: DirectoryViewProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const bookCount = countBooks(directory);
  const hasContent = directory.books.length > 0 || directory.directories.length > 0;

  const handleBookUpdate = (book: BookNode, updatedBook: BookNode) => {
    if (onBookUpdate) {
      const bookPath = `${driveName}/${directory.path || ''}/${book.name}`;
      onBookUpdate(bookPath, updatedBook);
    }
  };

  return (
    <div className={`${level > 0 ? 'ml-4' : ''}`}>
      <div
        className={`flex items-center gap-3 py-3 px-4 rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-200 ${
          level === 0 ? 'bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100' : 'hover:border hover:border-slate-200'
        }`}
        onClick={() => hasContent && setIsExpanded(!isExpanded)}
      >
        {hasContent ? (
          isExpanded ? (
            <ChevronDown className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
          ) : (
            <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-400 flex-shrink-0" />
          )
        ) : (
          <div className="w-5" />
        )}
        
        {isExpanded ? (
          <FolderOpen className="w-6 h-6 text-indigo-500 flex-shrink-0" />
        ) : (
          <Folder className="w-6 h-6 text-amber-500 flex-shrink-0" />
        )}
        
        <span className="font-semibold text-slate-800 dark:text-slate-200 text-base">{directory.name}</span>
        
        <span className="text-sm text-slate-600 dark:text-slate-400 ml-auto bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-lg font-medium">
          {bookCount.toLocaleString()} {bookCount === 1 ? 'book' : 'books'}
        </span>
      </div>

      {isExpanded && (
        <div className="mt-2 space-y-1">
          {/* Only render books if directory is expanded and has less than 1000 books */}
          {directory.books.length > 0 && directory.books.length <= 1000 && (
            directory.books.map((book, index) => {
              // Construct fullPath with deduplication
              const dirPath = directory.path || '';
              let cleanDirPath = dirPath;
              
              // Check if basePath ends with the same directory that dirPath starts with
              if (basePath && dirPath) {
                const basePathParts = basePath.split('/').filter(p => p);
                const dirPathParts = dirPath.split('/').filter(p => p);
                
                if (basePathParts.length > 0 && dirPathParts.length > 0) {
                  const lastBasePart = basePathParts[basePathParts.length - 1];
                  const firstDirPart = dirPathParts[0];
                  
                  if (lastBasePart === firstDirPart) {
                    cleanDirPath = dirPathParts.slice(1).join('/');
                  }
                }
              }
              
              const fullPath = `${basePath}/${cleanDirPath}/${book.name}`.replace(/\/+/g, '/');
              
              return (
                <BookCard
                  key={`book-${index}`}
                  book={book}
                  onUpdate={(updatedBook) => handleBookUpdate(book, updatedBook)}
                  compact={true}
                  driveName={driveName}
                  basePath={basePath}
                  fullPath={fullPath}
                />
              );
            })
          )}
          
          {/* Show warning if too many books */}
          {directory.books.length > 1000 && (
            <div className="ml-4 py-3 px-4 text-sm text-orange-700 bg-orange-50 rounded-lg border-l-4 border-orange-400 font-medium">
              ⚠️ This directory contains {directory.books.length.toLocaleString()} books. 
              Use search to find specific books.
            </div>
          )}

          {/* Render subdirectories */}
          {directory.directories.map((subDir, index) => (
            <DirectoryView
              key={`dir-${index}`}
              directory={subDir}
              level={level + 1}
              driveName={driveName}
              basePath={basePath}
              onBookUpdate={onBookUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
