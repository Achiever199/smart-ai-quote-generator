import { useEffect, useState } from 'react'

import quotes from './data/quotes'

import QuoteCard from './components/QuoteCard'
import CategoryButtons from './components/CategoryButtons'
import Favorites from './components/Favorites'
import SearchBar from './components/SearchBar'

function App() {
  const [filteredQuotes, setFilteredQuotes] =
    useState(quotes)

  const [currentQuote, setCurrentQuote] =
    useState(quotes[0])

  const [favorites, setFavorites] = useState([])

  const [search, setSearch] = useState('')

  const [darkMode, setDarkMode] = useState(true)

  const generateQuote = () => {
    const randomQuote =
      filteredQuotes[
        Math.floor(Math.random() * filteredQuotes.length)
      ]

    setCurrentQuote(randomQuote)
  }

  const filterQuotes = category => {
    if (category === 'All') {
      setFilteredQuotes(quotes)
      return
    }

    const filtered = quotes.filter(
      quote => quote.category === category
    )

    setFilteredQuotes(filtered)
  }

  const addToFavorites = quote => {
    const alreadyExists = favorites.find(
      item => item.id === quote.id
    )

    if (!alreadyExists) {
      const updatedFavorites = [...favorites, quote]

      setFavorites(updatedFavorites)

      localStorage.setItem(
        'favorites',
        JSON.stringify(updatedFavorites)
      )
    }
  }

  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem('favorites')) || []

    setFavorites(savedFavorites)
  }, [])

  const searchedQuotes = filteredQuotes.filter(quote =>
    quote.text.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <h1>Smart AI Quote Generator</h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
      >
        Toggle Theme
      </button>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryButtons
        filterQuotes={filterQuotes}
      />

      <QuoteCard
        quote={currentQuote}
        addToFavorites={addToFavorites}
      />

      <button onClick={generateQuote}>
        Generate Quote
      </button>

      <div className='search-results'>
        <h2>Search Results</h2>

        {searchedQuotes.map(quote => (
          <div key={quote.id}>
            {quote.text}
          </div>
        ))}
      </div>

      <Favorites favorites={favorites} />
    </div>
  )
}

export default App