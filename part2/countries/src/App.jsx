import { useState, useEffect } from 'react'
import axios from 'axios'

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)
  const capital = country.capital?.[0]
  const coords = country.capitalInfo?.latlng || country.latlng
  const apiKey = import.meta.env.VITE_SOME_KEY

  useEffect(() => {
    if (!capital) return
    if (apiKey) {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            capital
          )}&appid=${apiKey}&units=metric`
        )
        .then((res) => {
          setWeather({
            temp: res.data.main.temp,
            wind: res.data.wind.speed,
            icon: `https://openweathermap.org/img/wn/${res.data.weather[0].icon}@2x.png`,
            desc: res.data.weather[0].description,
          })
        })
        .catch(() => setWeather(null))
    } else if (coords?.length === 2) {
      axios
        .get(
          `https://api.open-meteo.com/v1/forecast?latitude=${coords[0]}&longitude=${coords[1]}&current_weather=true`
        )
        .then((res) => {
          setWeather({
            temp: res.data.current_weather.temperature,
            wind: (res.data.current_weather.windspeed / 3.6).toFixed(2),
            icon: null,
            desc: '',
          })
        })
        .catch(() => setWeather(null))
    }
  }, [capital, apiKey])

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>capital {capital || 'N/A'}</div>
      <div>area {country.area}</div>

      <h3>languages:</h3>
      <ul>
        {Object.values(country.languages || {}).map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="160"
      />

      {weather && (
        <div>
          <h2>Weather in {capital}</h2>
          <div>temperature {weather.temp} Celsius</div>
          {weather.icon && <img src={weather.icon} alt={weather.desc} />}
          <div>wind {weather.wind} m/s</div>
        </div>
      )}
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((res) => setCountries(res.data))
  }, [])

  const matches = query
    ? countries.filter((c) =>
        c.name.common.toLowerCase().includes(query.toLowerCase())
      )
    : []

  const countryToShow = selected || (matches.length === 1 ? matches[0] : null)

  return (
    <div>
      <div>
        find countries{' '}
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelected(null)
          }}
        />
      </div>

      {countryToShow ? (
        <CountryDetail country={countryToShow} />
      ) : matches.length > 10 ? (
        <p>Too many matches, specify another filter</p>
      ) : (
        <div>
          {matches.map((country) => (
            <div key={country.cca3}>
              {country.name.common}{' '}
              <button onClick={() => setSelected(country)}>show</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
