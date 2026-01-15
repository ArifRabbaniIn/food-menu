
import { useEffect, useState } from 'react'

function DishModal({ dish, onClose }: { dish: any; onClose: () => void }) {
  if (!dish) return null
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <img src={dish.image} alt={dish.name} className="h-48 w-full object-cover rounded mb-4" />
        <h2 className="text-2xl font-bold mb-2">{dish.name}</h2>
        <p className="text-gray-700 mb-4">{dish.description}</p>
        {/* Add more details here if available, e.g. ingredients, origin */}
      </div>
    </div>
  )
}

type Dish = {
  name: string
  description: string
  image: string
}

function App() {
  const [menu, setMenu] = useState<Dish[]>([])
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null)
  const [search, setSearch] = useState('')
  useEffect(() => {
    fetch('/src/data/menu.json')
      .then((res) => res.json())
      .then(setMenu)
  }, [])

  const filteredMenu = menu.filter(
    (dish) =>
      dish.name.toLowerCase().includes(search.toLowerCase()) ||
      dish.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Food Menu</h1>
      <div className="max-w-2xl mx-auto mb-8">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search dishes..."
          className="w-full px-4 py-2 border rounded shadow focus:outline-none focus:ring"
        />
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredMenu.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">No dishes found.</div>
        ) : (
          filteredMenu.map((dish) => (
            <div
              key={dish.name}
              className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col cursor-pointer hover:scale-105 transition-transform"
              onClick={() => setSelectedDish(dish)}
            >
              <img src={dish.image} alt={dish.name} className="h-48 w-full object-cover" />
              <div className="p-4 flex-1 flex flex-col">
                <h2 className="text-xl font-semibold mb-2">{dish.name}</h2>
                <p className="text-gray-700 mb-4 flex-1">{dish.description}</p>
                <button className="mt-auto bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Order</button>
              </div>
            </div>
          ))
        )}
      </div>
      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  )
}

export default App
