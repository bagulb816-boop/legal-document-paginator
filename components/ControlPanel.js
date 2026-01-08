'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FileText, Printer, Download, Save } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

/**
 * Control Panel Component
 * 
 * Provides document controls including:
 * - Document title editing
 * - Page count display
 * - Export to PDF
 * - Print functionality
 * - Save document
 */

export default function ControlPanel({ 
  documentTitle, 
  onTitleChange, 
  pageCount,
  onExportPDF,
  onPrint,
  onSave 
}) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm print:hidden">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Top Row: Title and Actions */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 flex-1">
            <FileText className="w-5 h-5 text-blue-600" />
            <Input
              value={documentTitle}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Untitled Document"
              className="max-w-md font-semibold text-lg border-none shadow-none focus-visible:ring-0 px-2"
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Page Count Display */}
            <div className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-sm font-medium">
              {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* Action Buttons */}
            <Button
              onClick={onSave}
              variant="ghost"
              size="sm"
              className="gap-2"
            >
              <Save className="w-4 h-4" />
              Save
            </Button>

            <Button
              onClick={onExportPDF}
              variant="ghost"
              size="sm"
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              Export PDF
            </Button>

            <Button
              onClick={onPrint}
              variant="default"
              size="sm"
              className="gap-2"
            >
              <Printer className="w-4 h-4" />
              Print
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
