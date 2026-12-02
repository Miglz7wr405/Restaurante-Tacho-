import { AppShell } from './components/layout/AppShell'
import { About } from './components/home/About'
import { CozidoBand } from './components/home/CozidoBand'
import { DishMosaic } from './components/home/DishMosaic'
import { Gallery } from './components/home/Gallery'
import { HeroSlider } from './components/home/HeroSlider'
import { InstagramStrip } from './components/home/InstagramStrip'
import { Marquee } from './components/home/Marquee'
import { MenuShowcase } from './components/home/MenuShowcase'
import { NewsGrid } from './components/home/NewsGrid'
import { Reservation } from './components/home/Reservation'
import { Services } from './components/home/Services'
import { VideosReview } from './components/home/VideosReview'

export default function App() {
  return (
    <AppShell>
      <HeroSlider />
      <About />
      <DishMosaic />
      <MenuShowcase />
      <Marquee />
      <Services />
      <CozidoBand />
      <Gallery />
      <Reservation />
      <VideosReview />
      <NewsGrid />
      <InstagramStrip />
    </AppShell>
  )
}
