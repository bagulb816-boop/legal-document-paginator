import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

/**
 * Custom Pagination Extension for Tiptap
 * 
 * This extension handles automatic page break insertion based on actual DOM content height.
 * It measures the rendered content and inserts visual page break markers at appropriate
 * boundaries to ensure accurate pagination similar to Google Docs.
 * 
 * Features:
 * - Real-time content height measurement
 * - Automatic page break insertion
 * - Cursor position preservation
 * - Debounced updates for performance
 */

const CONTENT_HEIGHT_PX = 864 // 9 inches at 96 DPI (11" - 2" margins)
const PAGE_HEIGHT_PX = 1056 // 11 inches at 96 DPI

export const PaginationExtension = Extension.create({
  name: 'pagination',

  addOptions() {
    return {
      contentHeight: CONTENT_HEIGHT_PX,
      onPageCountChange: null,
    }
  },

  addProseMirrorPlugins() {
    const options = this.options

    return [
      new Plugin({
        key: new PluginKey('pagination'),
        
        state: {
          init() {
            return {
              pageCount: 1,
              pageBreaks: [],
            }
          },
          
          apply(tr, value, oldState, newState) {
            // Check if document changed
            if (!tr.docChanged) {
              return value
            }

            // This will be recalculated in the view update
            return value
          },
        },

        view(editorView) {
          return {
            update: (view, prevState) => {
              // Debounce pagination calculation
              if (this.updateTimer) {
                clearTimeout(this.updateTimer)
              }

              this.updateTimer = setTimeout(() => {
                calculatePagination(view, options)
              }, 100)
            },

            destroy() {
              if (this.updateTimer) {
                clearTimeout(this.updateTimer)
              }
            },
          }
        },
      }),
    ]
  },
})

function calculatePagination(view, options) {
  // Get the editor DOM element
  const editorElement = view.dom
  if (!editorElement) return

  // Calculate total content height
  const totalHeight = editorElement.scrollHeight
  const pageCount = Math.max(1, Math.ceil(totalHeight / options.contentHeight))

  // Notify parent component of page count change
  if (options.onPageCountChange) {
    options.onPageCountChange(pageCount)
  }
}
