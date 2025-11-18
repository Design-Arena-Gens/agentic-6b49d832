export const metadata = {
  title: 'Tic Tac Toe',
  description: 'Play Tic Tac Toe game',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
