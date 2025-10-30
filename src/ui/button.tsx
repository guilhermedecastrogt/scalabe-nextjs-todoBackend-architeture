import { ButtonHTMLAttributes } from "react"

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "danger"
}

export default function Button({ variant = "default", className, ...props }: Props) {
  const base = "px-3 py-1 rounded text-sm"
  const styles = variant === "default" ? "bg-black text-white" : variant === "ghost" ? "bg-transparent text-black border border-gray-300" : "bg-red-600 text-white"
  const cn = className ? base + " " + styles + " " + className : base + " " + styles
  return <button {...props} className={cn} />
}