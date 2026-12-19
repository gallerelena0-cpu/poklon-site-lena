import React from 'react'

import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { CatalogSection } from './components/CatalogSection'
import { StoneCollection } from './components/StoneCollection'
import { EditorialSections } from './components/EditorialSections'
import { EstimateSection } from './components/EstimateSection'
import { ContactsAndFooter } from './components/ContactsAndFooter'

type Props = Partial<typeof args> & { onSubmitEstimate?: () => void }

export default function Home(props: Props) {
  const { heroTitle, heroSubtitle, estimate, onSubmitEstimate } = { ...args, ...props }
  return (
    <div id="top" className="w-full bg-night font-sans text-bone selection:bg-copper selection:text-bone">
      <Header />
      <Hero title={heroTitle} subtitle={heroSubtitle} />
      <main>
        <CatalogSection />
        <StoneCollection />
        <EditorialSections />
        <EstimateSection initialState={estimate} onSubmit={onSubmitEstimate} />
        <ContactsAndFooter />
      </main>
    </div>
  )
}

export const args = {
  heroTitle: 'Высечено в камне.\nСохранено навсегда.',
  heroSubtitle: 'Памятники из гранита и цветного камня ручной работы — от эскиза до установки. С 2003 года.',
  estimate: 'form',
}

export const argTypes = {
  heroTitle: { control: 'text' },
  heroSubtitle: { control: 'text' },
  estimate: { control: 'radio', options: ['form', 'submitted'] },
}
