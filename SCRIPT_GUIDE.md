# Catalog Regeneration Quick Guide

## 📜 Available Scripts (One Per Drive)

All scripts are located in two places:
- `/home/sasha/WORK/CATALOGXML/regenerate_catalog_*.py`
- `/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/regenerate_catalog_*.py`

### Drive Mapping (Last 8 Characters)

| Full UUID | Last 8 Chars | Script Name |
|-----------|--------------|-------------|
| 2e30d723-3ca6-4412-a526-b219e98e5b76 | e98e5b76 | regenerate_catalog_e98e5b76.py |
| 76a80e0e-aac6-4441-a364-1abb6fd48b7e | 6fd48b7e | regenerate_catalog_6fd48b7e.py |
| 7f4393d5-d639-4793-8422-a4a56fe4f87c | 6fe4f87c | regenerate_catalog_6fe4f87c.py |
| 8ef6e732-c86a-4832-a63d-fcec9cfcc506 | 9cfcc506 | regenerate_catalog_9cfcc506.py |
| df92f84b-b527-4241-a3f6-801aba0ab40b | ba0ab40b | regenerate_catalog_ba0ab40b.py |

## 🚀 How to Run a Script

### Method 1: From Terminal
```bash
# Navigate to the directory
cd /home/sasha/WORK/CATALOGXML

# Run the script for your drive (example for e98e5b76)
python3 regenerate_catalog_e98e5b76.py
```

### Method 2: Copy Path from Web Interface
1. Open the Catalog Browser app
2. Click the **"📜 Scripts"** button in the top-right corner
3. Click **"Copy Path"** for the desired drive
4. Open terminal and run: `python3 [paste-path-here]`

## ⚙️ What Each Script Does

1. **Scans the drive** - Recursively scans all directories on the specified drive
2. **Finds books** - Identifies files with these formats: pdf, epub, djvu, mobi, azw3, doc, docx, chm, fb2, rtf, odt
3. **Excludes TXT files** - Text files are not included in the catalog
4. **Collects metadata** - Gathers file name, size, format
5. **Adds date** - Records the date when the book was added to catalog (YYYY-MM-DD)
6. **Generates temporary catalog** - Creates `/tmp/catalog_[last8chars].xml`
7. **Updates main catalog** - Merges the temporary catalog into `/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/catalog.xml`

## 📊 Script Output

You'll see progress messages like:
```
============================================================
  CATALOG REGENERATION SCRIPT
  Drive: 2e30d723-3ca6-4412-a526-b219e98e5b76
============================================================

📁 Scanning directory: /media/sasha/2e30d723-3ca6-4412-a526-b219e98e5b76/home/sasha/LIBRARY
⏳ This may take a few minutes...
📚 Found 9517 books
💾 Writing catalog to: /tmp/catalog_e98e5b76.xml
✅ Done!

📝 Updating main catalog: /home/.../catalog.xml
✓ Found catalog for drive 2e30d723-3ca6-4412-a526-b219e98e5b76
✓ Updated catalog with 9517 books
💾 Writing updated catalog...
✅ Catalog updated successfully!

============================================================
  ✅ SUCCESS!
  Reload the browser to see updated catalog
============================================================
```

## 🔄 After Running a Script

1. **Reload the web page** - Press `Ctrl+R` or `F5` to refresh
2. **Check the drive** - Navigate to the drive you updated
3. **Verify books** - Confirm new books appear with the "➕ Added" date badge
4. **Search works** - Try searching for newly added books

## ⚠️ Important Notes

- **Run time**: Large drives may take several minutes to scan
- **Permissions**: Scripts need read access to the drive directories
- **Mount status**: Make sure the drive is mounted at `/media/sasha/[drive-uuid]`
- **No duplicates**: TXT files are automatically excluded
- **Date format**: Added dates are in YYYY-MM-DD format (e.g., 2026-01-15)

## 🐛 Troubleshooting

### Error: "Directory not found"
- **Solution**: Check if the drive is mounted
- **Command**: `ls /media/sasha/`

### Error: "Permission denied"
- **Solution**: Run the script with appropriate permissions
- **Command**: Check permissions with `ls -l /media/sasha/[drive-uuid]`

### Script runs but no books added
- **Solution**: Check if the drive has supported book formats
- **Supported**: pdf, epub, djvu, mobi, azw3, doc, docx, chm, fb2, rtf, odt
- **Not supported**: txt, html, md, and other text formats

### Catalog not updating in browser
- **Solution**: Hard refresh the browser
- **Commands**: `Ctrl+Shift+R` (Linux/Windows) or `Cmd+Shift+R` (Mac)

## 📝 Script Configuration (Advanced)

Each script contains these configurable variables (edit if needed):

```python
DRIVE_NAME = "2e30d723-3ca6-4412-a526-b219e98e5b76"  # Full UUID
BASE_PATH = f"/media/sasha/{DRIVE_NAME}/home/sasha/LIBRARY"  # Scan path
OUTPUT_FILE = f"/tmp/catalog_{DRIVE_NAME[-8:]}.xml"  # Temp file
MAIN_CATALOG = "/home/sasha/WORK/CATALOGXML/application/catalog-browser/public/catalog.xml"  # Main catalog
```

**Note**: Different drives may have different BASE_PATH structures:
- Some use `/LIBRARY`
- Some use `/home/sasha/LIBRARY`
- Some use `/home/alex/LIBRARY`

---

**Last Updated**: January 15, 2026
