'use client'

import { useState, useEffect } from 'react'
import { Bank } from '@/lib/data'
import { CreditCard, Leaf, LogOut } from 'lucide-react'

interface ScoreData {
  banks: Bank[]
  recommended: Bank
}

export default function GopsDashboard() {
  const [data, setData] = useState<ScoreData | null>(null)
  const [autoGreen, setAutoGreen] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/score')
      .then(res => res.json())
      .then(setData)
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.reload()
  }

  const handlePay = async () => {
    const res = await fetch('/api/pay', { method: 'POST' })
    const data = await res.json()
    setMessage(data.message)
  }

  const getColor = (label: string) => {
    switch (label) {
      case 'Durable': return 'bg-green-500'
      case 'Intermédiaire': return 'bg-yellow-500'
      case 'Non aligné': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Chargement...</div>
      </div>
    )
  }

  const selected = autoGreen ? data.recommended : null

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Bonjour Selma</h1>
          <button onClick={handleLogout} className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </button>
        </header>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2">Impact mensuel</h2>
          <p className="text-2xl text-emerald-600 font-bold">2,4 kg CO2 de paiements durables</p>
          <div className="flex items-center mt-2">
            <Leaf className="w-5 h-5 text-emerald-600 mr-2" />
            <span className="text-sm text-gray-600">Économisé ce mois-ci</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Vos cartes bancaires</h2>
            <div className="flex items-center">
              <span className="mr-2">Mode Auto-Green</span>
              <button
                onClick={() => setAutoGreen(!autoGreen)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoGreen ? 'bg-emerald-600' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${autoGreen ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.banks.map((bank) => (
              <div
                key={bank.name}
                className={`p-4 rounded-lg shadow border-2 transition-all ${selected?.name === bank.name ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 bg-white'}`}
              >
                <div className="flex items-center mb-2">
                  <CreditCard className="w-5 h-5 text-blue-600 mr-2" />
                  <h3 className="font-semibold">{bank.name}</h3>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{bank.score}/100</span>
                  <div className={`w-3 h-3 rounded-full ${getColor(bank.label)}`}></div>
                </div>
                <p className="text-sm text-gray-600">{bank.label}</p>
                {selected?.name === bank.name && <p className="text-emerald-600 font-semibold mt-2">Carte recommandée</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <button
            onClick={handlePay}
            className="w-full bg-emerald-600 text-white py-3 px-4 rounded-md hover:bg-emerald-700 font-semibold transition-colors"
          >
            Payer avec la carte recommandée
          </button>
          {message && <p className="mt-4 text-center text-emerald-600">{message}</p>}
        </div>
      </div>
    </div>
  )
}