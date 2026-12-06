import { createContext } from 'react'

// Provides the section id so SectionHead can label the <section> via aria-labelledby.
export const SectionContext = createContext('')

// Page section shell: consistent width, spacing and landmark labelling.
export function Section({ id, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <SectionContext.Provider value={id}>{children}</SectionContext.Provider>
    </section>
  )
}
