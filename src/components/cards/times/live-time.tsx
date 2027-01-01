"use client"

import { useTime } from "react-timer-hook"
import NumberExample from "@/components/number-card/number-example"
import PartDecorator from "@/components/part-decorator"
import { Skeleton } from "@/components/ui/skeleton"
import useSelectedLocaleContext from "@/hooks/use-selected-locale-context"

export function LiveTime() {
  const { selectedLocale, browserLocale } = useSelectedLocaleContext()

  useTime()

  if (!browserLocale) return <TimeExampleSkeleton />

  const currentDate = new Date()
  const localisedTime = new Intl.DateTimeFormat(selectedLocale.value, {
    timeStyle: "medium",
  })
  const timeParts = localisedTime.formatToParts(currentDate)

  return (
    <>
      {timeParts.map((part, index) => {
        return (
          <PartDecorator
            key={index}
            type={part.type}
            matchTypes={["hour", "minute", "second", "dayPeriod"]}
            className={`mx-0.5 text-3xl`}
          >
            {part.value}
          </PartDecorator>
        )
      })}
    </>
  )
}

function TimeExampleSkeleton() {
  return (
    <div className="text-center">
      <NumberExample>
        <div className="flex items-center space-x-1.5">
          <Skeleton className="h-9 w-9 bg-black/5 dark:bg-white/10" />
          <Skeleton className="h-6 w-3 bg-black/5 dark:bg-white/10" />
          <Skeleton className="h-9 w-9 bg-black/5 dark:bg-white/10" />
          <Skeleton className="h-6 w-3 bg-black/5 dark:bg-white/10" />
          <Skeleton className="h-9 w-9 bg-black/5 dark:bg-white/10" />
        </div>
      </NumberExample>
    </div>
  )
}
