'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Gem, TrendingUp, Users, RotateCcw, Globe, Zap, BarChart3 } from 'lucide-react'

export function Statistics() {
  const stats = [
    {
      icon: Gem,
      label: 'Total Value Locked',
      value: '$125.8M',
      change: '+12.5%',
      positive: true
    },
    {
      icon: TrendingUp,
      label: '24h Trading Volume',
      value: '$2.5M',
      change: '+8.2%',
      positive: true
    },
    {
      icon: Users,
      label: 'Active Traders',
      value: '10,247',
      change: '+15.3%',
      positive: true
    },
    {
      icon: RotateCcw,
      label: 'Orders Filled',
      value: '847',
      change: '+22.1%',
      positive: true
    },
    {
      icon: Globe,
      label: 'Countries Served',
      value: '89',
      change: '+5',
      positive: true
    },
    {
      icon: Zap,
      label: 'Avg. Settlement Time',
      value: '2.3s',
      change: '-0.5s',
      positive: true
    }
  ]

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 to-red-900 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="bg-white text-red-800 mb-4 flex items-center gap-2 w-fit mx-auto">
            <BarChart3 className="w-4 h-4" />
            Platform Statistics
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Our platform continues to grow, serving traders and liquidity providers worldwide with industry-leading performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <stat.icon className="w-12 h-12 mb-4 text-white" />
                  <div className="text-3xl md:text-4xl font-bold mb-2 text-white">
                    {stat.value}
                  </div>
                  <div className="text-red-100 mb-3 font-medium">
                    {stat.label}
                  </div>
                  <Badge 
                    variant="secondary"
                    className={`${
                      stat.positive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {stat.change}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="bg-gradient-to-r from-red-600 to-red-700 border-0 inline-block">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Join the P2P Revolution
              </h3>
              <p className="text-red-100 mb-6 max-w-2xl">
                Be part of the next generation of decentralized trading. 
                Start trading USDC with zero intermediaries and maximum control.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-red-700 px-8 py-3 rounded-full font-semibold hover:bg-red-50 transition-colors"
                >
                  Start Trading Now
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-red-700 transition-colors"
                >
                  Learn More
                </motion.button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}