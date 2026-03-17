'use client'

import { useEffect, useState } from 'react'

interface Crypto {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
  image: string
  total_volume: number
}

interface Exchange {
  name: string
  description: string
  url: string
  features: string[]
}

const ONTARIO_EXCHANGES: Exchange[] = [
  {
    name: 'Wealthsimple Crypto',
    description: 'Plataforma canadiense fácil de usar, ideal para principiantes',
    url: 'https://www.wealthsimple.com/crypto',
    features: ['Sin comisiones de trading', 'Interfaz simple', '100% canadiense']
  },
  {
    name: 'Bitbuy',
    description: 'Exchange canadiense con licencia completa',
    url: 'https://bitbuy.ca',
    features: ['Regulado en Canadá', 'Depósitos en CAD', 'Soporte 24/7']
  },
  {
    name: 'NDAX',
    description: 'Exchange canadiense con tarifas competitivas',
    url: 'https://ndax.io',
    features: ['Bajas comisiones', 'Trading avanzado', 'Seguro']
  },
  {
    name: 'Coinbase',
    description: 'Plataforma global disponible en Ontario',
    url: 'https://www.coinbase.com',
    features: ['Gran variedad de coins', 'App móvil excelente', 'Muy conocida']
  },
  {
    name: 'Kraken',
    description: 'Exchange internacional con soporte CAD',
    url: 'https://www.kraken.com',
    features: ['Trading avanzado', 'Staking disponible', 'Muy seguro']
  }
]

export default function Home() {
  const [cryptos, setCryptos] = useState<Crypto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCryptos()
  }, [])

  const fetchCryptos = async () => {
    try {
      setLoading(true)
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=cad&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h'
      )
      
      if (!response.ok) throw new Error('Error al obtener datos')
      
      const data = await response.json()
      setCryptos(data)
      setError('')
    } catch (err) {
      setError('No se pudieron cargar los datos. Intenta de nuevo más tarde.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getRecommendation = (crypto: Crypto) => {
    const change = crypto.price_change_percentage_24h
    if (change > 5) return { text: '🔥 Momento alcista', color: 'text-green-400' }
    if (change > 0) return { text: '📈 Subiendo', color: 'text-green-300' }
    if (change > -5) return { text: '📉 Bajando', color: 'text-yellow-300' }
    return { text: '⚠️ Cayendo', color: 'text-red-400' }
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            💎 Crypto Advisor
          </h1>
          <p className="text-xl text-purple-200">
            Descubre en qué invertir ahora • Ontario, Canadá
          </p>
        </div>

        {/* Top Cryptos */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span>🚀</span>
            Top Criptomonedas Ahora
          </h2>
          
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
              <p className="text-white mt-4">Cargando datos en tiempo real...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-200 px-6 py-4 rounded-lg">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="grid gap-4">
              {cryptos.map((crypto) => {
                const recommendation = getRecommendation(crypto)
                return (
                  <div
                    key={crypto.id}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/15 transition-all border border-white/20"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <img src={crypto.image} alt={crypto.name} className="w-12 h-12" />
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            {crypto.name}
                          </h3>
                          <p className="text-purple-200 uppercase">{crypto.symbol}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">
                          ${crypto.current_price.toLocaleString('es-CA', { minimumFractionDigits: 2 })} CAD
                        </p>
                        <p className={`text-lg font-semibold ${crypto.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                          {crypto.price_change_percentage_24h.toFixed(2)}% (24h)
                        </p>
                      </div>

                      <div className="w-full md:w-auto">
                        <span className={`text-lg font-semibold ${recommendation.color}`}>
                          {recommendation.text}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Exchanges Section */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span>🏪</span>
            Dónde Comprar en Ontario
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {ONTARIO_EXCHANGES.map((exchange) => (
              <div
                key={exchange.name}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all"
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {exchange.name}
                </h3>
                <p className="text-purple-200 mb-4">
                  {exchange.description}
                </p>
                
                <ul className="space-y-2 mb-4">
                  {exchange.features.map((feature, index) => (
                    <li key={index} className="text-green-300 flex items-center gap-2">
                      <span>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={exchange.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  Visitar {exchange.name} →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6">
          <p className="text-yellow-200 text-sm">
            ⚠️ <strong>Aviso:</strong> Esta información es solo educativa. Las criptomonedas son inversiones de alto riesgo. 
            Siempre investiga y consulta con un asesor financiero antes de invertir.
          </p>
        </div>
      </div>
    </main>
  )
}
