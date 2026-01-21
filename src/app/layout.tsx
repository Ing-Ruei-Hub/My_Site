// src/app/layout.tsx
import "@/app/globals.css"
import { ReactNode } from "react"
import { Navbar } from "@/components/layout/navbar"
import { ThemeProvider } from "@/components/theme-provider"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="container mx-auto px-4 py-10">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
