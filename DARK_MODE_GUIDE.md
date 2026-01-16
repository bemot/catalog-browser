# Dark Mode Guide

## Features

### 🌓 Dark Mode Toggle
A toggle button in the top-right corner allows switching between light and dark modes.

**Icons:**
- 🌙 **Moon** - Displayed in light mode (click to switch to dark)
- ☀️ **Sun** - Displayed in dark mode (click to switch to light)

## How to Use

### Manual Toggle
1. Look for the toggle button in the top-right corner
2. Click the moon icon to switch to dark mode
3. Click the sun icon to switch back to light mode

### Automatic Detection
The app automatically detects your preference:
1. **First Visit** - Checks your system preference (light/dark)
2. **Return Visits** - Remembers your last choice (stored in browser)
3. **Manual Override** - Your manual choice always takes precedence

## Color Schemes

### Light Mode
```
Background: Gradient (slate-50 → blue-50 → indigo-50)
Cards:      White with slate-200 borders
Text:       slate-800 (headings), slate-600 (body)
Inputs:     White background, slate-900 text
Buttons:    Indigo-600 gradient
```

### Dark Mode
```
Background: Gradient (slate-900 → slate-800 → slate-900)
Cards:      slate-800 with slate-700 borders
Text:       slate-200 (headings), slate-400 (body)
Inputs:     slate-800 background, slate-100 text
Buttons:    Same indigo gradient (works in both modes)
```

## Input Text Visibility

### Problem (Fixed)
Previously, text typed in input fields was too light/white and invisible.

### Solution
All input fields now have:
- **Light Mode**: Dark text (slate-900)
- **Dark Mode**: Light text (slate-100)
- **Placeholders**: Always visible in both modes

## Components with Dark Mode

✅ **Main Page**
- Background gradient changes
- Title gradient adjusts
- Search bar fully supports dark mode

✅ **Book Cards**
- Dark background in cards
- Readable text colors
- Keywords/badges adapted

✅ **Search Results**
- Dark cards and borders
- All text readable
- Icons and badges adapted

✅ **Drive Selector**
- Dark backgrounds
- Selected state visible
- All text readable

✅ **Edit Mode**
- Dark form backgrounds
- All inputs readable
- Buttons adapted

✅ **Catalog Browser**
- Tree view adapted
- Folder icons visible
- Book listings readable

## Technical Details

### Implementation
- Uses Tailwind CSS `dark:` variant
- JavaScript manages `dark` class on `<html>`
- Transitions are smooth (300ms)
- Respects system preferences

### Storage
- Preference saved to `localStorage`
- Key: `darkMode`
- Values: `"true"` or `"false"`

### CSS Classes Used
```css
/* Background */
dark:from-slate-900
dark:via-slate-800
dark:to-slate-900

/* Cards */
dark:bg-slate-800
dark:border-slate-700

/* Text */
dark:text-slate-200  (primary)
dark:text-slate-400  (secondary)
dark:text-slate-100  (inputs)

/* Inputs */
dark:bg-slate-800
dark:border-slate-600
dark:placeholder:text-slate-500
```

## Browser Compatibility

✅ All modern browsers:
- Chrome/Edge (v88+)
- Firefox (v78+)
- Safari (v14+)
- Opera (v74+)

## Benefits

### Light Mode
- **Best for**: Daytime use, bright environments
- **Advantages**: High contrast, traditional look
- **Use case**: Offices, outdoor viewing

### Dark Mode
- **Best for**: Night use, dark environments
- **Advantages**: Reduced eye strain, less glare
- **Use case**: Evening browsing, low-light rooms
- **Bonus**: Saves battery on OLED displays

## Troubleshooting

**Dark mode not working?**
1. Refresh the page
2. Check browser compatibility
3. Clear localStorage and try again

**Preference not saving?**
1. Check if browser allows localStorage
2. Make sure you're not in private/incognito mode

**Text still hard to read?**
1. This should be fixed now
2. All inputs have explicit text colors
3. Try toggling modes to confirm

## Keyboard Shortcuts

Currently, there are no keyboard shortcuts for toggling dark mode.
Click the button in the top-right corner to switch modes.

## Future Enhancements

Possible improvements:
- [ ] Keyboard shortcut (e.g., Ctrl+Shift+D)
- [ ] Auto-switch based on time of day
- [ ] Multiple themes (not just light/dark)
- [ ] Per-component color customization
- [ ] Accessibility contrast checker

## Quick Reference

| Feature | Light Mode | Dark Mode |
|---------|-----------|-----------|
| Background | Slate/Blue gradient | Dark slate gradient |
| Cards | White | slate-800 |
| Text | slate-800/600 | slate-200/400 |
| Input text | slate-900 | slate-100 |
| Borders | slate-200 | slate-700 |
| Toggle icon | 🌙 Moon | ☀️ Sun |
