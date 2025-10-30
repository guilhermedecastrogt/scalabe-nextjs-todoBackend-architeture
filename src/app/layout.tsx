import Link from "next/link"
import "../styles/globals.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <header className="border-b">
          <div className="max-w-2xl mx-auto flex items-center gap-4 p-4">
            <Link href="/" className="font-medium">Home</Link>
            <Link href="/todos" className="font-medium">Todos</Link>
          </div>
        </header>
        <main className="max-w-2xl mx-auto p-4">{children}</main>
      </body>
    </html>
  )
}