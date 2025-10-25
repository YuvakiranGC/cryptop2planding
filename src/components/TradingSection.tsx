'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Briefcase, Lock, Zap, DollarSign, Globe, TrendingUp, TrendingDown } from 'lucide-react'

export function TradingSection() {
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy')
  const [amount, setAmount] = useState('')
  const [price, setPrice] = useState('')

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
          <Badge className="bg-red-100 text-red-800 mb-4 flex items-center gap-2 w-fit mx-auto">
            <Briefcase className="w-4 h-4" />
            Trade USDC
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Place Your Order
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Simple, secure, and instant USDC trading. Set your price and let our liquidity providers fill your orders.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Create Order</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant={orderType === 'buy' ? 'default' : 'outline'}
                    onClick={() => setOrderType('buy')}
                    className={`flex items-center gap-2 ${orderType === 'buy' ? 'bg-green-600 hover:bg-green-700' : ''}`}
                  >
                    <TrendingUp className="w-4 h-4" />
                    Buy USDC
                  </Button>
                  <Button
                    variant={orderType === 'sell' ? 'default' : 'outline'}
                    onClick={() => setOrderType('sell')}
                    className={`flex items-center gap-2 ${orderType === 'sell' ? 'bg-red-600 hover:bg-red-700' : ''}`}
                  >
                    <TrendingDown className="w-4 h-4" />
                    Sell USDC
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (USDC)</Label>
                  <Input
                    id="amount"
                    placeholder="1000.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="price">Price per USDC</Label>
                  <Input
                    id="price"
                    placeholder="1.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="text-lg"
                  />
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total:</span>
                    <span className="text-xl font-bold">
                      ${amount && price ? (parseFloat(amount) * parseFloat(price)).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>
                
                <Button 
                  className={`w-full text-lg py-6 ${
                    orderType === 'buy' 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {orderType === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Why Choose P2P Trading?</h3>
              <div className="space-y-4">
                {[
                  { icon: Lock, title: 'Secure Escrow', desc: 'Your funds are protected by smart contracts' },
                  { icon: Zap, title: 'Instant Settlement', desc: 'Trades execute immediately when matched' },
                  { icon: DollarSign, title: 'Best Rates', desc: 'Competitive pricing from multiple liquidity providers' },
                  { icon: Globe, title: 'Global Access', desc: 'Trade 24/7 from anywhere in the world' }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 p-4 rounded-lg hover:bg-muted transition-colors"
                  >
                    <item.icon className="w-8 h-8 text-red-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}