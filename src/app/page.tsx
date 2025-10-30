import Link from "next/link"

export default function Page() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <Link href="/todos" className="inline-block bg-black text-white px-3 py-1 rounded">Go to Todos</Link>
    </div>
  )
}