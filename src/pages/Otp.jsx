import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CORRECT_OTP = '123456'

export default function Otp(){
  const [otp, setOtp] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (otp === CORRECT_OTP) {
      localStorage.setItem('isAuthenticated', 'true')
      navigate('/list')
    } else {
      alert('Invalid OTP. Try 123456')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Enter OTP</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            className="w-full p-3 rounded-lg border border-slate-200 shadow-sm"
          />
          <button type="submit" className="w-full py-3 bg-teal-600 text-white rounded-lg">Verify</button>
        </form>
      </div>
    </div>
  )
}
