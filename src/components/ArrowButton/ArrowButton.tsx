import './ArrowButton.css'

interface Props {
  label: string
  href?: string
  type?: 'submit'
  tone?: 'butter' | 'maroon'
  disabled?: boolean
}

export default function ArrowButton({ label, href, type, tone = 'butter', disabled }: Props) {
  const className = `arrow-button arrow-button--${tone}`
  const content = (
    <>
      <span className="arrow-button__circle" aria-hidden="true">→</span>
      <span className="arrow-button__pill">{label}</span>
    </>
  )

  return type ? (
    <button className={className} type={type} disabled={disabled}>{content}</button>
  ) : (
    <a className={className} href={href}>{content}</a>
  )
}
