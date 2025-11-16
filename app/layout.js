import './globals.css'

export const metadata = {
  title: 'Car Data Management',
  description: 'Aplikasi CRUD untuk data mobil',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}