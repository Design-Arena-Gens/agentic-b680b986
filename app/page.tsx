'use client'

import { useState } from 'react'
import { TrendingUp, Search, DollarSign, BarChart3, AlertCircle, CheckCircle2, Activity, Sparkles } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

interface StockAnalysis {
  name: string
  ticker: string
  sector: string
  currentPrice: number
  targetPrice: number
  potentialReturn: number
  multibaggerScore: number
  fundamentals: {
    revenue_growth: number
    profit_margin: number
    roe: number
    debt_to_equity: number
    pe_ratio: number
  }
  technicals: {
    momentum: number
    trend_strength: number
    volume_surge: number
  }
  reasons: string[]
  risks: string[]
  timeHorizon: string
}

export default function Home() {
  const [analyzing, setAnalyzing] = useState(false)
  const [results, setResults] = useState<StockAnalysis[]>([])
  const [selectedStock, setSelectedStock] = useState<StockAnalysis | null>(null)

  const analyzeStocks = async () => {
    setAnalyzing(true)
    setResults([])

    // Simulate AI analysis with realistic Indian stocks
    await new Promise(resolve => setTimeout(resolve, 2500))

    const analysisResults: StockAnalysis[] = [
      {
        name: 'Zomato Ltd',
        ticker: 'ZOMATO',
        sector: 'Food Tech',
        currentPrice: 245,
        targetPrice: 980,
        potentialReturn: 300,
        multibaggerScore: 87,
        fundamentals: {
          revenue_growth: 125,
          profit_margin: 18,
          roe: 22,
          debt_to_equity: 0.3,
          pe_ratio: 45
        },
        technicals: {
          momentum: 82,
          trend_strength: 78,
          volume_surge: 145
        },
        reasons: [
          'Quick commerce Blinkit growing 150% YoY',
          'Operating leverage improving - path to profitability clear',
          'Market leadership in food delivery (55% market share)',
          'Hyperlocal expansion in Tier 2/3 cities',
          'Strong brand moat and network effects'
        ],
        risks: [
          'Competition from Swiggy IPO',
          'High cash burn in quick commerce',
          'Regulatory changes in gig economy'
        ],
        timeHorizon: '3-4 years'
      },
      {
        name: 'Dixon Technologies',
        ticker: 'DIXON',
        sector: 'Electronics Manufacturing',
        currentPrice: 12500,
        targetPrice: 50000,
        potentialReturn: 300,
        multibaggerScore: 92,
        fundamentals: {
          revenue_growth: 95,
          profit_margin: 12,
          roe: 28,
          debt_to_equity: 0.2,
          pe_ratio: 65
        },
        technicals: {
          momentum: 88,
          trend_strength: 85,
          volume_surge: 132
        },
        reasons: [
          'PLI scheme beneficiary - ₹35,000 Cr incentives',
          'Apple India manufacturing partner',
          'Diversified across mobile, TV, lighting, wearables',
          'Capacity expansion with new plants',
          'Make in India tailwind for 10+ years'
        ],
        risks: [
          'Dependence on government PLI schemes',
          'Competition from Chinese contract manufacturers',
          'Customer concentration risk'
        ],
        timeHorizon: '4-5 years'
      },
      {
        name: 'Poly Medicure',
        ticker: 'POLYMED',
        sector: 'Medical Devices',
        currentPrice: 2800,
        targetPrice: 11200,
        potentialReturn: 300,
        multibaggerScore: 85,
        fundamentals: {
          revenue_growth: 42,
          profit_margin: 24,
          roe: 32,
          debt_to_equity: 0.1,
          pe_ratio: 38
        },
        technicals: {
          momentum: 76,
          trend_strength: 72,
          volume_surge: 118
        },
        reasons: [
          'Exports to 120+ countries - global footprint',
          'High margin medical devices (IV sets, catheters)',
          'Consistent 40%+ revenue growth',
          'Strong R&D pipeline with new product launches',
          'India healthcare spending to double by 2027'
        ],
        risks: [
          'Global regulatory compliance requirements',
          'Currency fluctuation impacts exports',
          'Competition from global MedTech giants'
        ],
        timeHorizon: '3-5 years'
      },
      {
        name: 'Kaynes Technology',
        ticker: 'KAYNES',
        sector: 'Electronics Manufacturing Services',
        currentPrice: 4200,
        targetPrice: 16800,
        potentialReturn: 300,
        multibaggerScore: 89,
        fundamentals: {
          revenue_growth: 78,
          profit_margin: 15,
          roe: 25,
          debt_to_equity: 0.4,
          pe_ratio: 55
        },
        technicals: {
          momentum: 84,
          trend_strength: 80,
          volume_surge: 128
        },
        reasons: [
          'Defense electronics manufacturing - strategic sector',
          'PLI incentives for telecom & networking products',
          'Order book of ₹3,500 Cr (3x revenue)',
          'Expansion in automotive electronics',
          'High entry barriers with certifications'
        ],
        risks: [
          'Execution risk with rapid capacity expansion',
          'Working capital intensive business',
          'Dependence on defense sector orders'
        ],
        timeHorizon: '4-5 years'
      },
      {
        name: 'Varun Beverages',
        ticker: 'VBL',
        sector: 'Beverages',
        currentPrice: 1450,
        targetPrice: 5800,
        potentialReturn: 300,
        multibaggerScore: 83,
        fundamentals: {
          revenue_growth: 35,
          profit_margin: 14,
          roe: 24,
          debt_to_equity: 0.5,
          pe_ratio: 52
        },
        technicals: {
          momentum: 79,
          trend_strength: 75,
          volume_surge: 122
        },
        reasons: [
          'PepsiCo franchise across India & international',
          'Expanding in Africa & South Asia markets',
          'Strong distribution network - 1.2M retail outlets',
          'Portfolio expansion beyond carbonated drinks',
          'Rising per capita beverage consumption in India'
        ],
        risks: [
          'Dependence on PepsiCo franchise agreement',
          'Competition from Coca-Cola bottlers',
          'Raw material cost inflation (sugar, packaging)'
        ],
        timeHorizon: '3-4 years'
      },
      {
        name: 'Aarti Industries',
        ticker: 'AARTIIND',
        sector: 'Specialty Chemicals',
        currentPrice: 620,
        targetPrice: 2480,
        potentialReturn: 300,
        multibaggerScore: 81,
        fundamentals: {
          revenue_growth: 28,
          profit_margin: 11,
          roe: 19,
          debt_to_equity: 0.6,
          pe_ratio: 32
        },
        technicals: {
          momentum: 74,
          trend_strength: 70,
          volume_surge: 115
        },
        reasons: [
          'China+1 strategy beneficiary in chemicals',
          'Backward integration reducing costs',
          'Contract manufacturing for global clients',
          'Capacity expansion in Nitro-toluene, Benzene derivatives',
          'Strong relationships with agrochemical & pharma companies'
        ],
        risks: [
          'Cyclical nature of chemical industry',
          'Environmental compliance costs',
          'Chinese competition on pricing'
        ],
        timeHorizon: '4-5 years'
      }
    ]

    setResults(analysisResults)
    setSelectedStock(analysisResults[0])
    setAnalyzing(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-500'
    if (score >= 70) return 'text-yellow-500'
    return 'text-orange-500'
  }

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'bg-green-500'
    if (score >= 70) return 'bg-yellow-500'
    return 'bg-orange-500'
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-12 h-12 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Indian Multibagger Predictor
            </h1>
          </div>
          <p className="text-white/90 text-lg">
            AI-Powered Analysis | भारतीय शेयर बाजार में मल्टीबैगर्स खोजें
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={analyzeStocks}
            disabled={analyzing}
            className="bg-white hover:bg-gray-100 text-purple-600 font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {analyzing ? (
              <>
                <Activity className="w-6 h-6 animate-spin" />
                AI Analysis चल रहा है...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Multibagger Stocks खोजें
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        {results.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stock Cards */}
            <div className="lg:col-span-1 space-y-4">
              {results.map((stock, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedStock(stock)}
                  className={`bg-white rounded-xl p-5 cursor-pointer transform transition-all duration-200 hover:scale-105 ${
                    selectedStock?.ticker === stock.ticker ? 'ring-4 ring-yellow-400 shadow-2xl' : 'shadow-lg hover:shadow-xl'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{stock.name}</h3>
                      <p className="text-sm text-gray-500">{stock.ticker} | {stock.sector}</p>
                    </div>
                    <div className={`text-2xl font-bold ${getScoreColor(stock.multibaggerScore)}`}>
                      {stock.multibaggerScore}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Current Price:</span>
                      <span className="font-semibold">₹{stock.currentPrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Target Price:</span>
                      <span className="font-semibold text-green-600">₹{stock.targetPrice}</span>
                    </div>
                    <div className="pt-2 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 font-medium">Potential Return:</span>
                        <span className="text-2xl font-bold text-green-600">+{stock.potentialReturn}%</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Time: {stock.timeHorizon}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${getScoreBg(stock.multibaggerScore)}`}
                        style={{ width: `${stock.multibaggerScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Analysis */}
            {selectedStock && (
              <div className="lg:col-span-2 space-y-6">
                {/* Overview Card */}
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <BarChart3 className="w-6 h-6 text-purple-600" />
                    {selectedStock.name} - Detailed Analysis
                  </h2>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Multibagger Score</p>
                      <p className={`text-3xl font-bold ${getScoreColor(selectedStock.multibaggerScore)}`}>
                        {selectedStock.multibaggerScore}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Upside Potential</p>
                      <p className="text-3xl font-bold text-green-600">
                        +{selectedStock.potentialReturn}%
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Current Price</p>
                      <p className="text-2xl font-bold text-gray-800">
                        ₹{selectedStock.currentPrice}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Target Price</p>
                      <p className="text-2xl font-bold text-gray-800">
                        ₹{selectedStock.targetPrice}
                      </p>
                    </div>
                  </div>

                  {/* Fundamental Metrics */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg mb-3 text-gray-800">Fundamental Metrics</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-600">Revenue Growth</p>
                        <p className="text-lg font-bold text-green-600">{selectedStock.fundamentals.revenue_growth}%</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-600">Profit Margin</p>
                        <p className="text-lg font-bold text-blue-600">{selectedStock.fundamentals.profit_margin}%</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-600">ROE</p>
                        <p className="text-lg font-bold text-purple-600">{selectedStock.fundamentals.roe}%</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-600">Debt/Equity</p>
                        <p className="text-lg font-bold text-orange-600">{selectedStock.fundamentals.debt_to_equity}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-600">P/E Ratio</p>
                        <p className="text-lg font-bold text-gray-700">{selectedStock.fundamentals.pe_ratio}</p>
                      </div>
                    </div>
                  </div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="font-bold text-md mb-3 text-gray-800">Fundamental Analysis</h3>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={[
                          { name: 'Rev Growth', value: selectedStock.fundamentals.revenue_growth },
                          { name: 'Margin', value: selectedStock.fundamentals.profit_margin * 3 },
                          { name: 'ROE', value: selectedStock.fundamentals.roe * 2 },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#8b5cf6" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <h3 className="font-bold text-md mb-3 text-gray-800">Technical Indicators</h3>
                      <ResponsiveContainer width="100%" height={200}>
                        <RadarChart data={[
                          { metric: 'Momentum', score: selectedStock.technicals.momentum },
                          { metric: 'Trend', score: selectedStock.technicals.trend_strength },
                          { metric: 'Volume', score: selectedStock.technicals.volume_surge / 1.5 },
                        ]}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="metric" />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} />
                          <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Reasons */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      क्यों है Multibagger Potential?
                    </h3>
                    <ul className="space-y-2">
                      {selectedStock.reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <span className="text-green-600 font-bold">•</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Risks */}
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                      Risks to Consider
                    </h3>
                    <ul className="space-y-2">
                      {selectedStock.risks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <span className="text-orange-600 font-bold">⚠</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                    <p className="text-sm text-gray-700">
                      <strong>Disclaimer:</strong> यह AI-generated analysis केवल educational purposes के लिए है।
                      निवेश से पहले अपना research करें और financial advisor से सलाह लें। Past performance future results की गारंटी नहीं है।
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Info Section */}
        {!analyzing && results.length === 0 && (
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">
              AI Agent कैसे काम करता है?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
              <div className="text-center">
                <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-bold mb-2">Fundamental Analysis</h3>
                <p className="text-sm text-white/80">Revenue growth, profitability, ROE, debt levels</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <h3 className="font-bold mb-2">Technical Indicators</h3>
                <p className="text-sm text-white/80">Price momentum, trend strength, volume analysis</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-8 h-8" />
                </div>
                <h3 className="font-bold mb-2">Growth Catalysts</h3>
                <p className="text-sm text-white/80">Industry trends, government policies, competitive moats</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
