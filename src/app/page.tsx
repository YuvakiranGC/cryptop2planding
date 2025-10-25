import { Hero } from '@/components/Hero'
import { TradingSection } from '@/components/TradingSection'
import { LiquidityProviders } from '@/components/LiquidityProviders'
import { OrderBook } from '@/components/OrderBook'
import { Statistics } from '@/components/Statistics'
import { TrustSecurity } from '@/components/TrustSecurity'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <TradingSection />
      <LiquidityProviders />
      <OrderBook />
      <Statistics />
      <TrustSecurity />
      <Footer />
    </div>
  );
}
