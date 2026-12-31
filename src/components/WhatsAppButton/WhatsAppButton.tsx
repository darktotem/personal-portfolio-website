import { whatsappHref } from '../../data/profile'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  if (!whatsappHref) return null

  return (
    <a
      className="whatsapp-button"
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Victor on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.5A12.2 12.2 0 0 0 5.5 22l-1.7 6 6.2-1.6A12.2 12.2 0 1 0 16 3.5Z" />
        <path d="M12.2 10.3c-.4-.9-.8-.9-1.1-.9h-.9c-.3 0-.8.1-1.2.6-.4.4-1.5 1.5-1.5 3.6s1.5 4.1 1.7 4.4c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.1 2.6-1.1 2.9-2.1.4-1 .4-1.8.3-2-.1-.2-.4-.3-.9-.6-.5-.2-2.6-1.3-3-1.4-.4-.2-.7-.2-1 .2-.3.5-1.1 1.4-1.4 1.7-.3.3-.5.4-1 .1-.5-.2-1.9-.7-3.6-2.2-1.3-1.1-2.2-2.6-2.5-3.1-.3-.5 0-.7.2-.9l.7-.8c.2-.3.3-.5.5-.8.1-.3 0-.6 0-.8-.1-.2-.9-2.3-1.3-3.1Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
