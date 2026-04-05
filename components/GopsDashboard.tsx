'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Bank } from '@/lib/data'
import { Leaf, LogOut, CheckCircle, CreditCard, ArrowRight } from 'lucide-react'

interface ScoreData {
  banks: Bank[]
  recommended: Bank
  monthlyImpactKg: number
}

export default function GopsDashboard() {
  const [data, setData] = useState<ScoreData | null>(null)

  useEffect(() => {
    fetch('/api/score')
      .then(res => res.json())
      .then(setData)
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.reload()
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Chargement...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Bonjour Selma</h1>
          <button onClick={handleLogout} className="flex items-center px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </button>
        </div>

        {/* Impact Card */}
        <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl p-6 shadow-lg border border-emerald-200">
          <div className="flex items-center justify-center mb-2">
            <Leaf className="w-6 h-6 text-emerald-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-800">Impact du mois</h2>
          </div>
          <p className="text-3xl font-bold text-emerald-700 mb-1">{data.monthlyImpactKg} kg CO2</p>
          <p className="text-sm text-emerald-600">de paiements durables</p>
        </div>

        {/* Recommended Card */}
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

        {/* Cards Overview */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h2 className="text-lg font-semibold mb-4">Vos cartes</h2>
          <div className="space-y-3">
            {data.banks.slice(0, 3).map((bank) => (
              <div key={bank.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <CreditCard className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium">{bank.name}</p>
                    <p className="text-sm text-gray-500">{bank.score}/100</p>
                  </div>
                </div>
                <Link href={`/card/${bank.id}`} className="text-blue-600 hover:text-blue-800">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            ))}
          </div>
          <Link href="/choose-card" className="block mt-4 text-center text-blue-600 hover:text-blue-800 font-medium">
            Voir toutes les cartes
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <Link href="/choose-card" className="block">
            <button className="w-full bg-emerald-600 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:bg-emerald-700 transition-colors duration-200">
              Choisir une carte
            </button>
          </Link>
        </div>

        {/* Microcopy */}
        <div className="text-center text-xs text-gray-500">
          Les scores GOPS sont calculés à partir de sources publiques et d’analyses indépendantes.
        </div>
      </div>
    </div>
  )
}