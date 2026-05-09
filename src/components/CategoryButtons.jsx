const categories = [
  'All',
  'Motivation',
  'Coding',
  'Success',
  'Life'
]

function CategoryButtons({ filterQuotes }) {
  return (
    <div className='category-container'>
      {categories.map(category => (
        <button
          key={category}
          onClick={() => filterQuotes(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryButtons