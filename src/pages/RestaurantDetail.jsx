import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchRestaurantById } from '../api/apiService'
import Header from '../components/Header'

export default function RestaurantDetail(){
  const { id } = useParams()
  const canvasRef = useRef(null)
  const restaurantRef = useRef(null)
  const logoRef = useRef(null)

  const [restaurant, setRestaurant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [logoPos, setLogoPos] = useState({ x: 0.5, y: 0.5 }) // relative (0..1)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    fetchRestaurantById(id)
      .then(res => setRestaurant(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!restaurant) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const baseImg = new Image()
    baseImg.crossOrigin = 'Anonymous'
    baseImg.src = restaurant.imageURL

    const logoImg = new Image()
    logoImg.src = '/fastor-logo.png'

    restaurantRef.current = baseImg
    logoRef.current = logoImg

    const draw = () => {
      const w = canvas.width = Math.min(900, Math.max(300, Math.round(window.innerWidth * 0.8)))
      const h = canvas.height = Math.round(w * 0.66)

      ctx.clearRect(0, 0, w, h)

      if (baseImg.complete) ctx.drawImage(baseImg, 0, 0, w, h)

      if (logoImg.complete) {
        const logoSize = Math.round(Math.min(w, h) * 0.18)
        const x = Math.round((w - logoSize) * logoPos.x)
        const y = Math.round((h - logoSize) * logoPos.y)
        ctx.drawImage(logoImg, x, y, logoSize, logoSize)
      }
    }

    const tryDraw = () => {
      draw()
    }

    baseImg.onload = tryDraw
    logoImg.onload = tryDraw

    window.addEventListener('resize', tryDraw)
    // initial draw attempt
    tryDraw()

    return () => window.removeEventListener('resize', tryDraw)
  }, [restaurant, logoPos])

  // pointer event handling for dragging (works for mouse and touch)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let rect = null

    const toRelative = (clientX, clientY) => {
      rect = canvas.getBoundingClientRect()
      const x = (clientX - rect.left) / rect.width
      const y = (clientY - rect.top) / rect.height
      return { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) }
    }

    const onDown = (e) => {
      e.preventDefault()
      setDragging(true)
    }

    const onMove = (e) => {
      if (!dragging) return
      const p = e.touches ? e.touches[0] : e
      const rel = toRelative(p.clientX, p.clientY)
      setLogoPos(rel)
    }

    const onUp = () => setDragging(false)

    canvas.addEventListener('mousedown', onDown)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)

    canvas.addEventListener('touchstart', onDown)
    window.addEventListener('touchmove', onMove, { passive: false })
    window.addEventListener('touchend', onUp)

    return () => {
      canvas.removeEventListener('mousedown', onDown)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)

      canvas.removeEventListener('touchstart', onDown)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [dragging])

  const handleShare = async () => {
    if (typeof navigator === 'undefined' || !navigator.share) {
      alert('Web Share API not available in this browser')
      return
    }

    const canvas = canvasRef.current
    canvas.toBlob(async (blob) => {
      if (!blob) return
      const file = new File([blob], `fastor-${restaurant?.id || 'img'}.png`, { type: blob.type })
      try {
        await navigator.share({ files: [file], title: `Check out ${restaurant.name}`, text: 'Shared from Fastor PWA' })
      } catch (err) {
        // share canceled or failed
      }
    }, 'image/png')
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading…</div>
  if (!restaurant) return <div className="min-h-screen flex items-center justify-center">Restaurant not found</div>

  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-semibold mb-4">{restaurant.name}</h1>
        <p className="text-sm text-slate-600 mb-4">{restaurant.address}</p>

        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-sm text-slate-500 mb-2">Tip: click/touch and drag on the image to reposition the logo.</p>
          <canvas ref={canvasRef} className="w-full rounded-md border" />

          <div className="flex gap-2 mt-4">
            <button onClick={handleShare} className="py-2 px-4 bg-teal-600 text-white rounded">Share Image</button>
            <button onClick={() => {
              // Download fallback if share not available
              const canvas = canvasRef.current
              const link = document.createElement('a')
              link.download = `fastor-${restaurant.id}.png`
              link.href = canvas.toDataURL('image/png')
              link.click()
            }} className="py-2 px-4 border rounded">Download</button>
          </div>
        </div>

      </main>
    </div>
  )
}
