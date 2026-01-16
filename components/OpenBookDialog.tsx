'use client';

import { useState } from 'react';
import { BookNode } from '@/lib/parser';
import { ExternalLink, Copy, Check, Terminal } from 'lucide-react';

interface OpenBookDialogProps {
  book: BookNode & { driveName?: string; basePath?: string; fullPath?: string };
  onClose: () => void;
}

export default function OpenBookDialog({ book, onClose }: OpenBookDialogProps) {
  const [copied, setCopied] = useState(false);
  const [selectedApp, setSelectedApp] = useState<string>('');

  // Common Linux applications by file format
  const appsByFormat: { [key: string]: string[] } = {
    pdf: ['evince', 'okular', 'xpdf', 'mupdf', 'zathura', 'atril', 'xreader'],
    epub: ['calibre', 'foliate', 'fbreader', 'bookworm'],
    djvu: ['evince', 'okular', 'djview'],
    doc: ['libreoffice', 'abiword'],
    docx: ['libreoffice', 'abiword'],
    odt: ['libreoffice'],
    xls: ['libreoffice', 'gnumeric'],
    xlsx: ['libreoffice', 'gnumeric'],
    ppt: ['libreoffice'],
    pptx: ['libreoffice'],
    txt: ['gedit', 'kate', 'nano', 'vim', 'mousepad', 'pluma'],
    rtf: ['libreoffice', 'abiword'],
    chm: ['xchm', 'kchmviewer'],
    mobi: ['calibre', 'fbreader'],
    azw: ['calibre'],
    azw3: ['calibre'],
    azw4: ['calibre'],
    fb2: ['fbreader', 'calibre'],
    ps: ['evince', 'okular', 'gv'],
  };

  const format = book.format.toLowerCase();
  const apps = appsByFormat[format] || ['xdg-open'];
  
  // Default to first app if none selected
  const app = selectedApp || apps[0];

  // Construct the file path
  // Format: basePath + path + filename
  // Example: /media/sasha/UUID/home/sasha/LIBRARY/BIBLE/book.pdf
  const basePath = book.basePath || '';
  const dirPath = book.path || '';
  const fileName = book.name;
  
  // Check if basePath ends with the same directory that dirPath starts with
  // This prevents duplication like: /path/LIBRARY + LIBRARY/subfolder
  let cleanDirPath = dirPath;
  if (basePath && dirPath) {
    const basePathParts = basePath.split('/').filter(p => p);
    const dirPathParts = dirPath.split('/').filter(p => p);
    
    // If the last part of basePath matches the first part of dirPath, remove it from dirPath
    if (basePathParts.length > 0 && dirPathParts.length > 0) {
      const lastBasePart = basePathParts[basePathParts.length - 1];
      const firstDirPart = dirPathParts[0];
      
      if (lastBasePart === firstDirPart) {
        // Remove the duplicate first part from dirPath
        cleanDirPath = dirPathParts.slice(1).join('/');
      }
    }
  }
  
  // Combine parts and clean up multiple slashes
  const filePath = book.fullPath || `${basePath}/${cleanDirPath}/${fileName}`.replace(/\/+/g, '/');
  
  // Generate the command
  const command = `${app} "${filePath}" &`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadScript = () => {
    const script = `#!/bin/bash
# Open book: ${book.name}
# Generated on: ${new Date().toISOString()}

# Check if file exists
if [ ! -f "${filePath}" ]; then
    echo "Error: File not found: ${filePath}"
    exit 1
fi

# Check if application is installed
if ! command -v ${app} &> /dev/null; then
    echo "Error: ${app} is not installed"
    echo "Install it with: sudo apt install ${app}"
    exit 1
fi

# Open the file
${app} "${filePath}" &

echo "Opening ${book.name} with ${app}"
`;

    const blob = new Blob([script], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `open-${book.name.replace(/[^a-zA-Z0-9]/g, '_')}.sh`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full p-6 border-2 border-slate-200 dark:border-slate-700">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
              <ExternalLink className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Open Book</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">Generate command to open on Linux</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <span className="text-2xl text-slate-400 dark:text-slate-500">×</span>
          </button>
        </div>

        {/* Book Info */}
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4 mb-6">
          <div className="font-semibold text-slate-800 dark:text-slate-200 mb-2 truncate" title={book.name}>
            📄 {book.name}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
            <div><span className="font-medium">Format:</span> {book.format.toUpperCase()}</div>
            <div><span className="font-medium">Size:</span> {book.size}</div>
            {book.driveName && <div><span className="font-medium">Drive:</span> {book.driveName}</div>}
          </div>
        </div>

        {/* Application Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
            Select Application
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {apps.map((application) => (
              <button
                key={application}
                onClick={() => setSelectedApp(application)}
                className={`px-4 py-2 rounded-lg border-2 transition-all text-sm font-medium ${
                  (selectedApp || apps[0]) === application
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-300 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-600 text-slate-700 dark:text-slate-300'
                }`}
              >
                {application}
              </button>
            ))}
          </div>
        </div>

        {/* Command Display */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
            Command to Execute
          </label>
          <div className="bg-slate-900 dark:bg-slate-950 rounded-lg p-4 border-2 border-slate-700 dark:border-slate-600">
            <div className="flex items-start gap-3">
              <Terminal className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <code className="flex-1 text-green-400 font-mono text-sm break-all">
                {command}
              </code>
              <button
                onClick={copyToClipboard}
                className="p-2 hover:bg-slate-800 rounded transition-colors flex-shrink-0"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>
          {copied && (
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">✓ Copied to clipboard!</p>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 p-4 mb-6">
          <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">How to use:</h3>
          <ol className="text-sm text-blue-800 dark:text-blue-300 space-y-1 list-decimal list-inside">
            <li>Copy the command above (or click "Copy Command")</li>
            <li>Open a terminal on your Linux machine</li>
            <li>Paste and execute the command (Ctrl+Shift+V, then Enter)</li>
            <li>The book will open in {app}</li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={copyToClipboard}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-indigo-500 dark:to-indigo-600 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 dark:hover:from-indigo-600 dark:hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Copied!' : 'Copy Command'}
          </button>
          <button
            onClick={downloadScript}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-2 border-slate-300 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-600 transition-all duration-200 font-semibold shadow-sm"
          >
            <Terminal className="w-5 h-5" />
            Download Script
          </button>
        </div>

        {/* Install Instructions */}
        <details className="mt-4">
          <summary className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-800 dark:hover:text-slate-200">
            Don't have {app} installed?
          </summary>
          <div className="mt-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg text-sm">
            <p className="text-slate-700 dark:text-slate-300 mb-2">Install {app} with:</p>
            <code className="block bg-slate-900 dark:bg-slate-950 text-green-400 p-3 rounded font-mono text-xs">
              sudo apt install {app}
            </code>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              (For Debian/Ubuntu-based systems. Use your distribution's package manager for others.)
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
