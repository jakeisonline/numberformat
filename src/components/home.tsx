import NumbersWrapper from "@/components/cards/cards-wrapper"
import CurrenciesCard from "@/components/cards/currencies"
import DatesCard from "@/components/cards/dates"
import MeasuresCard from "@/components/cards/measures"
import NumbersCard from "@/components/cards/numbers"
import TimesCard from "@/components/cards/times"
import Hero from "@/components/hero"
import LocaleSelector from "@/components/locale-selector"
import ThemeToggle from "@/components/theme-toggle"
import SelectedLocaleContextProvider from "@/contexts/selected-locale-context-provider"
import { TLocale } from "@/lib/types"

type HomeProps = {
  locale?: TLocale
}

export default function Home({ locale }: HomeProps) {
  return (
    <>
      <SelectedLocaleContextProvider locale={locale}>
        <main className="mx-auto max-w-screen px-2 py-2 md:px-6 md:py-4 lg:max-w-6xl lg:py-6">
          <ThemeToggle />
          <Hero />
          <LocaleSelector />
          <NumbersWrapper>
            <NumbersCard />
            <DatesCard />
            <TimesCard />
            <CurrenciesCard />
            <MeasuresCard />
          </NumbersWrapper>
        </main>
      </SelectedLocaleContextProvider>
    </>
  )
}
