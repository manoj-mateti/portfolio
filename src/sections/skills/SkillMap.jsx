import { useState } from 'react'
import { LuBot, LuCode, LuDatabase, LuMonitor, LuShieldCheck, LuWrench } from 'react-icons/lu'
import { Section, SectionHead, Card, Pill } from '../../components/ui/index.js'
import { Bubbles } from './Bubbles.jsx'
import { skillGroups } from '../../data.js'

const ICONS = { code: LuCode, monitor: LuMonitor, database: LuDatabase, bot: LuBot, wrench: LuWrench, shield: LuShieldCheck }

export function SkillMap() {
  const [cluster, setCluster] = useState('all')
  return (
    <Section id="skills">
      <SectionHead eyebrow="Toolbox" title={<>The <span className="text-gradient">stack</span> I reach for.</>}>
        Most of my day is React, TypeScript and Redux; I care about performance, accessibility and clean component architecture.
      </SectionHead>
      <Card className="!p-0">
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-4">
          <span className="mr-1 font-mono text-xs text-muted">cluster:</span>
          {[{ id: 'all', name: 'All' }, ...skillGroups].map(g => {
            const on = cluster === g.id
            return (
              <button key={g.id} onClick={() => setCluster(g.id)} aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors ${on ? 'border-transparent bg-fg text-bg' : 'border-line bg-card2 text-muted hover:text-fg'}`}>
                {g.color && <span className="h-2 w-2 rounded-full" style={{ background: g.color }} />}{g.name}
              </button>
            )
          })}
          <span className="ml-auto hidden font-mono text-[11px] text-subtle sm:block">grab {'\u00B7'} fling {'\u00B7'} hover to repel</span>
        </div>
        <Bubbles cluster={cluster} />
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = ICONS[g.icon]
          return (
            <Card key={g.id} delay={0.05 * i}>
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2" style={{ color: g.color }}><Icon size={20} aria-hidden /></span>
                <div className="min-w-0 flex-1"><p className="font-display text-lg font-semibold">{g.name}</p><p className="text-sm text-muted">{g.sub}</p></div>
                <span className="font-mono text-xs text-subtle">{g.items.length}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">{g.items.map(s => <Pill key={s}>{s}</Pill>)}</div>
            </Card>
          )
        })}
        <div className="rounded-2xl border border-dashed border-line p-6">
          <p className="font-display text-lg font-semibold">Always learning</p>
          <p className="mt-3 leading-relaxed text-muted">AI agents, retrieval pipelines and the tooling around them are where my curiosity is right now, alongside frontend system design.</p>
        </div>
      </div>
    </Section>
  )
}
