import { useCallback, useEffect, useRef, useState } from 'react'
import ImageSlot from '../../components/ImageSlot/ImageSlot'
import type { Project } from '../../data/projects'
import './ProjectCard.css'

export default function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const cardButtonRef = useRef<HTMLButtonElement>(null)
  const { id, title, summary, tags, images, liveUrl, codeUrl } = project

  const scrollToImage = useCallback((index: number) => {
    const track = trackRef.current
    if (!track || images.length === 0) return

    const nextIndex = (index + images.length) % images.length
    track.scrollTo({ left: nextIndex * track.clientWidth, behavior: 'smooth' })
    setActive(nextIndex)
  }, [images.length])

  useEffect(() => {
    if (!isExpanded) return

    const cardButton = cardButtonRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      cardButton?.focus()
    }
  }, [isExpanded])

  useEffect(() => {
    if (!isExpanded) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsExpanded(false)
      if (event.key === 'ArrowRight') scrollToImage(active + 1)
      if (event.key === 'ArrowLeft') scrollToImage(active - 1)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isExpanded, active, scrollToImage])

  function handleTrackScroll() {
    const track = trackRef.current
    if (track && track.clientWidth > 0) {
      setActive(Math.round(track.scrollLeft / track.clientWidth))
    }
  }

  function openViewer() {
    setActive(0)
    setIsExpanded(true)
  }

  return (
    <article className="project">
      <div className="project__gallery">
        <button
          ref={cardButtonRef}
          className="project__main"
          type="button"
          aria-label={`Expand ${title} image gallery`}
          aria-haspopup="dialog"
          aria-expanded={isExpanded}
          onClick={openViewer}
        >
          <ImageSlot
            src={images[0] ?? ''}
            alt={`${title}, screenshot 1`}
            hint={`public/${id}-1.png`}
          />
          {images.length > 1 && (
            <span className="project__open-label">View gallery <span aria-hidden="true">↗</span></span>
          )}
        </button>
      </div>

      <div className="project__info">
        <h3>{title}</h3>
        <p>{summary}</p>
        <ul className="project__tags">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {(liveUrl || codeUrl) && (
          <div className="project__links">
            {liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer">Live site</a>}
            {codeUrl && <a href={codeUrl} target="_blank" rel="noreferrer">Source code</a>}
          </div>
        )}
      </div>

      {isExpanded && (
        <div
          className="project__backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsExpanded(false)
          }}
        >
          <section
            className="project__viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image gallery`}
          >
            <header className="project__viewer-header">
              <div>
                <h3>{title}</h3>
                <p>{String(active + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {String(images.length).padStart(2, '0')}</p>
              </div>
              <button
                ref={closeButtonRef}
                className="project__close"
                type="button"
                onClick={() => setIsExpanded(false)}
              >
                Close <span aria-hidden="true">×</span>
              </button>
            </header>

            <div className="project__viewer-content">
              {images.length > 1 && (
                <button
                  className="project__nav project__nav--previous"
                  type="button"
                  aria-label="Previous image"
                  onClick={() => scrollToImage(active - 1)}
                >
                  ←
                </button>
              )}
              <div
                className="project__track"
                ref={trackRef}
                onScroll={handleTrackScroll}
                tabIndex={0}
                aria-label="Scroll horizontally to browse project images"
              >
                {images.map((src, index) => (
                  <figure className="project__slide" key={`${src}-${index}`}>
                    <ImageSlot
                      src={src}
                      alt={`${title}, screenshot ${index + 1}`}
                      hint={`public/${id}-${index + 1}.png`}
                    />
                  </figure>
                ))}
              </div>
              {images.length > 1 && (
                <button
                  className="project__nav project__nav--next"
                  type="button"
                  aria-label="Next image"
                  onClick={() => scrollToImage(active + 1)}
                >
                  →
                </button>
              )}
            </div>
            <p className="project__viewer-hint">Swipe or scroll to explore</p>
          </section>
        </div>
      )}
    </article>
  )
}
