'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useState, useEffect } from 'react'
import { BarChart3, Circle } from 'lucide-react'

interface Order {
  id: string
  type: 'buy' | 'sell'
  amount: number
  price: number
  total: number
  status: 'pending' | 'partial' | 'filled'
}

export function OrderBook() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const mockOrders: Order[] = [
      { id: '1', type: 'buy', amount: 1000, price: 1.002, total: 1002, status: 'pending' },
      { id: '2', type: 'buy', amount: 2500, price: 1.001, total: 2502.5, status: 'partial' },
      { id: '3', type: 'buy', amount: 5000, price: 1.000, total: 5000, status: 'filled' },
      { id: '4', type: 'sell', amount: 3000, price: 0.999, total: 2997, status: 'pending' },
      { id: '5', type: 'sell', amount: 1500, price: 0.998, total: 1497, status: 'partial' },
      { id: '6', type: 'sell', amount: 4000, price: 0.997, total: 3988, status: 'filled' },
    ]
    setOrders(mockOrders)
  }, [])

  const buyOrders = orders.filter(o => o.type === 'buy').sort((a, b) => b.price - a.price)
  const sellOrders = orders.filter(o => o.type === 'sell').sort((a, b) => a.price - b.price)

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="bg-blue-100 text-blue-800 mb-4 flex items-center gap-2 w-fit mx-auto">
            <BarChart3 className="w-4 h-4" />
            Live Order Book
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Real-Time Market Depth
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch live buy and sell orders as they come in. See market depth and current spreads.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Circle className="w-3 h-3 fill-green-500 text-green-500" />
                  Buy Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <div className="grid grid-cols-3 gap-4 text-sm font-medium text-muted-foreground pb-2 border-b">
                    <span>Amount</span>
                    <span>Price</span>
                    <span>Total</span>
                  </div>
                  
                  {buyOrders.map((order, idx) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className={`grid grid-cols-3 gap-4 py-2 px-2 rounded text-sm hover:bg-green-50 transition-colors ${
                        order.status === 'filled' ? 'opacity-60' : ''
                      }`}
                    >
                      <span className="font-medium">
                        {order.amount.toLocaleString()}
                        {order.status === 'partial' && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            Partial
                          </Badge>
                        )}
                      </span>
                      <span className="text-green-600 font-bold">
                        ${order.price.toFixed(3)}
                      </span>
                      <span className="text-muted-foreground">
                        ${order.total.toLocaleString()}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Circle className="w-3 h-3 fill-red-500 text-red-500" />
                  Sell Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <div className="grid grid-cols-3 gap-4 text-sm font-medium text-muted-foreground pb-2 border-b">
                    <span>Amount</span>
                    <span>Price</span>
                    <span>Total</span>
                  </div>
                  
                  {sellOrders.map((order, idx) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className={`grid grid-cols-3 gap-4 py-2 px-2 rounded text-sm hover:bg-red-50 transition-colors ${
                        order.status === 'filled' ? 'opacity-60' : ''
                      }`}
                    >
                      <span className="font-medium">
                        {order.amount.toLocaleString()}
                        {order.status === 'partial' && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            Partial
                          </Badge>
                        )}
                      </span>
                      <span className="text-red-600 font-bold">
                        ${order.price.toFixed(3)}
                      </span>
                      <span className="text-muted-foreground">
                        ${order.total.toLocaleString()}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card className="inline-block px-8 py-6 bg-gradient-to-r from-red-50 to-red-100">
            <CardContent className="p-0">
              <div className="flex items-center gap-8">
                <div>
                  <div className="text-sm text-muted-foreground">Current Spread</div>
                  <div className="text-2xl font-bold text-red-600">0.003</div>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div>
                  <div className="text-sm text-muted-foreground">24h Volume</div>
                  <div className="text-2xl font-bold">$2.5M</div>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div>
                  <div className="text-sm text-muted-foreground">Active Orders</div>
                  <div className="text-2xl font-bold text-blue-600">47</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}