import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reveal — De la reunión al trabajo, en segundos',
  description: 'Reveal escucha tus reuniones, detecta decisiones y genera proyectos estructurados automáticamente.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* Satoshi no está en next/font/google — se carga igual que en el HTML original */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
