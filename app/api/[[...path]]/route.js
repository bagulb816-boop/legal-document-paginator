import { NextResponse } from 'next/server'

// Health check endpoint
export async function GET(request) {
  const url = new URL(request.url)
  const path = url.pathname

  if (path === '/api/health') {
    return NextResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Legal Document Editor API'
    })
  }

  return NextResponse.json(
    { error: 'Endpoint not found' },
    { status: 404 }
  )
}

export async function POST(request) {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501 }
  )
}
