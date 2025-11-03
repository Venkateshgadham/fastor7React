import React, { useEffect, useState } from 'react'
import { fetchRestaurants } from '../api/apiService'
import RestaurantCard from '../components/RestaurantCard'
import Header from '../components/Header'

export default function RestaurantList(){
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchRestaurants()
      .then(res => setRestaurants(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-semibold mb-4">Nearby Restaurants</h1>

        {loading && <div>Loading…</div>}
        {error && <div className="text-red-500">{error}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {restaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </main>
    </div>
  )
}
