import LaptopHero from '../components/LaptopHero'
import { IntroText, DetailsText } from '../components/Showcase'
import SiteTour from '../components/SiteTour'
import Hero from '../components/Hero'
import VideoShowcase from '../components/VideoShowcase'
import Featured from '../components/Featured'
import Rooms from '../components/Rooms'
import Collection from '../components/Collection'
import Woods from '../components/Woods'
import Reviews from '../components/Reviews'
import TrustBar from '../components/TrustBar'

// Top of the page, on plain white (like fn.mp4):
//   laptop photo → bold heading → our own self-playing store tour → text.
export function HomeTop() {
  return (
    <div className="top">
      <LaptopHero />
      <IntroText />
      <SiteTour />
      <DetailsText />
    </div>
  )
}

// The store itself, shown inside the board below (same order as the reference):
// room with price tags → wide photo + brand name → (L)(U)(X)(E) strip + featured
// → four woods → rooms → collection → reviews → trust bar.
export default function Home() {
  return (
    <>
      <Hero />
      <VideoShowcase />
      <Featured />
      <Woods />
      <Rooms />
      <Collection mode="carousel" />
      <Reviews />
      <TrustBar />
    </>
  )
}
