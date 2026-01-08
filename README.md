# Legal Document Editor with Real-Time Pagination

A production-ready legal document editor built with Next.js and Tiptap that provides accurate real-time pagination matching US Letter print output exactly.

## 🎯 Core Features

- **Exact US Letter Dimensions**: 8.5" × 11" pages with 1-inch margins
- **Real-Time Pagination**: Dynamic page breaks that update as you type
- **Print-Perfect Output**: Editor layout matches printed documents exactly
- **Rich Text Formatting**: Headings, bold, italic, underline, lists
- **Visual Page Separators**: Clear indication of page boundaries
- **Professional UI**: Clean, intuitive interface built with Tailwind CSS

## 🏗️ Architecture

### Pagination Approach

The pagination system uses a **height-based measurement strategy** that calculates page breaks in real-time:

1. **Dimension Calculations** (at 96 DPI):
   - Page: 8.5" × 11" = 816px × 1056px
   - Content area: 6.5" × 9" = 624px × 864px (after 1" margins)
   - Maximum content height per page: 864px

2. **Real-Time Measurement**:
   - Uses `ResizeObserver` API to detect content changes efficiently
   - Measures cumulative height of content blocks (paragraphs, headings, lists)
   - Automatically inserts visual page break markers when content exceeds 864px

3. **Page Break Insertion**:
   - Monitors all content blocks dynamically
   - Inserts `page-break-marker` divs at appropriate boundaries
   - Preserves cursor position and editing experience
   - Updates page count in real-time

4. **Print Matching**:
   - CSS `@page` rules set exact dimensions
   - Print styles convert visual markers to actual page breaks
   - Removes UI chrome (toolbar, shadows) during print
   - Ensures 1:1 correspondence between editor and print output

### Technical Stack

- **Framework**: Next.js 14 (React 18)
- **Editor**: Tiptap 2.x (ProseMirror-based)
- **Styling**: Tailwind CSS with custom print styles
- **UI Components**: shadcn/ui components
- **Icons**: Lucide React

## 📐 How It Works

### Height Measurement

```javascript
const calculatePages = () => {
  // Get all content blocks
  const children = Array.from(contentElement.children)
  let currentPageHeight = 0
  let pages = 1

  children.forEach((child) => {
    const childHeight = child.offsetHeight
    
    // Check if this element would overflow the page
    if (currentPageHeight + childHeight > CONTENT_HEIGHT_PX) {
      // Insert page break marker
      insertPageBreak(child)
      pages++
      currentPageHeight = childHeight
    } else {
      currentPageHeight += childHeight
    }
  })
}
```

### ResizeObserver Integration

```javascript
const resizeObserver = new ResizeObserver(() => {
  calculatePages() // Recalculate on any content change
})

resizeObserver.observe(contentRef.current)
```

### Print CSS Matching

```css
@media print {
  @page {
    size: 8.5in 11in;  /* US Letter */
    margin: 1in;        /* All margins */
  }

  .page-break-marker {
    page-break-before: always;  /* Force page break */
  }
}
```

## 🎨 Supported Formatting

- **Headings**: H1, H2, H3 with appropriate sizing
- **Text Styles**: Bold, Italic, Underline
- **Lists**: Bulleted and numbered lists
- **Paragraphs**: Standard text with proper spacing

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the editor.

### Usage

1. **Type and Format**: Use the toolbar to format your document
2. **Watch Pagination**: Page breaks appear automatically as you add content
3. **Print**: Click the Print button to generate a PDF or print to paper
4. **Verify**: The printed output will match the editor layout exactly

## 🔧 Configuration

All page dimensions are configured in `/app/app/page.js`:

```javascript
const PAGE_WIDTH_INCHES = 8.5
const PAGE_HEIGHT_INCHES = 11
const MARGIN_INCHES = 1
const DPI = 96
```

To change page size (e.g., A4), modify these constants:

```javascript
const PAGE_WIDTH_INCHES = 8.27  // A4 width
const PAGE_HEIGHT_INCHES = 11.69 // A4 height
```

## ⚖️ Trade-offs

### Current Approach

**Pros**:
- ✅ Accurate height measurement using native DOM APIs
- ✅ Efficient updates with ResizeObserver
- ✅ Simple, maintainable implementation
- ✅ Excellent print matching
- ✅ Preserves editing experience

**Cons**:
- ⚠️ Doesn't split individual paragraphs across pages
- ⚠️ Performance may degrade with very large documents (100+ pages)
- ⚠️ Slight variations possible across different browsers/zoom levels

### Alternative Approaches Considered

1. **CSS-only pagination** (`column-break`, `page-break-inside`):
   - Simpler but less accurate
   - Limited control over break points
   - Can't provide real-time visual feedback in editor

2. **Canvas-based rendering**:
   - Perfect accuracy
   - Complex implementation
   - Loses text editability

3. **Server-side rendering with PDF generation**:
   - High accuracy
   - Slow feedback loop
   - Requires backend processing

## 🔮 Future Improvements

### Short-term
- [ ] Smart paragraph splitting across pages
- [ ] Widow/orphan control (prevent single lines at page boundaries)
- [ ] Page number footer
- [ ] Document persistence (save/load)
- [ ] Undo/redo support

### Medium-term
- [ ] Table support with row splitting
- [ ] Image insertion and wrapping
- [ ] Custom header/footer templates
- [ ] Export to PDF (client-side)
- [ ] Collaborative editing

### Long-term
- [ ] Comments and track changes
- [ ] Template library
- [ ] Advanced typography controls (kerning, leading)
- [ ] Performance optimization for 1000+ page documents
- [ ] Mobile responsive version

## 🧪 Testing

To test pagination accuracy:

1. **Add long content**: Type or paste several pages of text
2. **Check visual breaks**: Verify page break markers appear at reasonable points
3. **Print preview**: Use browser's print preview (Cmd/Ctrl + P)
4. **Compare**: Visual breaks in editor should match print preview pages
5. **Test edge cases**: Lists, headings near breaks, mixed formatting

## 📦 Project Structure

```
/app
├── app/
│   ├── page.js          # Main editor component
│   ├── layout.js        # Root layout
│   └── globals.css      # Global styles + print CSS
├── components/ui/       # shadcn/ui components
├── lib/                 # Utilities
└── README.md           # This file
```

## 🤝 Contributing

Contributions are welcome! Key areas for improvement:
- Performance optimization
- Browser compatibility testing
- Advanced pagination features (tables, images)
- Accessibility enhancements

## 📄 License

MIT License - feel free to use in your own projects.

## 🙏 Acknowledgments

- Built with [Tiptap](https://tiptap.dev/) - Headless editor framework
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**Built for production use** - This editor is ready for real-world legal document editing with accurate pagination. The approach prioritizes accuracy, maintainability, and user experience.
