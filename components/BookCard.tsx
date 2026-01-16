'use client';

import { useState } from 'react';
import { BookNode } from '@/lib/parser';
import { File, Edit2, Save, X, ExternalLink } from 'lucide-react';
import OpenBookDialog from './OpenBookDialog';

interface BookCardProps {
  book: BookNode;
  onUpdate?: (updatedBook: BookNode) => void;
  compact?: boolean;
  driveName?: string;
  basePath?: string;
  fullPath?: string;
}

export default function BookCard({ book, onUpdate, compact = false, driveName, basePath, fullPath }: BookCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedBook, setEditedBook] = useState<BookNode>(book);
  const [showOpenDialog, setShowOpenDialog] = useState(false);

  const handleSave = () => {
    if (onUpdate) {
      onUpdate(editedBook);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedBook(book);
    setIsEditing(false);
  };

  // Check if book was added in the last 30 days
  const isNew = () => {
    if (!book.added) return false;
    try {
      const addedDate = new Date(book.added);
      const now = new Date();
      const daysDiff = (now.getTime() - addedDate.getTime()) / (1000 * 60 * 60 * 24);
      return daysDiff <= 30;
    } catch {
      return false;
    }
  };

  if (isEditing) {
    return (
      <div className={`${compact ? 'ml-4' : ''} rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 border-2 border-indigo-300 shadow-lg p-5`}>
        <div className="space-y-4">
          {/* Filename - Read only */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
              Filename (read-only)
            </label>
            <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-lg text-sm text-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm">
              <File className="w-4 h-4 text-slate-400" />
              <span className="font-medium">{book.name}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
              Description
            </label>
            <textarea
              value={editedBook.description || ''}
              onChange={(e) => setEditedBook({ ...editedBook, description: e.target.value || undefined })}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
              rows={3}
              placeholder="Brief description of the book..."
            />
          </div>

          {/* Keywords */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
                Keyword 1
              </label>
              <input
                type="text"
                value={editedBook.keyword_1 || ''}
                onChange={(e) => setEditedBook({ ...editedBook, keyword_1: e.target.value || undefined })}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
                placeholder="Primary keyword"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
                Keyword 2
              </label>
              <input
                type="text"
                value={editedBook.keyword_2 || ''}
                onChange={(e) => setEditedBook({ ...editedBook, keyword_2: e.target.value || undefined })}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
                placeholder="Secondary keyword"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
                Keyword 3
              </label>
              <input
                type="text"
                value={editedBook.keyword_3 || ''}
                onChange={(e) => setEditedBook({ ...editedBook, keyword_3: e.target.value || undefined })}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
                placeholder="Tertiary keyword"
              />
            </div>
          </div>

          {/* Publish Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">
              Publish Date
            </label>
            <input
              type="text"
              value={editedBook.publish_date || ''}
              onChange={(e) => setEditedBook({ ...editedBook, publish_date: e.target.value || undefined })}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
              placeholder="e.g., 2024, 2024-03, March 2024"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 text-sm font-semibold shadow-lg hover:shadow-xl"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-5 py-3 bg-white text-slate-700 border-2 border-slate-300 rounded-lg hover:bg-slate-50 dark:bg-slate-800/50 transition-all duration-200 text-sm font-semibold shadow-sm"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // View mode
  return (
    <>
      <div className={`${compact ? 'ml-4' : ''} rounded-lg hover:bg-slate-50 dark:bg-slate-800/50 group relative transition-all duration-200 border border-transparent hover:border-slate-200 dark:border-slate-700`}>
        <div className="flex items-center gap-3 py-3 px-4">
          <div className="w-4" />
          <File className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <span className="text-slate-700 dark:text-slate-300 flex-1 truncate font-medium" title={book.name}>
            {book.name}
          </span>
          {book.publish_date && (
            <span className="text-xs text-slate-600 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-md font-medium">
              📅 {book.publish_date}
            </span>
          )}
          {book.added && (
            <>
              <span className="text-xs text-slate-600 px-2.5 py-1 bg-green-50 border border-green-200 rounded-md font-medium">
                ➕ {book.added}
              </span>
              {isNew() && (
                <span className="text-xs font-bold px-2.5 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-md shadow-sm animate-pulse">
                  NEW
                </span>
              )}
            </>
          )}
          <span className="text-xs text-slate-600 uppercase px-2.5 py-1 bg-indigo-50 border border-indigo-200 rounded-md font-semibold">
            {book.format}
          </span>
          <span className="text-xs text-slate-500 font-medium">{book.size}</span>
          
          {/* Action buttons - appear on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setShowOpenDialog(true)}
              className="p-2 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
              title="Open book"
            >
              <ExternalLink className="w-4 h-4 text-green-600 dark:text-green-400" />
            </button>
            {onUpdate && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                title="Edit book metadata"
              >
                <Edit2 className="w-4 h-4 text-indigo-600" />
              </button>
            )}
          </div>
        </div>
        
        {(book.description || book.keyword_1 || book.keyword_2 || book.keyword_3) && (
          <div className="ml-8 pb-3 px-4 text-sm space-y-2">
            {book.description && (
              <div className="text-slate-600 dark:text-slate-400 italic leading-relaxed">{book.description}</div>
            )}
            {(book.keyword_1 || book.keyword_2 || book.keyword_3) && (
              <div className="flex gap-2 flex-wrap">
                {book.keyword_1 && (
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 rounded-full font-medium border border-indigo-200">
                    {book.keyword_1}
                  </span>
                )}
                {book.keyword_2 && (
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 rounded-full font-medium border border-indigo-200">
                    {book.keyword_2}
                  </span>
                )}
                {book.keyword_3 && (
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 rounded-full font-medium border border-indigo-200">
                    {book.keyword_3}
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {showOpenDialog && (
        <OpenBookDialog
          book={{ ...book, driveName, basePath, fullPath }}
          onClose={() => setShowOpenDialog(false)}
        />
      )}
    </>
  );
}
