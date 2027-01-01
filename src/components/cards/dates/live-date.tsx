"use client"

import PartDecorator from "@/components/part-decorator"
import { Skeleton } from "@/components/ui/skeleton"
import useSelectedLocaleContext from "@/hooks/use-selected-locale-context"

export function LiveDate() {
  const { selectedLocale, browserLocale } = useSelectedLocaleContext()

  if (!browserLocale) return <LiveDateSkeleton />

  const currentDate = new Date()
  const localisedShortDate = new Intl.DateTimeFormat(selectedLocale.value, {
    dateStyle: "short",
  })
  const shortDateParts = localisedShortDate.formatToParts(currentDate)
  return (
    <>
      {shortDateParts.map((part, index) => {
        return (
          <PartDecorator
            key={index}
            type={part.type}
            matchTypes={["weekday", "day", "month", "year"]}
            className="text-3xl sm:mx-0.5 [:not(:first-child):not(:last-child)]:mx-0.5"
          >
            {part.value}
          </PartDecorator>
        )
      })}
    </>
  )
}

function LiveDateSkeleton() {
  return (
    <div className="flex items-center space-x-3">
      <Skeleton className="h-9 w-9 bg-black/5 dark:bg-white/10" />
      <Skeleton className="h-9 w-9 bg-black/5 dark:bg-white/10" />
      <Skeleton className="h-9 w-9 bg-black/5 dark:bg-white/10" />
    </div>
  )
}
