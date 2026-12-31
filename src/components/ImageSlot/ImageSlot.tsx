import './ImageSlot.css'

interface Props {
  src: string
  alt: string
  hint: string
  className?: string
}

/** Shows your image, or a labelled placeholder until you add one. */
export default function ImageSlot({ src, alt, hint, className = '' }: Props) {
  if (src) return <img className={`image-slot ${className}`} src={src} alt={alt} />

  return (
    <div className={`image-slot image-slot--empty ${className}`}>
      <span>{hint}</span>
    </div>
  )
}
