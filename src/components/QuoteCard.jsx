function QuoteCard({ quote, addToFavorites }) {
  const copyQuote = () => {
    navigator.clipboard.writeText(
      `${quote.text} - ${quote.author}`
    )

    alert('Quote Copied!')
  }

  return (
    <div className='quote-card'>
      <p className='quote-text'>
        "{quote.text}"
      </p>

      <h3 className='quote-author'>
        - {quote.author}
      </h3>

      <div className='button-group'>
        <button onClick={copyQuote}>
          Copy
        </button>

        <button onClick={() => addToFavorites(quote)}>
          Favorite
        </button>
      </div>
    </div>
  )
}

export default QuoteCard