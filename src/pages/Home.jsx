/* ------------------------------------------------------------------
   Home page.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { Hero } from '../components/sections/Hero'
import { SiteHighlights } from '../components/sections/SiteHighlights'
import { BusinessStats } from '../components/sections/BusinessStats'
import { ServicesOverview } from '../components/sections/ServicesOverview'
import { FeaturedProjects } from '../components/sections/FeaturedProjects'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'
import { WorkProcess } from '../components/sections/WorkProcess'
import { Testimonials } from '../components/sections/Testimonials'
import { FAQ } from '../components/sections/FAQ'
import { business, siteMetadata } from '../data/business'

export default function Home() {
  return (
    <>
      <Head
        title={business.name}
        description={siteMetadata.description}
        path="/"
      />
      <BusinessSchema />
      <main className="relative">
        <Hero />
        <SiteHighlights />
        <BusinessStats />
        <ServicesOverview />
        <FeaturedProjects />
        <WhyChooseUs />
        <WorkProcess />
        <Testimonials />
        <FAQ />
      </main>
    </>
  )
}
