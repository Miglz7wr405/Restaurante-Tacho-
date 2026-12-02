import { AppShell } from './components/layout/AppShell'
import { CozidoBand } from './components/home/CozidoBand'
import { Favorites } from './components/home/Favorites'
import { Gallery } from './components/home/Gallery'
import { HeroVideo } from './components/home/HeroVideo'
import { InstagramStrip } from './components/home/InstagramStrip'
import { MenuShowcase } from './components/home/MenuShowcase'
import { NewsGrid } from './components/home/NewsGrid'
import { Reservation } from './components/home/Reservation'
import { VideosReview } from './components/home/VideosReview'

export default function App() {
  return (
    <AppShell>
      <HeroVideo />
      <Favorites />
      <MenuShowcase />
      <CozidoBand />
      <Gallery />
      <Reservation />
      <VideosReview />
      <NewsGrid />
      <InstagramStrip />
    </AppShell>
  )
}
