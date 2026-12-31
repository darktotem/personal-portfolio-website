import { socials } from '../../data/socials'
import './SocialLink.css'

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`social-links ${className}`}>
      {socials.map(({ label, url }) => (
        <li key={label}>
          {url ? (
            <a href={url} target="_blank" rel="noreferrer">{label}</a>
          ) : (
            <span title="Link coming soon">{label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
