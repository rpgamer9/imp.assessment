import './globals.css'

export const metadata = {
  title: 'IMP Blog',
  description: 'Simple blog application built with Next.js, Laravel, and Django',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-base-200">
        {children}
      </body>
    </html>
  )
}