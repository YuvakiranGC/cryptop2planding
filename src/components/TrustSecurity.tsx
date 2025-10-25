'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { images } from '@/lib/images'
import { Shield, Lock, Search, Zap, Award, CreditCard, MapPin } from 'lucide-react'

export function TrustSecurity() {
  const securityFeatures = [
    {
      icon: Lock,
      title: 'Smart Contract Security',
      desc: 'All funds are protected by audited smart contracts with multi-signature requirements.',
      highlight: 'Audited by CertiK'
    },
    {
      icon: Shield,
      title: 'Insurance Coverage',
      desc: 'Platform funds are insured up to $10M against smart contract risks and hacks.',
      highlight: '$10M Coverage'
    },
    {
      icon: Search,
      title: 'KYC & AML Compliance',
      desc: 'Full regulatory compliance with automated KYC/AML screening for all users.',
      highlight: 'Fully Compliant'
    },
    {
      icon: Zap,
      title: 'Real-time Monitoring',
      desc: '24/7 system monitoring with instant alerts for any suspicious activities.',
      highlight: '24/7 Monitoring'
    }
  ]

  const certifications = [
    { name: 'SOC 2 Type II', icon: Award },
    { name: 'ISO 27001', icon: Lock },
    { name: 'PCI DSS', icon: CreditCard },
    { name: 'GDPR Compliant', icon: MapPin }
  ]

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
          <Badge className="bg-green-100 text-green-800 mb-4 flex items-center gap-2 w-fit mx-auto">
            <Shield className="w-4 h-4" />
            Trust & Security
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Your Security is Our Priority
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built with enterprise-grade security and compliance standards to protect your assets and personal information.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {securityFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <feature.icon className="w-10 h-10 text-red-600 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{feature.title}</h3>
                          <Badge className="bg-red-100 text-red-800">
                            {feature.highlight}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{feature.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Security Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div 
                  className="h-48 bg-cover bg-center rounded-lg"
                  style={{ backgroundImage: `url(${images.security})` }}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">0</div>
                    <div className="text-sm text-muted-foreground">Security Breaches</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">99.99%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">$10M</div>
                    <div className="text-sm text-muted-foreground">Insurance</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">24/7</div>
                    <div className="text-sm text-muted-foreground">Monitoring</div>
                  </div>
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
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Certifications & Compliance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-muted rounded-xl hover:shadow-md transition-shadow"
              >
                <cert.icon className="w-10 h-10 mb-3 text-red-600" />
                <div className="font-semibold text-sm">{cert.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}