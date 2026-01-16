'use client';

import { CatalogNode, countBooks } from '@/lib/parser';
import { HardDrive, Database } from 'lucide-react';

interface DriveSelectorProps {
  catalog: CatalogNode;
  selectedDriveIndex: number | null;
  onSelectDrive: (index: number | null) => void;
}

export default function DriveSelector({ 
  catalog, 
  selectedDriveIndex, 
  onSelectDrive 
}: DriveSelectorProps) {
  const totalBooks = catalog.drives.reduce(
    (sum, drive) => sum + countBooks(drive.directory), 
    0
  );

  return (
    <div className="mb-8">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-gradient-to-br from-violet-100 to-purple-100 rounded-lg">
            <Database className="w-6 h-6 text-violet-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Select Drive</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* All Drives Option */}
          <button
            onClick={() => onSelectDrive(null)}
            className={`flex items-start gap-4 p-5 rounded-xl border-2 transition-all duration-200 text-left ${
              selectedDriveIndex === null
                ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-blue-50 shadow-lg'
                : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 hover:shadow-md'
            }`}
          >
            <div className="flex-shrink-0 mt-1">
              <div className={`p-2 rounded-lg ${
                selectedDriveIndex === null 
                  ? 'bg-indigo-100' 
                  : 'bg-slate-100'
              }`}>
                <Database className={`w-6 h-6 ${
                  selectedDriveIndex === null ? 'text-indigo-600' : 'text-slate-400'
                }`} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-900 mb-1.5">All Drives</h3>
              <p className="text-sm text-slate-600 mb-3">Browse all libraries</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-indigo-700 bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200">
                  {catalog.drives.length} drives
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  {totalBooks.toLocaleString()} books
                </span>
              </div>
            </div>
          </button>

          {/* Individual Drives */}
          {catalog.drives.map((drive, index) => {
            const bookCount = countBooks(drive.directory);
            const isSelected = selectedDriveIndex === index;
            
            return (
              <button
                key={index}
                onClick={() => onSelectDrive(index)}
                className={`flex items-start gap-4 p-5 rounded-xl border-2 transition-all duration-200 text-left ${
                  isSelected
                    ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-blue-50 shadow-lg'
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 hover:shadow-md'
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  <div className={`p-2 rounded-lg ${
                    isSelected 
                      ? 'bg-indigo-100' 
                      : 'bg-slate-100'
                  }`}>
                    <HardDrive className={`w-6 h-6 ${
                      isSelected ? 'text-indigo-600' : 'text-slate-400'
                    }`} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 mb-1.5 truncate" title={drive.driveName}>
                    {drive.driveName}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3 truncate font-mono" title={drive.basePath}>
                    {drive.basePath}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-indigo-700 bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200">
                      {bookCount.toLocaleString()} books
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
