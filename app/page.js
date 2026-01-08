'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { Bold, Italic, List, ListOrdered, Heading1, Heading2, Printer, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useEffect, useState, useRef } from 'react'

// Custom Page Break Node
const PageBreak = {
  name: 'pageBreak',
  group: 'block',
  parseHTML() {
    return [{ tag: 'div[data-page-break]' }]
  },
  renderHTML() {
    return ['div', { 'data-page-break': 'true', class: 'page-break' }, 0]
  },
}

// Page dimensions in pixels at 96 DPI
const PAGE_WIDTH_INCHES = 8.5
const PAGE_HEIGHT_INCHES = 11
const MARGIN_INCHES = 1
const DPI = 96

const PAGE_WIDTH_PX = PAGE_WIDTH_INCHES * DPI // 816px
const PAGE_HEIGHT_PX = PAGE_HEIGHT_INCHES * DPI // 1056px
const CONTENT_WIDTH_PX = (PAGE_WIDTH_INCHES - 2 * MARGIN_INCHES) * DPI // 624px
const CONTENT_HEIGHT_PX = (PAGE_HEIGHT_INCHES - 2 * MARGIN_INCHES) * DPI // 864px
const MARGIN_PX = MARGIN_INCHES * DPI // 96px

export default function LegalDocumentEditor() {
  const [pageCount, setPageCount] = useState(1)
  const editorRef = useRef(null)
  const contentRef = useRef(null)

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    immediatelyRender: false,
    content: `
      <h1>Legal Document Editor</h1>
      <p>This is a professional legal document editor with real-time pagination that matches print output exactly.</p>
      <h2>Key Features</h2>
      <ul>
        <li>US Letter size (8.5" × 11")</li>
        <li>1-inch margins on all sides</li>
        <li>Real-time pagination updates</li>
        <li>Print output matches editor layout</li>
      </ul>
      <h2>Sample Content</h2>
      <p>This editor uses Tiptap for rich text editing with custom pagination logic. As you type, the pagination dynamically updates to reflect page breaks.</p>
      <p>The pagination engine measures the cumulative height of content blocks and inserts visual page separators at appropriate boundaries to ensure accurate representation.</p>
      <h2>Supported Formatting</h2>
      <ul>
        <li><strong>Bold text</strong></li>
        <li><em>Italic text</em></li>
        <li><u>Underlined text</u></li>
        <li>Bulleted lists</li>
        <li>Numbered lists</li>
      </ul>
      <ol>
        <li>First numbered item</li>
        <li>Second numbered item</li>
        <li>Third numbered item</li>
      </ol>
      <h2>How It Works</h2>
      <p>The editor calculates the height of content in real-time and displays page boundaries based on US Letter dimensions. Each page shows exactly what will be printed.</p>
      <p>Try adding more content to see pagination in action. The page counter at the top will update automatically as you type.</p>
    `,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none',
      },
    },
  })

  // Calculate pagination based on content height
  useEffect(() => {
    if (!contentRef.current || !editor) return

    const calculatePages = () => {
      const contentElement = contentRef.current
      if (!contentElement) return

      // Get the editor content wrapper (ProseMirror)
      const proseMirror = contentElement.querySelector('.ProseMirror')
      if (!proseMirror) return

      // Calculate total content height
      const totalHeight = proseMirror.scrollHeight
      
      // Calculate number of pages based on content height
      const pages = Math.max(1, Math.ceil(totalHeight / CONTENT_HEIGHT_PX))
      
      setPageCount(pages)
    }

    // Debounce function to avoid too many calculations
    let timeoutId
    const debouncedCalculate = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(calculatePages, 100)
    }

    // Listen to editor updates
    const handleUpdate = () => {
      debouncedCalculate()
    }

    if (editor) {
      editor.on('update', handleUpdate)
      editor.on('create', handleUpdate)
    }

    // Use ResizeObserver for efficient updates
    const resizeObserver = new ResizeObserver(() => {
      debouncedCalculate()
    })

    if (contentRef.current) {
      resizeObserver.observe(contentRef.current)
    }

    // Initial calculation with delay to ensure content is rendered
    setTimeout(calculatePages, 500)

    return () => {
      if (editor) {
        editor.off('update', handleUpdate)
        editor.off('create', handleUpdate)
      }
      resizeObserver.disconnect()
      clearTimeout(timeoutId)
    }
  }, [editor])

  const handlePrint = () => {
    window.print()
  }

  if (!editor) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-semibold text-gray-800">Legal Document Editor</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                Page <span className="font-semibold">{pageCount}</span> {pageCount > 1 ? 'pages' : 'page'}
              </div>
              <Button onClick={handlePrint} variant="outline" size="sm">
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
            </div>
          </div>

          {/* Formatting Toolbar */}
          <div className="flex items-center gap-1 flex-wrap">
            <Button
              onClick={() => editor.chain().focus().toggleBold().run()}
              variant={editor.isActive('bold') ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
            >
              <Bold className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              variant={editor.isActive('italic') ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
            >
              <Italic className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              variant={editor.isActive('underline') ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
            >
              <span className="text-sm font-semibold">U</span>
            </Button>

            <Separator orientation="vertical" className="h-6 mx-1" />

            <Button
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              variant={editor.isActive('heading', { level: 1 }) ? 'default' : 'ghost'}
              size="sm"
              className="h-8 px-2"
            >
              <Heading1 className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              variant={editor.isActive('heading', { level: 2 }) ? 'default' : 'ghost'}
              size="sm"
              className="h-8 px-2"
            >
              <Heading2 className="w-4 h-4" />
            </Button>

            <Separator orientation="vertical" className="h-6 mx-1" />

            <Button
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              variant={editor.isActive('bulletList') ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              variant={editor.isActive('orderedList') ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
            >
              <ListOrdered className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Area */}
      <div className="py-8 bg-gray-100 min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
          {/* Render separate pages with gaps */}
          <div 
            ref={editorRef}
            className="editor-pages-wrapper"
            style={{
              width: `${PAGE_WIDTH_PX}px`,
              margin: '0 auto',
            }}
          >
            {Array.from({ length: pageCount }, (_, pageIndex) => (
              <div
                key={pageIndex}
                className="page-container mb-8"
                style={{
                  width: `${PAGE_WIDTH_PX}px`,
                  height: `${PAGE_HEIGHT_PX}px`,
                  backgroundColor: 'white',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Page number badge */}
                <div 
                  className="absolute top-2 right-2 bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs font-semibold print:hidden z-50"
                >
                  Page {pageIndex + 1}
                </div>
                
                {/* Page content with clipping */}
                <div
                  style={{
                    padding: `${MARGIN_PX}px`,
                    height: `${PAGE_HEIGHT_PX}px`,
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  {/* Only render editor in first page, for others show clipped content */}
                  {pageIndex === 0 ? (
                    <div 
                      ref={contentRef}
                      className="editor-content-wrapper"
                      style={{
                        width: `${CONTENT_WIDTH_PX}px`,
                        height: `${CONTENT_HEIGHT_PX}px`,
                        overflow: 'visible',
                      }}
                    >
                      <EditorContent editor={editor} />
                    </div>
                  ) : (
                    <div
                      className="page-content-continuation"
                      style={{
                        width: `${CONTENT_WIDTH_PX}px`,
                        height: `${CONTENT_HEIGHT_PX}px`,
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      {/* Clone of editor content, shifted up to show continuation */}
                      <div
                        style={{
                          position: 'absolute',
                          top: `-${pageIndex * CONTENT_HEIGHT_PX}px`,
                          left: 0,
                          width: `${CONTENT_WIDTH_PX}px`,
                          pointerEvents: 'none',
                        }}
                        dangerouslySetInnerHTML={{
                          __html: editor?.getHTML() || ''
                        }}
                        className="prose prose-sm"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
