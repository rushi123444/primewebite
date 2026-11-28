const P = {
  cut: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 7.5 20 17M8.5 16.5 20 7',
  reel: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 8h18M8 3l3 5M14 3l3 5M10 11.500v6l5-3z',
  cap: 'M2 9l10-5 10 5-10 5zM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6',
  chat: 'M4 4h16v12H9l-5 4zM8 9h8M8 12h5',
  thumb: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.500 9h.01',
  pen: 'M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3',
  plan: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h3M13 17h3',
  send: 'M21 3 3 10.500l7 3 3 7zM10 13.500 21 3',
}

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.3a8.700 8.700 0 1 1 3.2 3.1z" />
      <path d="M8.800 8c.3 3.800 3.400 6.900 7.200 7.200l.8-1.800-2.4-1.2-1 1c-1.400-.6-2.4-1.600-3-3l1-1L10.200 7z" />
    </svg>
  )
}
