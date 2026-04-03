'use client'

import { useState, useEffect } from 'react'
import GopsDashboard from '@/components/GopsDashboard'
import LoginForm from '@/components/LoginForm'

export default function Home() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (res.ok) {
          setLoggedIn(true)
        } else {
          setLoggedIn(false)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Chargement...</div>
      </div>
    )
  }

  return loggedIn ? <GopsDashboard /> : <LoginForm onLogin={() => setLoggedIn(true)} />
}