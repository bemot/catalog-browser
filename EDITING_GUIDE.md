# Book Editing Feature

## Overview
The catalog browser now includes inline editing functionality that allows you to modify book metadata directly in the user interface.

## Features

### ✏️ Editable Fields
You can edit the following metadata fields for any book:
- **Description** - Brief description of the book
- **Keyword 1** - Primary keyword/tag
- **Keyword 2** - Secondary keyword/tag
- **Keyword 3** - Tertiary keyword/tag
- **Publish Date** - Publication date

### 🔒 Read-Only Fields
The following fields cannot be edited (for data integrity):
- **Filename** - Original file name
- **File Size** - File size
- **File Format** - File format/extension
- **Path** - File location
- **Drive** - Storage drive location

## How to Use

### Editing in Tree View

1. **Navigate** to a directory and expand it to view books
2. **Hover** over any book card - an edit icon (✏️) will appear
3. **Click** the edit icon to enter edit mode
4. **Modify** the fields you want to change
5. **Save** your changes or **Cancel** to discard

### Editing in Search Results

1. **Search** for books using the search bar
2. **Hover** over any search result - an edit icon (✏️) will appear on the right
3. **Click** the edit icon to enter edit mode
4. **Modify** the fields as needed
5. **Save** or **Cancel**

## Edit Mode Interface

When editing a book, you'll see:

```
┌─────────────────────────────────────────────────────┐
│ File Information (read-only)                        │
│ 📄 mlbook.pdf  [PDF]  2.57 MB                       │
│ 💾 UUID-123 • 📁 Machine Learning                   │
├─────────────────────────────────────────────────────┤
│ Description:                                         │
│ [Text area for description]                         │
├─────────────────────────────────────────────────────┤
│ Keyword 1:    [Input]                               │
│ Keyword 2:    [Input]                               │
│ Keyword 3:    [Input]                               │
├─────────────────────────────────────────────────────┤
│ Publish Date: [Input]                               │
├─────────────────────────────────────────────────────┤
│ [💾 Save Changes]  [✖ Cancel]                       │
└─────────────────────────────────────────────────────┘
```

## Visual Feedback

### Edit Counter
- An edit counter appears in the top-right corner showing how many edits you've made
- Format: "✏️ X edits made this session"

### Success Notification
- When you save changes, a green notification appears: "✓ Book metadata updated successfully"
- Notification auto-dismisses after 3 seconds

### Edit Button
- Edit icon (✏️) only appears on hover to keep the interface clean
- Blue color indicates it's an actionable element

## Technical Details

### State Management
- Changes are stored in memory during the session
- The catalog state is updated using React's state management
- Changes are immutable - a new catalog object is created on each edit

### Data Flow
```
User clicks Edit
  ↓
Edit mode activated
  ↓
User modifies fields
  ↓
User clicks Save
  ↓
Update function called
  ↓
New catalog state created
  ↓
UI re-renders with updated data
  ↓
Success notification shown
```

### Book Path Format
Books are identified by their unique path:
```
{driveName}/{directoryPath}/{filename}
```
Example: `UUID-123/Machine Learning/mlbook.pdf`

## Limitations

### Session-Based Editing
- ⚠️ **Changes are NOT persisted to disk**
- Changes only exist in memory during your browser session
- Refreshing the page will reload the original catalog.xml

### Why Session-Based?
This is intentional for several reasons:
1. **Safety** - Prevents accidental data corruption
2. **Review** - Allows you to review all changes before committing
3. **Server-Free** - Works as a static website without backend

### Future Enhancement: Export Changes
To persist changes, you can:
1. Export the modified catalog as a new XML file
2. Use a backend API to save changes (requires server setup)
3. Download changes as a JSON file for later processing

## Best Practices

### When Editing
- ✅ Keep descriptions concise (under 200 characters)
- ✅ Use consistent keyword formatting (lowercase recommended)
- ✅ Use consistent date formats within your catalog
- ✅ Review changes before saving

### Keyboard Tips
- `Tab` - Navigate between fields
- `Enter` - Saves changes when in input fields (textarea requires clicking Save)
- `Escape` - Cancel editing (if implemented)

## Accessibility

- All form fields have labels for screen readers
- Focus indicators show which field is active
- Buttons have clear action labels
- Color contrast meets WCAG standards

## Examples

### Adding Metadata to an Untagged Book
**Before:**
```
📄 research-paper.pdf  [PDF]  1.2 MB
```

**After Editing:**
```
📄 research-paper.pdf  [PDF]  1.2 MB
📅 Published: 2023
"A comprehensive study on climate change impacts"
[climate science] [research] [environment]
```

### Updating Keywords
**Before:**
```
[old keyword] [outdated]
```

**After Editing:**
```
[machine learning] [python] [tutorial]
```

## Troubleshooting

### Edit Button Not Showing
- Make sure you're hovering over the book card
- Check that your browser supports CSS :hover pseudo-class

### Changes Not Appearing
- Changes should appear immediately after clicking Save
- If not, check the browser console for errors

### Edit Counter Not Updating
- Counter only increments on successful saves
- Canceling an edit doesn't increment the counter

## Future Enhancements

Potential future features:
- 📥 Export modified catalog to XML
- 📤 Bulk edit multiple books
- ↩️ Undo/Redo functionality
- 💾 Local storage persistence
- 🔄 Sync with backend server
- 📋 Copy metadata from one book to another
- 🏷️ Suggested keywords based on filename/description
