import React, { useState } from 'react'
import InputField from '../components/InputField'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [mobile, setMobile] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const digits = mobile.replace(/\D/g, '')
    if (digits.length !== 10) {
      alert('Please enter a valid 10-digit mobile number')
      return
    }
    localStorage.setItem('mobileForOtp', digits)
    navigate('/otp')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-slate-600">Mobile Number</label>
            <InputField
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter 10-digit mobile number"
              maxLength={14}
            />
          </div>
          <button type="submit" className="w-full py-3 bg-teal-600 text-white rounded-lg">Send OTP</button>
        </form>
      </div>
    </div>
  )
}
