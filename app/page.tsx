import { About } from '@/components/home/about'
import { ContactCta } from '@/components/home/contact-cta'
import { Hero } from '@/components/home/hero'
import { Jurisdictions } from '@/components/home/juridisction'
import { PracticeAreas } from '@/components/home/practicce-areas'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Contact2Icon } from 'lucide-react'

const Page = () => {
  return (
    <div>
      <SiteHeader />
      <main className='mt-20'>
        <Hero/>
        <About/>
        <Jurisdictions/>
        <PracticeAreas/>
        <ContactCta/>
      </main>
      <SiteFooter/>
    </div>
  )
}

export default Page
