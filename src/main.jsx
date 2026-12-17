import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { slides } from './content.js'
import { slideContent } from './SlideContent.jsx'
import './styles.css'

const lastIndex = slides.length - 1

function Presentation() {
  const [index, setIndex] = useState(0)
  const [showNotes, setShowNotes] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [notice, setNotice] = useState('')
  const app = useRef(null)
  const slide = slides[index]
  const Content = slideContent[index]

  function move(delta) {
    setIndex((current) => Math.max(0, Math.min(current + delta, lastIndex)))
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await app.current.requestFullscreen()
      setNotice('')
    } catch {
      setNotice('Fullscreen is unavailable here. Use the browser’s fullscreen control.')
    }
  }

  useEffect(() => {
    const handleFullscreen = () => setFullscreen(Boolean(document.fullscreenElement))
    const handleKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented || app.current?.querySelector('dialog[open]')) return

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          move(1)
          break
        case 'ArrowLeft':
        case 'PageUp':
          move(-1)
          break
        case 'Home':
          setIndex(0)
          break
        case 'End':
          setIndex(lastIndex)
          break
        default:
          return
      }
      event.preventDefault()
    }
    document.addEventListener('fullscreenchange', handleFullscreen)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreen)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <div ref={app} className="viewer">
      <header className="viewer-header flex items-center justify-between gap-4">
        <p className="viewer-company">Gangadeep Industries</p>
        <p className="viewer-kicker">Kaizen Project Presentation</p>
      </header>
      <main className={`view-body ${showNotes ? 'with-notes' : ''}`}>
        <div className="stage">
          <article className={`slide ${index === 0 || slide.section === 'Reimbursement approval' ? 'slide-dark' : ''}`} aria-label={`${index + 1} of ${slides.length}. ${slide.section}`}>
            <div className="slide-inner"><Content /></div>
            <footer className="slide-footer flex items-center justify-between">
              <span>Gangadeep Industries</span><span>Facing Rivert · Exedy</span>
            </footer>
          </article>
        </div>
        {showNotes && (
          <aside id="speaker-notes" className="notes" aria-label="Speaker notes">
            <div className="flex items-center justify-between gap-2"><h2>Speaker notes</h2><span>{slide.time}</span></div>
            <h3>{slide.section}</h3>
            <p>{slide.notes}</p>
          </aside>
        )}
      </main>
      <footer className="viewer-controls">
        <nav className="controls-row flex flex-wrap items-center justify-between" aria-label="Presentation controls">
          <div className="control-group flex items-center">
            <button type="button" onClick={() => move(-1)} disabled={index === 0}>← Previous</button>
            <span className="slide-count" aria-live="polite">{index + 1} / {slides.length}</span>
            <button type="button" onClick={() => move(1)} disabled={index === lastIndex}>Next →</button>
          </div>
          <div className="control-group flex items-center">
            <button type="button" aria-pressed={showNotes} aria-controls={showNotes ? 'speaker-notes' : undefined} onClick={() => setShowNotes((shown) => !shown)}>Notes</button>
            <button type="button" aria-pressed={fullscreen} onClick={toggleFullscreen}>{fullscreen ? 'Exit fullscreen' : 'Fullscreen'}</button>
          </div>
        </nav>
        {notice && <p className="viewer-notice" role="status">{notice}</p>}
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Presentation />)
