"use client"

import { LiveTime } from "@/components/cards/times/live-time"
import NumberDescription from "@/components/number-card/number-description"
import NumberExample from "@/components/number-card/number-example"
import PartDecorator from "@/components/part-decorator"
import useSelectedLocaleContext from "@/hooks/use-selected-locale-context"
import { getDatetimePartTypes } from "@/lib/utils"

export default function DatetimeExplainer() {
  const { selectedLocale } = useSelectedLocaleContext()

  const currentDate = new Date(0)
  const localisedTime = new Intl.DateTimeFormat(selectedLocale.value, {
    timeStyle: "medium",
  })
  const timeParts = localisedTime.formatToParts(currentDate)
  const { dayPeriod } = getDatetimePartTypes(timeParts)

  return (
    <div className="text-center">
      <NumberExample>
        <LiveTime />
      </NumberExample>
      <NumberDescription>
        Time is written as
        <br />
        {timeParts.map((part, index) => {
          return (
            <PartDecorator
              key={index}
              type={part.type}
              matchTypes={["hour", "minute", "second", "dayPeriod"]}
              className="px-0.5"
            >
              {["hour", "minute", "second", "dayPeriod"].indexOf(part.type) > -1
                ? part.type === "dayPeriod"
                  ? "am/pm"
                  : part.type
                : part.value}
            </PartDecorator>
          )
        })}{" "}
        <br />
        using the {dayPeriod?.value ? "12-" : "24-"}
        hour format
      </NumberDescription>
    </div>
  )
}
