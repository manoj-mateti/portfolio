import { LuArrowUpRight, LuBot, LuBriefcase, LuBug, LuCheckCheck, LuClock, LuCode, LuGraduationCap, LuMapPin, LuShieldCheck, LuSparkles } from 'react-icons/lu'
import { Section, SectionHead, Card } from '../components/ui/index.js'
import { CountUp } from '../components/CountUp.jsx'
import { LocalTime } from '../components/LocalTime.jsx'
import { profile, about } from '../data.js'

const CardTop = ({ label, Icon }) => (
  <div className="flex items-center justify-between text-muted">
    <span className="font-mono text-xs uppercase tracking-widest">{label}</span>
    <Icon size={18} aria-hidden />
  </div>
)

const STEP_ICONS = { check: LuCheckCheck, bug: LuBug, shield: LuShieldCheck }

export function About() {
  const firstName = profile.name.split(' ')[0]
  const city = profile.location.split(',')[0]
  return (
    <Section id="about">
      <SectionHead eyebrow="About" title={<>Engineer first, <span className="text-gradient">builder</span> always.</>}>
        {about.intro}
      </SectionHead>

      <div className="grid auto-rows-[minmax(0,auto)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Card className="col-span-2 lg:row-span-2">
          <div className="flex h-full flex-col gap-6">
            <div className="flex items-center gap-5 sm:gap-6">
              <img src="/profile.png" alt={`Portrait of ${profile.name}`} width="144" height="144" loading="lazy" decoding="async"
                className="h-28 w-28 shrink-0 rounded-2xl object-cover ring-1 ring-line sm:h-36 sm:w-36" style={{ objectPosition: '50% 25%' }} />
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Hi, I{'’'}m {firstName}.</h3>
                <p className="mt-1 text-muted">{profile.role}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="chip inline-flex items-center gap-1"><LuMapPin size={12} aria-hidden />{profile.location}</span>
                  <span className="chip inline-flex items-center gap-1"><LuBriefcase size={12} aria-hidden />{profile.company}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-5">
              <p className="leading-relaxed text-muted">{about.summary}</p>
              <p className="text-sm leading-relaxed text-subtle">{about.detail}</p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2 sm:col-span-1" delay={0.05}>
          <div className="flex h-full flex-col justify-between gap-6">
            <CardTop label="Now" Icon={LuBriefcase} />
            <div>
              <p className="font-display text-2xl font-semibold">{profile.company}</p>
              <p className="mt-1 text-sm text-muted">{profile.role}</p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2 sm:col-span-1" delay={0.1}>
          <div className="flex h-full flex-col justify-between gap-6">
            <CardTop label={city} Icon={LuClock} />
            <div>
              <LocalTime />
              <p className="mt-1 text-sm text-muted">Local time {'\u00B7'} IST (UTC+5:30)</p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2" delay={0.15}>
          <div className="flex h-full flex-col justify-between gap-5">
            <CardTop label="Also building" Icon={LuSparkles} />
            <div>
              <p className="font-display text-xl font-semibold leading-snug">{about.building}</p>
              <a href="#projects" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                See the projects <LuArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </div>
        </Card>

        {about.stats.map((s, i) => (
          <Card key={s.label} className="col-span-1" delay={0.05 * i}>
            <div className="flex h-full flex-col justify-between gap-3">
              <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="text-gradient"><CountUp value={s.value} suffix={s.suffix} /></span>
              </p>
              <div>
                <p className="text-sm font-medium text-fg">{s.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-subtle">{s.detail}</p>
              </div>
            </div>
          </Card>
        ))}

        <Card className="col-span-2" delay={0.05}>
          <div className="flex h-full items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2 text-accent2"><LuGraduationCap size={20} aria-hidden /></span>
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold">{about.education.school}</p>
              <p className="text-sm text-muted">{about.education.degree}</p>
              <p className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="chip">{about.education.start} {'\u2013'} {about.education.end}</span>
                <span className="chip text-fg">{about.education.grade}</span>
              </p>
            </div>
          </div>
        </Card>

        <Card className="col-span-2" delay={0.1}>
          <div className="flex h-full items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2 text-amber-400"><LuCode size={20} aria-hidden /></span>
            <div>
              <p className="font-display text-lg font-semibold">Problem solver</p>
              <p className="text-sm text-muted">{about.problemSolver}</p>
              <a href={profile.links.leetcode} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                LeetCode <LuArrowUpRight size={14} aria-hidden /><span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Card>

        <Card className="col-span-2 lg:col-span-4" delay={0.05}>
          <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-card2 text-accent3"><LuBot size={20} aria-hidden /></span>
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold">{about.aiView.title}</p>
                <p className="mt-1 leading-relaxed text-muted">{about.aiView.text}</p>
              </div>
            </div>
            <ol className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {about.aiView.steps.map((s, i) => {
                const Icon = STEP_ICONS[s.icon]
                return (
                  <li key={s.label} className="flex items-center gap-3 rounded-xl border border-line bg-card2 px-4 py-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={18} aria-hidden /></span>
                    <span className="min-w-0">
                      <span className="block font-display font-semibold">{i + 1}. {s.label}</span>
                      <span className="block text-sm text-muted">{s.detail}</span>
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>
        </Card>
      </div>
    </Section>
  )
}
