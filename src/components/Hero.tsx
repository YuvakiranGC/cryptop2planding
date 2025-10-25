'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Rocket, TrendingUp, Users, Zap } from 'lucide-react'
import LiquidEther from './LiquidEther'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0">
        <LiquidEther
          colors={['#DC2626', '#991B1B', '#FCA5A5']}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <Badge variant="secondary" className="bg-white/90 text-red-800 px-4 py-2 flex items-center gap-2 w-fit mx-auto backdrop-blur-sm">
            <Rocket className="w-4 h-4" />
            Decentralized P2P Trading
          </Badge>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Trade USDC
            <br />
            <span className="text-white/80">Peer-to-Peer</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
          >
            The most secure and efficient way to buy and sell USDC directly with other traders. 
            Zero intermediaries, maximum control.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="lg" 
              className="bg-white/95 text-red-700 hover:bg-white px-8 py-4 text-lg font-semibold backdrop-blur-sm"
            >
              Start Trading Now
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/80 text-white hover:bg-white/20 hover:backdrop-blur-sm px-8 py-4 text-lg font-semibold backdrop-blur-sm"
            >
              Become a Liquidity Provider
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">$2.5M+</div>
              <div className="text-white/80">Daily Volume</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">10,000+</div>
              <div className="text-white/80">Active Traders</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">99.9%</div>
              <div className="text-white/80">Uptime</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 2 }}
        className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"
      />
    </section>
  )
}