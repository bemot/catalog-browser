# Catalog XML Format Documentation

## Overview
The catalog.xml file contains metadata about books organized in a hierarchical directory structure across multiple drives.

## XML Structure

### Root Element: `<catalogs>`
Contains one or more `<catalog>` elements.

### Catalog Element: `<catalog>`
Represents a single drive or storage location.

**Attributes:**
- `generated` (required): ISO 8601 timestamp of when the catalog was generated
- `base_path` (required): Full path to the drive/storage location

**Example:**
```xml
<catalog generated="2026-01-15T07:22:00Z" base_path="/media/sasha/UUID/LIBRARY">
```

### Directory Element: `<directory>`
Represents a folder in the file system.

**Attributes:**
- `name` (required): Directory name
- `path` (optional): Relative path from base_path

**Can contain:**
- Zero or more `<directory>` elements (subdirectories)
- Zero or one `<books>` element

**Example:**
```xml
<directory name="Machine Learning" path="Machine Learning">
```

### Books Container: `<books>`
Container for book entries within a directory.

### Book Element: `<book>`
Represents a single book/file.

**Required Attributes:**
- `name`: Filename including extension
- `size`: Human-readable file size (e.g., "2.57 MB", "535.07 KB")
- `format`: File format/extension (e.g., "pdf", "epub", "doc")

**Optional Metadata Attributes:**
- `description`: Brief description of the book content (plain text)
- `keyword_1`: Primary keyword or tag for categorization
- `keyword_2`: Secondary keyword or tag
- `keyword_3`: Tertiary keyword or tag
- `publish_date`: Publication date (flexible format: "2024", "2024-03", "March 2024", etc.)

**Example:**
```xml
<book name="mlbook.pdf" 
      size="2.57 MB" 
      format="pdf" 
      description="Comprehensive guide to machine learning algorithms and applications"
      keyword_1="artificial intelligence"
      keyword_2="neural networks"
      keyword_3="deep learning"
      publish_date="2023" />
```

## Complete Example

```xml
<?xml version='1.0' encoding='utf-8'?>
<catalogs>
  <catalog generated="2026-01-15T07:22:00Z" base_path="/media/sasha/UUID/home/sasha/LIBRARY">
    <directory name="LIBRARY">
      <directory name="Machine Learning" path="Machine Learning">
        <books>
          <book name="mlbook.pdf" 
                size="2.57 MB" 
                format="pdf" 
                description="Comprehensive guide to machine learning algorithms and applications"
                keyword_1="artificial intelligence"
                keyword_2="neural networks"
                keyword_3="deep learning"
                publish_date="2023" />
          <book name="python-ml.pdf" 
                size="5.12 MB" 
                format="pdf"
                description="Python programming for machine learning with scikit-learn"
                keyword_1="python"
                keyword_2="scikit-learn"
                keyword_3="data science"
                publish_date="2024" />
        </books>
      </directory>
    </directory>
  </catalog>
</catalogs>
```

## Features & Behavior

### Search Functionality
The application searches across:
- Book names
- File formats
- Directory paths
- Drive names
- **Descriptions** (new)
- **All three keywords** (new)
- **Publish dates** (new)

### Display in Browser View
When books have metadata fields:
- **Description**: Displayed in italic text below the filename
- **Keywords**: Displayed as colored tags/badges below the description
  - Blue badges in tree view
  - Green badges in search results
- **Publish Date**: Displayed with calendar icon (📅) next to file format

### Display in Search Results
Search results show:
- Filename and location
- Description (if available)
- Publish date (if available)
- All keywords as badges
- File format and size

## Best Practices

### Keywords
- Use lowercase for consistency
- Keep keywords concise (1-3 words)
- Use topic-specific terms that users might search for
- Example good keywords: "machine learning", "python", "tutorial"

### Descriptions
- Keep descriptions under 200 characters
- Focus on the main topic and purpose
- Use clear, searchable language
- Avoid special characters that might interfere with XML parsing

### Publish Dates
- Use consistent format within your catalog
- Recommended formats:
  - Full date: "2024-03-15" (ISO 8601)
  - Year-Month: "2024-03" or "March 2024"
  - Year only: "2024"
  - Approximate: "circa 2020" or "~2020"
- Dates are searchable (e.g., search "2024" to find all books from 2024)

### File Organization
- Organize books in logical directory hierarchies
- Use descriptive directory names
- Limit books per directory to 1000 for optimal performance

## Notes
- All metadata fields (description, keywords, publish_date) are optional
- Keywords can be partially filled (e.g., only keyword_1 and keyword_2)
- Empty or missing metadata fields are simply not displayed
- Special XML characters in attributes must be escaped (e.g., `&amp;` for `&`)
- Publish dates are flexible - use any format that makes sense for your catalog
