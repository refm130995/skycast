import { useEffect, useState } from 'react'
import { searchPlaces, getForecast } from './api'
import { useDebounce } from './useDebounce'
import { describeWeather } from './weatherCodes'
import { ForecastRow } from './components/ForecastRow'
import type { Async, Place, Forecast } from './types'

export default function App() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query.trim())
  const [places, setPlaces] = useState<Place[]>([])
  const [place, setPlace] = useState<Place | null>(null)
  const [weather, setWeather] = useState<Async<Forecast>>({ status: 'idle' })

  // Autocomplete de ciudades
  useEffect(() => {
    if (debounced.length < 2 || place) {
      setPlaces([])
      return
    }
    const ctrl = new AbortController()
    searchPlaces(debounced, ctrl.signal)
      .then(setPlaces)
      .catch(() => setPlaces([]))
    return () => ctrl.abort()
  }, [debounced, place])

  // Pronóstico de la ciudad elegida
  useEffect(() => {
    if (!place) return
    const ctrl = new AbortController()
    setWeather({ status: 'loading' })
    getForecast(place, ctrl.signal)
      .then((data) => setWeather({ status: 'success', data }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setWeather({ status: 'error', message: err instanceof Error ? err.message : 'Error' })
      })
    return () => ctrl.abort()
  }, [place])

  const choose = (p: Place) => {
    setPlace(p)
    setPlaces([])
    setQuery(`${p.name}, ${p.country}`)
  }

  const current = weather.status === 'success' ? weather.data.current : null
  const info = current ? describeWeather(current.weatherCode) : null
  const mood = current ? (current.isDay ? 'day' : 'night') : 'day'

  return (
    <div className={`app app--${mood}`}>
      <div className="shell">
        <h1 className="title">SkyCast</h1>

        <div className="search">
          <input
            className="search__input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPlace(null)
            }}
            placeholder="Search a city…"
            aria-label="Search a city"
          />
          {places.length > 0 && (
            <ul className="suggest">
              {places.map((p) => (
                <li key={p.id}>
                  <button onClick={() => choose(p)}>
                    {p.name}
                    {p.admin1 ? `, ${p.admin1}` : ''} <span>{p.country}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {weather.status === 'idle' && <p className="msg">Search a city to see the weather.</p>}
        {weather.status === 'loading' && <p className="msg">Loading forecast…</p>}
        {weather.status === 'error' && <p className="msg msg--err">⚠ {weather.message}</p>}

        {weather.status === 'success' && current && info && place && (
          <>
            <section className="now">
              <div className="now__main">
                <span className="now__icon">{info.icon}</span>
                <span className="now__temp">{current.temperature}°</span>
              </div>
              <div className="now__meta">
                <p className="now__place">{place.name}</p>
                <p className="now__desc">{info.label}</p>
                <p className="now__feels">Feels like {current.apparent}°</p>
              </div>
              <div className="now__stats">
                <span>💧 {current.humidity}%</span>
                <span>💨 {current.wind} km/h</span>
              </div>
            </section>

            <ul className="forecast">
              {weather.data.daily.map((d, i) => (
                <ForecastRow key={d.date} day={d} isFirst={i === 0} />
              ))}
            </ul>
          </>
        )}

        <footer className="foot">React + TypeScript · data from Open-Meteo</footer>
      </div>
    </div>
  )
}
