'use client'

import { useState, useEffect } from 'react'
import { Bank } from '@/lib/data'
import { CreditCard, Leaf, LogOut, CheckCircle, Info, ExternalLink } from 'lucide-react'

interface Methodology {
  title: string;
  summary: string;
  criteria: { name: string; description: string; weight: number }[];
  sources: string[];
  lastUpdated: string;
}

interface ScoreData {
  banks: Bank[]
  recommended: Bank
  monthlyImpactKg: number
  methodology: Methodology
  sourcesByBank: Record<string, any[]>
}

export default function GopsDashboard() {
  const [data, setData] = useState<ScoreData | null>(null)
  const [autoGreen, setAutoGreen] = useState(false)
  const [message, setMessage] = useState('')
  const [showMethodology, setShowMethodology] = useState(false)
  const [showSources, setShowSources] = useState(false)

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
      <div className="max-w-md mx-auto space-y-8">
        {/* SECTION 1 — IMPACT */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Bonjour Selma</h1>
          <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl p-6 shadow-lg border border-emerald-200">
            <div className="flex items-center justify-center mb-2">
              <Leaf className="w-6 h-6 text-emerald-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-800">Impact du mois</h2>
            </div>
            <p className="text-3xl font-bold text-emerald-700 mb-1">{data.monthlyImpactKg} kg CO2</p>
            <p className="text-sm text-emerald-600">de paiements durables</p>
          </div>
        </div>

        {/* SECTION 2 — DECISION */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Choisissez votre carte</h2>
          
          {/* Recommended Card Block */}
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4 mb-6 shadow-md">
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
            {sortedBanks.map((bank, index) => (
              <div
                key={bank.name}
                className={`bg-slate-900 text-white rounded-xl p-4 shadow-lg transition-all duration-200 hover:shadow-xl ${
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
                <div className="text-xs text-slate-400 mb-2">Mis à jour le {bank.lastUpdated}</div>
                {bank.name === data.recommended.name && (
                  <div className="mt-2 flex items-center">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mr-1" />
                    <span className="text-xs text-emerald-400 font-medium">Recommandée</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Microcopy */}
        <div className="text-center text-xs text-gray-500">
          Les scores GOPS sont calculés à partir de sources publiques et d’une méthodologie harmonisée.
        </div>

        {/* Methodology and Sources */}
        <div className="space-y-4">
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="w-full bg-blue-50 border border-blue-300 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center"
          >
            <Info className="w-4 h-4 mr-2" />
            Voir la méthodologie
          </button>
          {showMethodology && (
            <div className="bg-white rounded-lg p-4 shadow-md">
              <h3 className="font-semibold mb-2">{data.methodology.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{data.methodology.summary}</p>
              <h4 className="font-medium mb-2">Critères:</h4>
              <ul className="text-sm space-y-1">
                {data.methodology.criteria.map((crit, idx) => (
                  <li key={idx}>
                    <strong>{crit.name}</strong> ({crit.weight}%): {crit.description}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500 mt-2">Dernière mise à jour: {data.methodology.lastUpdated}</p>
            </div>
          )}

          <button
            onClick={() => setShowSources(!showSources)}
            className="w-full bg-green-50 border border-green-300 text-green-700 py-2 px-4 rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Voir les sources
          </button>
          {showSources && (
            <div className="bg-white rounded-lg p-4 shadow-md space-y-4">
              {Object.entries(data.sourcesByBank).map(([bankId, sources]) => {
                const bank = data.banks.find(b => b.id === bankId);
                return (
                  <div key={bankId}>
                    <h4 className="font-semibold">{bank?.name}</h4>
                    <ul className="text-sm space-y-1">
                      {sources.map((source: any, idx: number) => (
                        <li key={idx}>
                          <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {source.title} ({source.publisher}, {source.year})
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SECTION 3 — ACTION */}
        <div className="space-y-6">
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

          <button
            onClick={handlePay}
            className="w-full bg-emerald-600 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:bg-emerald-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            Payer avec la carte recommandée
          </button>
          {message && <p className="text-center text-emerald-600 font-medium">{message}</p>}
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button 
            onClick={handleLogout} 
            className="flex items-center justify-center mx-auto px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  )
}