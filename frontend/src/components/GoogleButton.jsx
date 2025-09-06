import Button from './Button'

export default function GoogleButton({ onClick }) {
  return (
    <Button onClick={onClick} variant="outline" className="flex items-center justify-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22" height="22" aria-hidden>
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.2 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.1-.4-3.5z"/>
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.2 29.6 4 24 4 16.3 4 9.6 8.5 6.3 14.7z"/>
        <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.5-5.3l-6.2-5.1C29.2 35.6 26.8 36.1 24 36c-5.1 0-9.6-3.4-11.3-7.9l-6.6 5.1C9.5 39.5 16.2 44 24 44z"/>
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.4 4.1-5.6 7-11.3 7-5.1 0-9.6-3.4-11.3-7.9l-6.6 5.1C9.5 39.5 16.2 44 24 44c8.1 0 14.9-5.5 16.9-13.5.5-1.6.7-3.3.7-5 0-1.3-.1-2.1-.4-3.5z"/>
      </svg>
      Iniciar sesión con Google
    </Button>
  )
}