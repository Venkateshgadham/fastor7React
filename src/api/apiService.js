import { mockRestaurants } from './mockData'

export const fetchRestaurants = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: mockRestaurants })
    }, 600)
  })
}

export const fetchRestaurantById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = mockRestaurants.find(r => r.id === id)
      if (found) resolve({ data: found })
      else reject(new Error('Not found'))
    }, 350)
  })
}
