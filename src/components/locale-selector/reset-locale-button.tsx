"use client"

import { Button } from "@/components/ui/button"
import useSelectedLocaleContext from "../../hooks/use-selected-locale-context"

export default function ResetLocaleButton() {
  const { browserLocale, resetSelectedLocale } = useSelectedLocaleContext()

  if (!browserLocale) return null

  const handleClick = () => {
    resetSelectedLocale()
  }

  return (
    <Button
      aria-label={`Reset to your browser locale: ${browserLocale}`}
      variant="link"
      className="text-md hover:text-blue dark:hover:text-blue h-auto p-0 text-black/60 underline decoration-dotted dark:text-white/60"
      onClick={handleClick}
    >
      Reset to your browser locale ({browserLocale})
    </Button>
  )
}
