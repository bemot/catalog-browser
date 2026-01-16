#!/usr/bin/env python3
"""
Regenerate catalog for drive: 2e30d723-3ca6-4412-a526-b219e98e5b76
Run this script when new books are added to this drive.
"""

import os
import xml.etree.ElementTree as ET
from datetime import datetime

DRIVE_NAME = "2e30d723-3ca6-4412-a526-b219e98e5b76"
BASE_PATH = f"/media/sasha/{DRIVE_NAME}/home/sasha/LIBRARY"
OUTPUT_FILE = f"/tmp/catalog_{DRIVE_NAME[-8:]}.xml"
MAIN_CATALOG = "/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/catalog.xml"

def format_size(size_bytes):
    """Convert bytes to human readable format"""
    if size_bytes == 0:
        return "0 B"
    
    units = ['B', 'KB', 'MB', 'GB', 'TB']
    unit_index = 0
    size = float(size_bytes)
    
    while size >= 1024.0 and unit_index < len(units) - 1:
        size /= 1024.0
        unit_index += 1
    
    if unit_index == 0:
        return f"{int(size)} {units[unit_index]}"
    else:
        return f"{size:.2f} {units[unit_index]}"

def clean_filename(filename):
    """Remove invalid XML characters from filename"""
    cleaned = ""
    for char in filename:
        code = ord(char)
        if (code == 0x9 or code == 0xA or code == 0xD or 
            (0x20 <= code <= 0xD7FF) or (0xE000 <= code <= 0xFFFD)):
            cleaned += char
        else:
            cleaned += '?'
    return cleaned

def scan_directory(base_path, current_path="", root_name="LIBRARY"):
    """Recursively scan directory and build XML structure"""
    full_path = os.path.join(base_path, current_path) if current_path else base_path
    
    dir_name = clean_filename(os.path.basename(current_path)) if current_path else root_name
    path_attr = clean_filename(current_path) if current_path else root_name
    
    dir_elem = ET.Element("directory", name=dir_name, path=path_attr)
    
    books = []
    subdirs = []
    
    try:
        entries = sorted(os.listdir(full_path))
    except PermissionError:
        print(f"⚠️  Permission denied: {full_path}")
        return dir_elem
    
    for entry in entries:
        entry_path = os.path.join(full_path, entry)
        
        if entry in ['catalog.xml', 'catalog2.xml']:
            continue
        
        if os.path.isdir(entry_path):
            sub_path = os.path.join(current_path, entry) if current_path else entry
            subdirs.append(scan_directory(base_path, sub_path, root_name))
        elif os.path.isfile(entry_path):
            try:
                file_size = os.path.getsize(entry_path)
                file_ext = os.path.splitext(entry)[1].lower().lstrip('.')
                
                # Exclude TXT files and only include book formats
                if file_ext in ['pdf', 'epub', 'djvu', 'mobi', 'azw3', 'doc', 'docx', 
                               'chm', 'fb2', 'rtf', 'odt']:
                    books.append({
                        'name': clean_filename(entry),
                        'size': format_size(file_size),
                        'format': file_ext,
                        'added': datetime.utcnow().strftime("%Y-%m-%d")
                    })
            except (OSError, PermissionError) as e:
                print(f"⚠️  Error reading {entry_path}: {e}")
    
    if books:
        books_elem = ET.SubElement(dir_elem, "books")
        for book in books:
            book_elem = ET.SubElement(books_elem, "book")
            book_elem.set("name", book['name'])
            book_elem.set("size", book['size'])
            book_elem.set("format", book['format'])
            book_elem.set("added", book['added'])
    
    for subdir in subdirs:
        dir_elem.append(subdir)
    
    return dir_elem

def generate_catalog():
    """Generate catalog XML file"""
    print(f"📁 Scanning directory: {BASE_PATH}")
    print("⏳ This may take a few minutes...")
    
    root = ET.Element("catalog")
    root.set("generated", datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"))
    root.set("base_path", BASE_PATH)
    
    directory = scan_directory(BASE_PATH)
    
    total_books = len(directory.findall(".//book"))
    print(f"📚 Found {total_books} books")
    
    stats = ET.SubElement(root, "statistics")
    stats.set("total_books", str(total_books))
    stats.set("skipped", "0")
    
    root.append(directory)
    
    tree = ET.ElementTree(root)
    ET.indent(tree, space="  ")
    
    print(f"💾 Writing catalog to: {OUTPUT_FILE}")
    tree.write(OUTPUT_FILE, encoding="utf-8", xml_declaration=True)
    print("✅ Done!")

def update_main_catalog():
    """Update the main catalog.xml with new data"""
    print(f"\n📝 Updating main catalog: {MAIN_CATALOG}")
    
    main_tree = ET.parse(MAIN_CATALOG)
    main_root = main_tree.getroot()
    
    new_tree = ET.parse(OUTPUT_FILE)
    new_root = new_tree.getroot()
    
    catalog_found = False
    
    for catalog in main_root.findall("catalog"):
        if catalog.get("base_path") == BASE_PATH:
            print(f"✓ Found catalog for drive {DRIVE_NAME}")
            catalog_found = True
            
            catalog.set("generated", new_root.get("generated"))
            
            for elem in list(catalog):
                catalog.remove(elem)
            
            for elem in new_root:
                catalog.append(elem)
            
            stats = catalog.find("statistics")
            if stats is not None:
                print(f"✓ Updated catalog with {stats.get('total_books')} books")
            break
    
    if not catalog_found:
        print(f"⚠️  Warning: Catalog not found in main file!")
        return False
    
    print("💾 Writing updated catalog...")
    ET.indent(main_tree, space="  ")
    main_tree.write(MAIN_CATALOG, encoding="utf-8", xml_declaration=True)
    
    print("✅ Catalog updated successfully!")
    return True

if __name__ == "__main__":
    print(f"{'='*60}")
    print(f"  CATALOG REGENERATION SCRIPT")
    print(f"  Drive: {DRIVE_NAME}")
    print(f"{'='*60}\n")
    
    if not os.path.exists(BASE_PATH):
        print(f"❌ Error: Directory not found: {BASE_PATH}")
        print(f"   Make sure the drive is mounted!")
        exit(1)
    
    try:
        generate_catalog()
        update_main_catalog()
        
        print(f"\n{'='*60}")
        print(f"  ✅ SUCCESS!")
        print(f"  Reload the browser to see updated catalog")
        print(f"{'='*60}")
    except Exception as e:
        print(f"\n❌ Error: {e}")
        exit(1)
