import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Association Reference Apps", description: "Supply chain professional certification." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
