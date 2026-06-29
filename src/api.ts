import type { Place, Forecast } from './types'

const GEO = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER = 'https://api.open-meteo.com/v1/forecast'

interface GeoResponse {
  results?: Array<{
    id: number
    name: string
    country: string
    admin1?: string
    latitude: number
    longitude: number
  }>
}

export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const res = await fetch(`${GEO}?name=${encodeURIComponent(query)}&count=5&language=en`, { signal })
  if (!res.ok) throw new Error('Could not search locations.')
  const json = (await res.json()) as GeoResponse
  return json.results ?? []
}

export async function getForecast(place: Place, signal?: AbortSignal): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
  })
  const res = await fetch(`${WEATHER}?${params}`, { signal })
  if (!res.ok) throw new Error('Could not load the forecast.')
  const j = await res.json()

  return {
    current: {
      temperature: Math.round(j.current.temperature_2m),
      apparent: Math.round(j.current.apparent_temperature),
      humidity: j.current.relative_humidity_2m,
      wind: Math.round(j.current.wind_speed_10m),
      weatherCode: j.current.weather_code,
      isDay: j.current.is_day === 1,
    },
    daily: j.daily.time.map((date: string, i: number) => ({
      date,
      weatherCode: j.daily.weather_code[i],
      max: Math.round(j.daily.temperature_2m_max[i]),
      min: Math.round(j.daily.temperature_2m_min[i]),
    })),
  }
}
