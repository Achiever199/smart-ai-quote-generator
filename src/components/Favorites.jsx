function Favorites({ favorites }) {
  return (
    <div className='favorites-section'>
      <h2>Favorite Quotes</h2>

      {favorites.map(quote => (
        <div key={quote.id} className='favorite-card'>
          <p>{quote.text}</p>
        </div>
      ))}
    </div>
  )
}

export default Favorites