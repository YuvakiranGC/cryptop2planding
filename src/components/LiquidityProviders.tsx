'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { images } from '@/lib/images'
import { Building2, TrendingUp, Scale, Shield, BarChart3 } from 'lucide-react'

export function LiquidityProviders() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-red-50 to-red-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="bg-red-600 text-white mb-4 flex items-center gap-2 w-fit mx-auto">
            <Building2 className="w-4 h-4" />
            Liquidity Providers
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Earn by Providing Liquidity
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our network of liquidity providers and earn competitive returns by filling trading orders.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold mb-6">Why Become a Liquidity Provider?</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: TrendingUp,
                    title: 'High Returns',
                    desc: 'Earn up to 15% APY by providing liquidity to our trading pools',
                    highlight: 'Up to 15% APY'
                  },
                  {
                    icon: Scale,
                    title: 'Flexible Capital',
                    desc: 'Deploy any amount of USDC and withdraw anytime without penalties',
                    highlight: 'No Lock-up Period'
                  },
                  {
                    icon: Shield,
                    title: 'Risk Management',
                    desc: 'Advanced algorithms protect your capital with automated risk controls',
                    highlight: 'Protected Capital'
                  },
                  {
                    icon: BarChart3,
                    title: 'Real-time Analytics',
                    desc: 'Track your earnings and performance with detailed dashboards',
                    highlight: 'Live Dashboard'
                  }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow"
                  >
                    <item.icon className="w-10 h-10 text-red-600 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-lg">{item.title}</h4>
                        <Badge variant="secondary" className="bg-red-100 text-red-800">
                          {item.highlight}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 shadow-xl bg-white">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Start Earning Today</CardTitle>
                <p className="text-muted-foreground">Join 1,000+ liquidity providers</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div 
                  className="h-48 bg-cover bg-center rounded-lg"
                  style={{ backgroundImage: `url(${images.trading})` }}
                />
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="font-medium">Current APY</span>
                    <span className="text-2xl font-bold text-green-600">12.5%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="font-medium">Total Liquidity</span>
                    <span className="text-xl font-bold text-blue-600">$25.8M</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="font-medium">Active Providers</span>
                    <span className="text-xl font-bold text-purple-600">1,247</span>
                  </div>
                </div>
                
                <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-6">
                  Become a Liquidity Provider
                </Button>
                
                <p className="text-sm text-muted-foreground text-center">
                  * Returns are variable and depend on trading volume and market conditions
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}