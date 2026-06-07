import { useState, useEffect, useRef } from 'react'
import { 
  RiDownloadLine, 
  RiFullscreenLine, 
  RiFullscreenExitLine, 
  RiZoomInLine, 
  RiZoomOutLine, 
  RiRestartLine, 
  RiExternalLinkLine,
  RiLoader5Line,
  RiFilePdfLine
} from 'react-icons/ri'

export default function CVViewer({ className = '' }) {
  const [isLoading, setIsLoading] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [zoom, setZoom] = useState(100)
  const viewerRef = useRef(null)
  
  const cvPath = '/resume.pdf'

  // Disable page scroll when fullscreen is active
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isFullscreen])

  // Handle Escape key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFullscreen])

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 10, 150))
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 10, 50))
  const handleZoomReset = () => setZoom(100)

  // Sub-component for Controls
  const RenderControls = ({ isModal = false }) => (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b border-glass-border bg-black/40 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse-dot" />
        <span className="font-mono text-xs text-slate tracking-wider uppercase">Interactive PDF Viewer</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Zoom Controls (only sensible in custom layouts, but nice for visual reference) */}
        <div className="hidden sm:flex items-center border border-glass-border rounded-lg bg-black/20 p-0.5">
          <button 
            onClick={handleZoomOut} 
            className="p-1.5 hover:text-secondary text-slate transition-colors" 
            title="Zoom Out"
            data-cursor
          >
            <RiZoomOutLine size={16} />
          </button>
          <span className="px-2 text-xs font-mono text-slate min-w-[3.5rem] text-center">
            {zoom}%
          </span>
          <button 
            onClick={handleZoomIn} 
            className="p-1.5 hover:text-secondary text-slate transition-colors" 
            title="Zoom In"
            data-cursor
          >
            <RiZoomInLine size={16} />
          </button>
          <button 
            onClick={handleZoomReset} 
            className="p-1.5 hover:text-secondary text-slate transition-colors border-l border-glass-border/30 ml-0.5" 
            title="Reset Zoom"
            data-cursor
          >
            <RiRestartLine size={14} />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          {/* External Link */}
          <a
            href={cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 border border-glass-border rounded-lg hover:border-secondary hover:text-secondary text-slate transition-all duration-300 bg-black/20"
            title="Open in new tab"
            data-cursor
          >
            <RiExternalLinkLine size={16} />
          </a>

          {/* Fullscreen Button */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 border border-glass-border rounded-lg hover:border-secondary hover:text-secondary text-slate transition-all duration-300 bg-black/20"
            title={isFullscreen ? "Exit Fullscreen" : "View Fullscreen"}
            data-cursor
          >
            {isFullscreen ? <RiFullscreenExitLine size={16} /> : <RiFullscreenLine size={16} />}
          </button>

          {/* Download Button */}
          <a
            href={cvPath}
            download="Offiong_Godswill_Maurice_Resume.pdf"
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-light text-cream font-medium text-xs tracking-wider uppercase rounded-lg transition-all duration-300"
            data-cursor
          >
            <RiDownloadLine size={14} />
            <span className="hidden xs:inline">Download</span>
          </a>
        </div>
      </div>
    </div>
  )

  const iframeSrc = `${cvPath}#toolbar=0&navpanes=0&scrollbar=1&zoom=${zoom}`

  return (
    <div className={`w-full ${className}`}>
      {/* Standard Inline View */}
      <div 
        ref={viewerRef}
        className="w-full bg-black/30 rounded-xl overflow-hidden border border-glass-border flex flex-col relative"
        style={{ height: '75vh', minHeight: '550px' }}
      >
        {/* Controls bar */}
        <RenderControls isModal={false} />

        {/* PDF Viewport Container */}
        <div className="flex-1 w-full bg-[#181818] relative overflow-hidden flex items-center justify-center">
          {/* Loading Pulse Skeleton */}
          {isLoading && (
            <div className="absolute inset-0 bg-[#121212]/90 flex items-center justify-center z-10 animate-fade-in">
              <div className="text-center flex flex-col items-center">
                <RiLoader5Line className="animate-spin text-secondary mb-4" size={40} />
                <p className="text-slate text-sm font-mono tracking-widest uppercase">Rendering Document...</p>
              </div>
            </div>
          )}

          {/* PDF Native Render via Iframe / Embed */}
          <div 
            className="w-full h-full transition-transform duration-300 ease-out"
            style={{ 
              transform: `scale(${zoom / 100})`, 
              transformOrigin: 'top center',
              height: `${100 / (zoom / 100)}%`,
              width: `${100 / (zoom / 100)}%`
            }}
          >
            <iframe
              src={iframeSrc}
              title="Curriculum Vitae"
              className="w-full h-full border-0"
              onLoad={() => setIsLoading(false)}
              loading="lazy"
            />
          </div>

          {/* Custom Dark Theme scrollbars wrapper overlay helper for mobile */}
          <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm border border-glass-border p-4 rounded-xl flex items-center justify-between gap-4 md:hidden z-10">
            <div className="flex items-center gap-2.5">
              <RiFilePdfLine className="text-secondary" size={20} />
              <div className="text-left">
                <p className="text-cream text-xs font-medium">Offiong Godswill Maurice CV</p>
                <p className="text-slate text-[10px]">Scroll inside viewer or download PDF</p>
              </div>
            </div>
            <a 
              href={cvPath} 
              download 
              className="px-3 py-1.5 bg-secondary text-dark text-[10px] font-mono tracking-widest uppercase font-bold rounded"
              data-cursor
            >
              Get PDF
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Overlay Modal (Portal-style) */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[999] bg-[#0a0a0a] flex flex-col animate-fade-in">
          {/* Header Controls Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-glass-border bg-black/60 backdrop-blur-lg">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl text-cream font-light">
                Mixzy — <em className="italic text-secondary">Curriculum Vitae</em>
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Zoom controls */}
              <div className="flex items-center border border-glass-border rounded-lg bg-black/40 p-0.5">
                <button onClick={handleZoomOut} className="p-1.5 hover:text-secondary text-slate transition-colors" data-cursor>
                  <RiZoomOutLine size={16} />
                </button>
                <span className="px-2 text-xs font-mono text-slate min-w-[3.5rem] text-center">{zoom}%</span>
                <button onClick={handleZoomIn} className="p-1.5 hover:text-secondary text-slate transition-colors" data-cursor>
                  <RiZoomInLine size={16} />
                </button>
              </div>

              {/* Action Buttons */}
              <a
                href={cvPath}
                download="Offiong_Godswill_Maurice_Resume.pdf"
                className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-light text-cream font-medium text-xs tracking-wider uppercase rounded-lg transition-all"
                data-cursor
              >
                <RiDownloadLine size={14} />
                <span>Download</span>
              </a>

              <button
                onClick={() => setIsFullscreen(false)}
                className="p-2 border border-glass-border rounded-lg hover:border-secondary hover:text-secondary text-slate transition-all bg-black/40"
                title="Exit Fullscreen"
                data-cursor
              >
                <RiFullscreenExitLine size={16} />
              </button>
            </div>
          </div>

          {/* Document Content View */}
          <div className="flex-1 w-full bg-[#141414] overflow-auto flex items-center justify-center p-4 relative">
            <div 
              className="w-full max-w-5xl h-full relative flex items-center justify-center rounded-xl overflow-hidden border border-glass-border transition-transform duration-300"
              style={{ 
                transform: `scale(${zoom / 100})`, 
                transformOrigin: 'top center',
                height: `${100 / (zoom / 100)}%`,
                width: `${100 / (zoom / 100)}%`
              }}
            >
              <iframe
                src={iframeSrc}
                title="CV - Fullscreen"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
