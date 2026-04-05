'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Bank } from '@/lib/data'
import { CreditCard, CheckCircle, ArrowLeft } from 'lucide-react'

interface ScoreData {
  banks: Bank[]
  recommended: Bank
}

export default function ChooseCardPage() {
  const [data, setData] = useState<ScoreData | null>(null)
  const [autoGreen, setAutoGreen] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/score')
      .then(res => res.json())
      .then(setData)
  }, [])

  const handlePay = async () => {
    const res = await fetch('/api/pay', { method: 'POST' })
    const data = await res.json()
    setMessage(data.message)
  }

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Chargement...</div>
      </div>
    )
  }

  const selected = autoGreen ? data.recommended : null
  const sortedBanks = [data.recommended, ...data.banks.filter(b => b.name !== data.recommended.name)]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Link>
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Choisissez votre carte</h1>
        </div>

        {/* Recommended Card Block */}
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4 shadow-md">
          <div className="flex items-center mb-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 mr-2" />
            <span className="text-sm font-semibold text-emerald-700">Carte recommandée</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{data.recommended.name}</p>
          <div className="flex items-center mb-2">
            <span className="text-sm text-gray-600 mr-2">Green Score GOPS</span>
            <span className="text-2xl font-bold text-emerald-600">{data.recommended.score}/100</span>
          </div>
          <p className="text-xs text-gray-500">Mis à jour le {data.recommended.lastUpdated}</p>
        </div>

        {/* Cards List */}
        <div className="space-y-4">
          {sortedBanks.map((bank) => (
            <Link key={bank.id} href={`/card/${bank.id}`} className="block">
              <div
                className={`bg-slate-900 text-white rounded-xl p-4 shadow-lg transition-all duration-200 hover:shadow-xl cursor-pointer ${
                  bank.name === data.recommended.name ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-gray-50' : ''
                } ${selected?.name === bank.name ? 'bg-slate-800' : ''}`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{bank.name}</h3>
                    <p className="text-sm text-slate-300">{bank.label}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">{bank.score}</div>
                    <div className="text-xs text-slate-400">/100</div>
                  </div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(bank.score)}`}
                    style={{ width: `${bank.score}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-400">Mis à jour le {bank.lastUpdated}</div>
                {bank.name === data.recommended.name && (
                  <div className="mt-2 flex items-center">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mr-1" />
                    <span className="text-xs text-emerald-400 font-medium">Recommandée</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Auto-Green */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Mode Auto-Green</span>
            <button
              onClick={() => setAutoGreen(!autoGreen)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                autoGreen ? 'bg-emerald-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoGreen ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <p className="text-xs text-gray-500">
            {autoGreen 
              ? "La meilleure carte est automatiquement sélectionnée pour vos paiements." 
              : "Choisissez manuellement votre carte ou activez le mode automatique."
            }
          </p>
        </div>

        {/* Payment CTA */}
        <button
          onClick={handlePay}
          className="w-full bg-emerald-600 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:bg-emerald-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Payer avec la carte recommandée
        </button>
        {message && <p className="text-center text-emerald-600 font-medium">{message}</p>}
      </div>
    </div>
  )
}