import React from 'react'

export default function InputField({ value, onChange, placeholder, type = 'text', maxLength }) {
  return (
    <input
      value={value}
      onChange={onChange}
      type={type}
      maxLength={maxLength}
      placeholder={placeholder}
      className="w-full p-3 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
    />
  )
}
