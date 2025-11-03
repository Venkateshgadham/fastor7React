import React from 'react'
import { Navigate } from 'react-router-dom'

export default function PrivateRoute({ children }) {
  const isAuth = localStorage.getItem('isAuthenticated') === 'true'
  if (!isAuth) return <Navigate to="/login" replace />
  return children
}
