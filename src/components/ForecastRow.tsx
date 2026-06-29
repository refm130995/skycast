import type { DailyForecast } from '../types'
import { describeWeather } from '../weatherCodes'

const DAY_FMT = new Intl.DateTimeFormat('en', { weekday: 'short' })

export function ForecastRow({ day, isFirst }: { day: DailyForecast; isFirst: boolean }) {
  const info = describeWeather(day.weatherCode)
  const label = isFirst ? 'Today' : DAY_FMT.format(new Date(`${day.date}T12:00:00`))

  return (
    <li className="frow">
      <span className="frow__day">{label}</span>
      <span className="frow__icon" title={info.label}>
        {info.icon}
      </span>
      <span className="frow__range">
        <strong>{day.max}°</strong>
        <span className="frow__min">{day.min}°</span>
      </span>
    </li>
  )
}
