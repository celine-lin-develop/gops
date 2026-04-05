'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Bank } from '@/lib/data'
import { CreditCard, ArrowLeft, ExternalLink, Info } from 'lucide-react'
import { generateExplanation } from '@/lib/services/explanations'

export default function CardDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [bank, setBank] = useState<Bank | null>(null)
  const [showBreakdown, setShowBreakdown] = useState(false)

  useEffect(() => {
    fetch('/api/score')
      .then(res => res.json())
      .then((data: { banks: Bank[] }) => {
        const foundBank = data.banks.find(b => b.id === id)
        setBank(foundBank || null)
      })
  }, [id])

  if (!bank) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Chargement...</div>
      </div>
    )
  }

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center">
          <Link href="/choose-card" className="flex items-center text-gray-600 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Link>
        </div>

        {/* Card Display */}
        <div className="bg-slate-900 text-white rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold">{bank.name}</h1>
              <p className="text-slate-300">{bank.label}</p>
            </div>
            <CreditCard className="w-8 h-8 text-slate-400" />
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">{bank.score}</div>
            <div className="text-sm text-slate-400">Green Score GOPS /100</div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 mt-4">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(bank.score)}`}
              style={{ width: `${bank.score}%` }}
            ></div>
          </div>
        </div>

        {/* Methodology Summary */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h2 className="font-semibold mb-2">Méthodologie</h2>
          <p className="text-sm text-gray-600">{bank.methodologySummary}</p>
        </div>

        {/* Score Breakdown */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <button
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="flex items-center justify-between w-full text-left"
          >
            <h2 className="font-semibold">Détail du score</h2>
            <Info className={`w-5 h-5 transition-transform ${showBreakdown ? 'rotate-180' : ''}`} />
          </button>
          {showBreakdown && (
            <div className="mt-4 space-y-3">
              {Object.entries(bank.criteriaBreakdown).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-sm">{key}</span>
                  <span className="font-medium">{value}/100</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Explanation */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h2 className="font-semibold mb-2 text-blue-800">Explication</h2>
          <p className="text-sm text-blue-700">{generateExplanation(bank)}</p>
        </div>

        {/* Sources */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h2 className="font-semibold mb-4">Sources</h2>
          <div className="space-y-3">
            {bank.sources.map((source, idx) => (
              <div key={idx} className="border-b border-gray-200 pb-2 last:border-b-0">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:underline"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {source.title}
                </a>
                <p className="text-xs text-gray-500 mt-1">{source.publisher}, {source.year} - {source.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center text-xs text-gray-500">
          Dernière mise à jour: {bank.lastUpdated}
        </div>
      </div>
    </div>
  )
}