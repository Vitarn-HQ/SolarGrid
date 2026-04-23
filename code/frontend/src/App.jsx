import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Zap, TrendingUp, Users, DollarSign, Battery, Activity, Leaf } from 'lucide-react'

function App() {
  const [producers, setProducers] = useState([
    { id: 1, name: 'Solar Home A', capacity: 5.2, available: 3.8, price: 0.12, rating: 4.8 },
    { id: 2, name: 'Solar Home B', capacity: 4.0, available: 2.5, price: 0.10, rating: 4.5 },
    { id: 3, name: 'Solar Farm C', capacity: 15.0, available: 8.2, price: 0.08, rating: 4.9 },
    { id: 4, name: 'Solar Home D', capacity: 3.5, available: 1.2, price: 0.11, rating: 4.2 },
  ])
  const [isTrading, setIsTrading] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isTrading) {
        setProducers(prev => prev.map(producer => ({
          ...producer,
          available: Math.max(0, Math.min(producer.capacity, producer.available + (Math.random() - 0.5) * 0.5))
        })))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isTrading])

  const handlePurchase = (producerId, amount) => {
    setProducers(prev => prev.map(p => 
      p.id === producerId ? { ...p, available: Math.max(0, p.available - amount) } : p
    ))
  }

  const totalCapacity = producers.reduce((acc, p) => acc + p.capacity, 0)
  const totalAvailable = producers.reduce((acc, p) => acc + p.available, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-amber-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4"
          >
            SolarGrid
          </motion.h1>
          <p className="text-gray-400 text-lg">Residential Solar Energy Sharing Marketplace</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Sun className="w-5 h-5 text-amber-400" />
                Energy Market
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isTrading ? 360 : 0 }}
                  transition={{ duration: 15, repeat: isTrading ? Infinity : 0, ease: "linear" }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4"
                >
                  <Zap className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{totalAvailable.toFixed(1)}</div>
                <div className="text-gray-400">kWh Available</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span className="text-sm">Producers</span>
                  </div>
                  <span className="text-amber-400 text-sm">{producers.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-orange-400" />
                    <span className="text-sm">Total Capacity</span>
                  </div>
                  <span className="text-orange-400 text-sm">{totalCapacity} kW</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">Trading</span>
                  </div>
                  <span className={isTrading ? 'text-green-400' : 'text-gray-400'} text-sm>
                    {isTrading ? 'Active' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-amber-400" />
                Environmental Impact
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="text-sm font-medium">CO2 Saved Today</div>
                  <div className="text-lg font-bold text-green-400">245 kg</div>
                </div>
                <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <div className="text-sm font-medium">Trees Equivalent</div>
                  <div className="text-lg font-bold text-blue-400">12 trees</div>
                </div>
                <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <div className="text-sm font-medium">Renewable Energy</div>
                  <div className="text-lg font-bold text-amber-400">100%</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Battery className="w-5 h-5 text-amber-400" />
                Energy Producers
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {producers.map((producer) => (
                  <motion.div
                    key={producer.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{producer.name}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm">{producer.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Capacity</span>
                        <span className="text-amber-400">{producer.capacity} kW</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Available</span>
                        <span className="text-orange-400">{producer.available.toFixed(1)} kW</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Price</span>
                        <span className="text-green-400">${producer.price}/kWh</span>
                      </div>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-2 mb-3">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${(producer.available / producer.capacity) * 100}%` }}
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePurchase(producer.id, 1)}
                      disabled={producer.available < 1}
                      className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50"
                    >
                      Purchase 1 kWh
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-amber-400">{producers.length}</div>
            <div className="text-gray-400 text-sm">Active Producers</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-orange-400">{totalAvailable.toFixed(1)}</div>
            <div className="text-gray-400 text-sm">kWh Available</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-yellow-400">IoT</div>
            <div className="text-gray-400 text-sm">Smart Grid</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-green-400">$0.10</div>
            <div className="text-gray-400 text-sm">Avg Price/kWh</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
