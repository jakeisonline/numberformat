"use client"

import { createContext, useState } from "react"
import { getBrowserLocale } from "@/lib/browser-locale"
import { DEFAULT_LOCALE, LOCALES } from "@/lib/const"
import { TSelectedLocaleContextType, TLocale } from "@/lib/types"
import { getLocaleByValue } from "@/lib/utils"

export const SelectedLocaleContext = createContext<TSelectedLocaleContextType>({
  selectedLocale: DEFAULT_LOCALE,
  browserLocale: undefined,
  handleSelectedLocaleChange: () => {},
  randomizeSelectedLocale: () => {},
  resetSelectedLocale: () => {},
})

type SelectedLocaleContextProviderProps = {
  locale?: TLocale | undefined
  children: React.ReactNode
}

export default function SelectedLocaleContextProvider({ locale, children }: SelectedLocaleContextProviderProps) {
  const [selectedLocale, setSelectedLocale] = useState<TLocale>(getLocaleByValue(locale?.value ?? ""))
  const browserLocale = getBrowserLocale()

  const handleSelectedLocaleChange = (localeKey: string) => {
    const selectedLocale = getLocaleByValue(localeKey)
    const currentLocale = locale

    if (!selectedLocale) throw new Error(`Invalid locale value: ${localeKey}`)

    if (selectedLocale.value !== currentLocale?.value) {
      window.history.pushState(null, "", `/${selectedLocale.value.toLowerCase()}`)
    } else {
      window.history.pushState(null, "", "/")
    }

    setSelectedLocale(selectedLocale)
  }

  const randomizeSelectedLocale = () => {
    const randomLocale = LOCALES[Math.floor(Math.random() * LOCALES.length)]
    handleSelectedLocaleChange(randomLocale.value)
  }

  const resetSelectedLocale = () => {
    handleSelectedLocaleChange(locale?.value ?? "")
  }

  return (
    <SelectedLocaleContext.Provider
      value={{
        selectedLocale,
        browserLocale,
        handleSelectedLocaleChange,
        randomizeSelectedLocale,
        resetSelectedLocale,
      }}
    >
      {children}
    </SelectedLocaleContext.Provider>
  )
}
