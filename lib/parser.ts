export interface BookNode {
  type: 'book';
  name: string;
  size: string;
  format: string;
  path?: string;
  description?: string;
  keyword_1?: string;
  keyword_2?: string;
  keyword_3?: string;
  publish_date?: string;
  added?: string;
}

export interface DirectoryNode {
  type: 'directory';
  name: string;
  path?: string;
  books: BookNode[];
  directories: DirectoryNode[];
}

export interface DriveNode {
  type: 'drive';
  driveName: string;
  basePath: string;
  generated: string;
  directory: DirectoryNode;
}

export type CatalogNode = {
  type: 'catalog';
  drives: DriveNode[];
};

export function parseXMLCatalog(xmlString: string): CatalogNode {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  
  // Check for parse errors
  const parseError = xmlDoc.querySelector('parsererror');
  if (parseError) {
    console.error('XML Parse Error:', parseError.textContent);
    throw new Error('Failed to parse catalog XML: ' + parseError.textContent);
  }
  
  const catalogElements = xmlDoc.querySelectorAll('catalog');
  if (catalogElements.length === 0) {
    throw new Error('Invalid catalog XML - no catalog elements found');
  }

  const drives: DriveNode[] = [];

  catalogElements.forEach((catalogElement) => {
    const basePath = catalogElement.getAttribute('base_path') || 'Unknown';
    const generated = catalogElement.getAttribute('generated') || '';
    
    // Extract drive name (UUID) from path like /media/sasha/UUID/...
    const driveMatch = basePath.match(/\/media\/[^\/]+\/([^\/]+)/);
    const driveName = driveMatch ? driveMatch[1] : basePath;

    // Get all top-level directories
    const topLevelDirectories = catalogElement.querySelectorAll(':scope > directory');
    
    if (topLevelDirectories.length > 0) {
      // If there's only one directory, use it as-is
      if (topLevelDirectories.length === 1) {
        drives.push({
          type: 'drive',
          driveName,
          basePath,
          generated,
          directory: parseDirectory(topLevelDirectories[0]),
        });
      } else {
        // Multiple top-level directories - create a wrapper
        const wrapperDir: DirectoryNode = {
          type: 'directory',
          name: 'LIBRARY',
          path: '',
          books: [],
          directories: []
        };
        
        // Parse all top-level directories and add them as subdirectories
        topLevelDirectories.forEach((dir) => {
          wrapperDir.directories.push(parseDirectory(dir));
        });
        
        drives.push({
          type: 'drive',
          driveName,
          basePath,
          generated,
          directory: wrapperDir,
        });
      }
    }
  });

  return {
    type: 'catalog',
    drives,
  };
}

function parseDirectory(element: Element): DirectoryNode {
  const name = element.getAttribute('name') || 'Unknown';
  const path = element.getAttribute('path') || '';
  
  const books: BookNode[] = [];
  const directories: DirectoryNode[] = [];

  // Parse books
  const booksElement = element.querySelector(':scope > books');
  if (booksElement) {
    const bookElements = booksElement.querySelectorAll(':scope > book');
    bookElements.forEach((bookEl) => {
      books.push({
        type: 'book',
        name: bookEl.getAttribute('name') || 'Unknown',
        size: bookEl.getAttribute('size') || 'Unknown',
        format: bookEl.getAttribute('format') || 'Unknown',
        path: path,
        description: bookEl.getAttribute('description') || undefined,
        keyword_1: bookEl.getAttribute('keyword_1') || undefined,
        keyword_2: bookEl.getAttribute('keyword_2') || undefined,
        keyword_3: bookEl.getAttribute('keyword_3') || undefined,
        publish_date: bookEl.getAttribute('publish_date') || undefined,
        added: bookEl.getAttribute('added') || undefined,
      });
    });
  }

  // Parse subdirectories
  const directoryElements = element.querySelectorAll(':scope > directory');
  directoryElements.forEach((dirEl) => {
    directories.push(parseDirectory(dirEl));
  });

  return {
    type: 'directory',
    name,
    path,
    books,
    directories,
  };
}

export function searchCatalog(
  catalog: CatalogNode,
  query: string
): (BookNode & { driveName: string; basePath: string })[] {
  const results: (BookNode & { driveName: string; basePath: string })[] = [];
  const queryWords = query.toLowerCase().trim().split(/\s+/).filter(w => w.length > 0);

  // Check if "NEW" is in the search query
  const isNewSearch = queryWords.some(word => word === 'new');
  
  catalog.drives.forEach((drive) => {
    function searchNode(node: DirectoryNode) {
      // Search books in current directory
      node.books.forEach((book) => {
        // Check if book is new (added in last 30 days)
        let isNew = false;
        if (book.added) {
          const addedDate = new Date(book.added);
          const now = new Date();
          const daysDiff = (now.getTime() - addedDate.getTime()) / (1000 * 60 * 60 * 24);
          isNew = daysDiff <= 30;
        }

        // Build searchable text from all book fields
        const searchableText = [
          book.name,
          book.format,
          node.path || '',
          drive.driveName,
          book.description || '',
          book.keyword_1 || '',
          book.keyword_2 || '',
          book.keyword_3 || '',
          book.publish_date || '',
          isNew ? 'new' : ''
        ].join(' ').toLowerCase();

        // Check if ALL query words are present in the searchable text
        const matchesAllWords = queryWords.every(word => searchableText.includes(word));

        if (matchesAllWords) {
          results.push({
            ...book,
            path: node.path,
            driveName: drive.driveName,
            basePath: drive.basePath,
          });
        }
      });

      // Recursively search subdirectories
      node.directories.forEach((dir) => searchNode(dir));
    }

    searchNode(drive.directory);
  });

  return results;
}

export function countBooks(node: DirectoryNode): number {
  let count = node.books.length;
  node.directories.forEach((dir) => {
    count += countBooks(dir);
  });
  return count;
}

// Update a book in the catalog (creates a new catalog object)
export function updateBookInCatalog(
  catalog: CatalogNode,
  bookPath: string,
  updatedBook: BookNode
): CatalogNode {
  // Parse the bookPath: driveName/path/filename
  const pathParts = bookPath.split('/');
  const driveName = pathParts[0];
  const fileName = pathParts[pathParts.length - 1];
  const directoryPath = pathParts.slice(1, -1).join('/');

  const newCatalog: CatalogNode = {
    ...catalog,
    drives: catalog.drives.map(drive => {
      if (drive.driveName !== driveName) return drive;

      return {
        ...drive,
        directory: updateBookInDirectory(drive.directory, directoryPath, fileName, updatedBook)
      };
    })
  };

  return newCatalog;
}

function updateBookInDirectory(
  directory: DirectoryNode,
  targetPath: string,
  fileName: string,
  updatedBook: BookNode
): DirectoryNode {
  const currentPath = directory.path || '';
  
  // Check if this is the target directory
  if (currentPath === targetPath) {
    return {
      ...directory,
      books: directory.books.map(book => 
        book.name === fileName ? { ...book, ...updatedBook, name: book.name } : book
      )
    };
  }

  // Recursively search subdirectories
  return {
    ...directory,
    directories: directory.directories.map(subDir => 
      updateBookInDirectory(subDir, targetPath, fileName, updatedBook)
    )
  };
}

// Debug function to analyze catalog structure
export function analyzeCatalog(catalog: CatalogNode): void {
  console.log('=== CATALOG ANALYSIS ===');
  console.log(`Total drives: ${catalog.drives.length}`);
  
  catalog.drives.forEach((drive, index) => {
    const bookCount = countBooks(drive.directory);
    console.log(`\nDrive ${index + 1}:`);
    console.log(`  UUID: ${drive.driveName}`);
    console.log(`  Base Path: ${drive.basePath}`);
    console.log(`  Books: ${bookCount}`);
    console.log(`  Direct books: ${drive.directory.books.length}`);
    console.log(`  Subdirectories: ${drive.directory.directories.length}`);
  });
  
  console.log('=== END ANALYSIS ===');
}
