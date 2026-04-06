import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Signal",
  description: "Real-time intelligence layer for the global economy",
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
