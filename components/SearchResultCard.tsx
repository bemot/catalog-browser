'use client';

import { useState } from 'react';
import { BookNode } from '@/lib/parser';
import { File, Folder, HardDrive, Edit2, Save, X, ExternalLink } from 'lucide-react';
import OpenBookDialog from './OpenBookDialog';

interface SearchResultCardProps {
  book: BookNode & { driveName: string };
  onUpdate?: (updatedBook: BookNode) => void;
}

export default function SearchResultCard({ book, onUpdate }: SearchResultCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedBook, setEditedBook] = useState<BookNode>(book);
  const [showOpenDialog, setShowOpenDialog] = useState(false);

  const isNewBook = () => {
    if (!book.added) return false;
    const addedDate = new Date(book.added);
    const now = new Date();
    const daysDiff = (now.getTime() - addedDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 30;
  };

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

  if (isEditing) {
    return (
      <div className="p-5 rounded-xl border-2 border-indigo-400 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950 dark:to-blue-950 shadow-xl">
        <div className="space-y-4">
          {/* Filename and Location - Read only */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">
              File Information (read-only)
            </label>
            <div className="space-y-2">
              <div className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 rounded-lg text-sm border border-slate-200 dark:border-slate-700 shadow-sm">
                <File className="w-4 h-4 text-slate-400" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">{book.name}</span>
                <span className="ml-auto text-xs uppercase px-3 py-1 bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 rounded-md font-bold border border-violet-200 dark:border-violet-700">
                  {book.format}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">{book.size}</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                <HardDrive className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span className="font-mono font-semibold">{book.driveName}</span>
                {book.path && (
                  <>
                    <span>•</span>
                    <Folder className="w-3.5 h-3.5" />
                    <span>{book.path}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">
              Description
            </label>
            <textarea
              value={editedBook.description || ''}
              onChange={(e) => setEditedBook({ ...editedBook, description: e.target.value || undefined })}
              className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-slate-100 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
              rows={3}
              placeholder="Brief description of the book..."
            />
          </div>

          {/* Keywords */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">
                Keyword 1
              </label>
              <input
                type="text"
                value={editedBook.keyword_1 || ''}
                onChange={(e) => setEditedBook({ ...editedBook, keyword_1: e.target.value || undefined })}
                className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-slate-100 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
                placeholder="Primary keyword"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">
                Keyword 2
              </label>
              <input
                type="text"
                value={editedBook.keyword_2 || ''}
                onChange={(e) => setEditedBook({ ...editedBook, keyword_2: e.target.value || undefined })}
                className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-slate-100 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
                placeholder="Secondary keyword"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">
                Keyword 3
              </label>
              <input
                type="text"
                value={editedBook.keyword_3 || ''}
                onChange={(e) => setEditedBook({ ...editedBook, keyword_3: e.target.value || undefined })}
                className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-slate-100 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
                placeholder="Tertiary keyword"
              />
            </div>
          </div>

          {/* Publish Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">
              Publish Date
            </label>
            <input
              type="text"
              value={editedBook.publish_date || ''}
              onChange={(e) => setEditedBook({ ...editedBook, publish_date: e.target.value || undefined })}
              className="w-full px-4 py-3 border-2 border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-slate-100 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm placeholder:text-slate-400"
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
              className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-200 text-sm font-semibold shadow-sm"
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
      <div className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-lg bg-white dark:bg-slate-800 transition-all duration-200 group relative">
        <div className="flex items-start gap-4">
          <File className="w-6 h-6 text-indigo-500 flex-shrink-0 mt-1" />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 truncate text-lg" title={book.name}>
                {book.name}
              </h3>
              {isNewBook() && (
                <span className="text-xs px-2.5 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-bold uppercase tracking-wide shadow-sm animate-pulse">
                  NEW
                </span>
              )}
            </div>
            
            {book.description && (
              <p className="text-sm text-slate-600 dark:text-slate-400 italic mt-2 leading-relaxed">{book.description}</p>
            )}
            
            {book.publish_date && (
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-medium">
                📅 Published: <span className="text-amber-700 dark:text-amber-400">{book.publish_date}</span>
              </div>
            )}
            
            {book.added && (
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-medium">
                ➕ Added: <span className="text-green-700 dark:text-green-400">{book.added}</span>
              </div>
            )}
            
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-sm text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-700">
                <HardDrive className="w-3.5 h-3.5" />
                <span className="font-mono text-xs font-semibold">{book.driveName}</span>
              </div>
              
              {book.path && (
                <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                  <Folder className="w-3.5 h-3.5" />
                  <span className="truncate text-xs" title={book.path}>{book.path}</span>
                </div>
              )}
            </div>
            
            {(book.keyword_1 || book.keyword_2 || book.keyword_3) && (
              <div className="flex gap-2 flex-wrap mt-3">
                {book.keyword_1 && (
                  <span className="text-xs px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 text-emerald-700 dark:text-emerald-300 rounded-full font-medium border border-emerald-200 dark:border-emerald-700">
                    {book.keyword_1}
                  </span>
                )}
                {book.keyword_2 && (
                  <span className="text-xs px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 text-emerald-700 dark:text-emerald-300 rounded-full font-medium border border-emerald-200 dark:border-emerald-700">
                    {book.keyword_2}
                  </span>
                )}
                {book.keyword_3 && (
                  <span className="text-xs px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 text-emerald-700 dark:text-emerald-300 rounded-full font-medium border border-emerald-200 dark:border-emerald-700">
                    {book.keyword_3}
                  </span>
                )}
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex flex-col items-end gap-2">
              <span className="text-xs uppercase px-3 py-1.5 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/30 dark:to-purple-900/30 text-violet-700 dark:text-violet-300 rounded-lg font-bold border border-violet-200 dark:border-violet-700 shadow-sm">
                {book.format}
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400 font-semibold">{book.size}</span>
            </div>
            
            {/* Action buttons */}
            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setShowOpenDialog(true)}
                className="p-2.5 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
                title="Open book"
              >
                <ExternalLink className="w-5 h-5 text-green-600 dark:text-green-400" />
              </button>
              {onUpdate && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2.5 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                  title="Edit book metadata"
                >
                  <Edit2 className="w-5 h-5 text-indigo-600" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showOpenDialog && (
        <OpenBookDialog
          book={book}
          onClose={() => setShowOpenDialog(false)}
        />
      )}
    </>
  );
}
