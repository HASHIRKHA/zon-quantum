import HeroSection  from '@/components/sections/HeroSection'
import FeatureBar   from '@/components/sections/FeatureBar'
import ScrollStory  from '@/components/sections/ScrollStory'
import CardShowcase from '@/components/sections/CardShowcase'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeatureBar />
      <ScrollStory />
      <CardShowcase />
    </main>
  )
}
