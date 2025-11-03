import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function RestaurantCard({ restaurant }) {
  const navigate = useNavigate()
  return (
    <div
      onClick={() => navigate(`/detail/${restaurant.id}`)}
      className="cursor-pointer bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
    >
      <div className="h-44 w-full overflow-hidden">
        <img src={restaurant.imageURL} alt={restaurant.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{restaurant.name}</h3>
        <p className="text-sm text-slate-500">{restaurant.address}</p>
        <div className="mt-2 text-sm">⭐ {restaurant.rating}</div>
      </div>
    </div>
  )
}
