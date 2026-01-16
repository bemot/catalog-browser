'use client';

import { useState, useEffect, useCallback } from 'react';
import { parseXMLCatalog, CatalogNode, BookNode, updateBookInCatalog } from '@/lib/parser';
import CatalogBrowser from '@/components/CatalogBrowser';
import SearchResults from '@/components/SearchResults';
import DriveSelector from '@/components/DriveSelector';
import DarkModeToggle from '@/components/DarkModeToggle';

export default function Home() {
  const [catalog, setCatalog] = useState<CatalogNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedDriveIndex, setSelectedDriveIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [editCount, setEditCount] = useState(0);

  // Handle book updates
  const handleBookUpdate = useCallback((bookPath: string, updatedBook: BookNode) => {
    if (!catalog) return;
    
    console.log('Updating book:', bookPath, updatedBook);
    const newCatalog = updateBookInCatalog(catalog, bookPath, updatedBook);
    setCatalog(newCatalog);
    setEditCount(prev => prev + 1);
    
    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-6 right-6 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-fade-in font-semibold border-2 border-emerald-300';
    notification.innerHTML = '<div class="flex items-center gap-3"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg><span>Book metadata updated successfully!</span></div>';
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateY(-10px)';
      notification.style.transition = 'all 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 2700);
  }, [catalog]);

  // Debounce search query - wait 800ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 800);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    console.log('Fetching catalog...');
    fetch('/catalog.xml')
      .then((res) => {
        console.log('Catalog fetch response:', res.status);
        return res.text();
      })
      .then((xml) => {
        console.log('Catalog XML length:', xml.length);
        console.log('First 200 chars:', xml.substring(0, 200));
        try {
          const parsed = parseXMLCatalog(xml);
          console.log('Parsed catalog:', parsed);
          console.log('Number of drives:', parsed.drives.length);
          
          // Import and call analyzeCatalog
          import('@/lib/parser').then(({ analyzeCatalog }) => {
            analyzeCatalog(parsed);
          });
          
          setCatalog(parsed);
          setLoading(false);
        } catch (parseError) {
          console.error('Parse error:', parseError);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load catalog:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading catalog...</div>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-500">Failed to load catalog</div>
      </div>
    );
  }

  const filteredCatalog = selectedDriveIndex !== null
    ? { ...catalog, drives: [catalog.drives[selectedDriveIndex]] }
    : catalog;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400 bg-clip-text text-transparent">
              Book Catalog Browser
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Browse and search your digital library</p>
          </div>
          <div className="flex items-center gap-4">
            {editCount > 0 && (
              <div className="text-sm text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 px-5 py-3 rounded-xl border-2 border-indigo-200 dark:border-indigo-800 shadow-sm font-semibold">
                ✏️ {editCount} {editCount === 1 ? 'edit' : 'edits'} made this session
              </div>
            )}
            <button
              onClick={() => {
                const scripts = [
                  { name: 'Drive e98e5b76', path: '/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/regenerate_catalog_e98e5b76.py' },
                  { name: 'Drive 6fd48b7e', path: '/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/regenerate_catalog_6fd48b7e.py' },
                  { name: 'Drive 6fe4f87c', path: '/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/regenerate_catalog_6fe4f87c.py' },
                  { name: 'Drive 9cfcc506', path: '/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/regenerate_catalog_9cfcc506.py' },
                  { name: 'Drive ba0ab40b', path: '/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/regenerate_catalog_ba0ab40b.py' },
                ];
                
                const modal = document.createElement('div');
                modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
                modal.innerHTML = `
                  <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto">
                    <div class="flex items-center justify-between mb-6">
                      <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100">📜 Catalog Regeneration Scripts</h2>
                      <button onclick="this.closest('.fixed').remove()" class="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-3xl leading-none">&times;</button>
                    </div>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mb-6">
                      Run these scripts to update the catalog when new books are added to a drive.
                    </p>
                    <div class="space-y-3">
                      ${scripts.map(script => `
                        <div class="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                          <div class="flex items-center justify-between mb-2">
                            <span class="font-semibold text-slate-800 dark:text-slate-200">${script.name}</span>
                            <button 
                              onclick="navigator.clipboard.writeText('${script.path}'); this.innerHTML='✓ Copied'; this.classList.add('bg-green-500'); setTimeout(() => {this.innerHTML='Copy Path'; this.classList.remove('bg-green-500')}, 2000)"
                              class="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white text-xs rounded transition-colors"
                            >
                              Copy Path
                            </button>
                          </div>
                          <div class="bg-white dark:bg-slate-950 rounded px-3 py-2 border border-slate-200 dark:border-slate-700">
                            <code class="text-xs text-slate-700 dark:text-slate-300 break-all">${script.path}</code>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                    <div class="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <p class="text-sm text-blue-900 dark:text-blue-200 font-semibold mb-2">💡 How to use:</p>
                      <ol class="text-sm text-blue-800 dark:text-blue-300 space-y-1 ml-4 list-decimal">
                        <li>Open terminal</li>
                        <li>Run: <code class="bg-blue-100 dark:bg-blue-950 px-2 py-0.5 rounded">python3 /path/to/script.py</code></li>
                        <li>Wait for completion</li>
                        <li>Reload this page (Ctrl+R)</li>
                      </ol>
                    </div>
                  </div>
                `;
                document.body.appendChild(modal);
                modal.onclick = (e) => {
                  if (e.target === modal) modal.remove();
                };
              }}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors text-sm font-semibold shadow-lg"
              title="View catalog regeneration scripts"
            >
              📜 Scripts
            </button>
            <DarkModeToggle />
          </div>
        </div>
        
        <DriveSelector
          catalog={catalog}
          selectedDriveIndex={selectedDriveIndex}
          onSelectDrive={setSelectedDriveIndex}
        />
        
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Search books (e.g., 'python programming', 'linux kernel')..."
              className="w-full px-6 py-4 border-2 border-slate-300 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent shadow-lg text-base bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {searchQuery.length > 0 && (() => {
            const wordCount = searchQuery.trim().split(/\s+/).filter(w => w.length > 0).length;
            if (wordCount === 0) return null;
            if (wordCount > 3) {
              return <p className="text-sm text-orange-600 dark:text-orange-400 mt-3 ml-1 font-medium">⚠️ Too many words! Use 1 to 3 words only</p>;
            }
            if (searchQuery !== debouncedSearchQuery) {
              return <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 ml-1 font-medium">🔄 Searching...</p>;
            }
            return null;
          })()}
        </div>

        {(() => {
          const wordCount = debouncedSearchQuery.trim().split(/\s+/).filter(w => w.length > 0).length;
          return wordCount >= 1 && wordCount <= 3 ? (
            <SearchResults 
              catalog={filteredCatalog} 
              searchQuery={debouncedSearchQuery}
              onBookUpdate={handleBookUpdate}
            />
          ) : (
            <CatalogBrowser 
              catalog={filteredCatalog}
              onBookUpdate={handleBookUpdate}
            />
          );
        })()}
      </div>
    </main>
  );
}
