export interface Place {
  id: number
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
}

export interface CurrentWeather {
  temperature: number
  apparent: number
  humidity: number
  wind: number
  weatherCode: number
  isDay: boolean
}

export interface DailyForecast {
  date: string
  weatherCode: number
  max: number
  min: number
}

export interface Forecast {
  current: CurrentWeather
  daily: DailyForecast[]
}

export type Async<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string }
