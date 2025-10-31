import './globals.css'

export const metadata = {
  title: 'Detroit Impact Hub - Building Better Communities',
  description: 'Self-evolving knowledge system for community impact',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
