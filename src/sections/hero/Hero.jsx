import { motion, useReducedMotion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import { LuMapPin } from 'react-icons/lu'
import { rise } from '../../lib/motion.js'
import Background from '../../components/effects/Background.jsx'
import { RotatingPhrase } from './RotatingPhrase.jsx'
import { SkillOrbit } from './SkillOrbit.jsx'
import { profile } from '../../data.js'

export function Hero({ ready = true }) {
  const reduce = useReducedMotion()
  const parts = profile.name.split(' ')
  const last = parts.pop(), first = parts.join(' ')
  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <Background />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <motion.div {...rise(0.15, reduce, ready)} className="flex flex-wrap items-center gap-5 text-muted">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-fg">
              <span className="relative flex h-2 w-2"><span aria-hidden className="absolute inset-0 rounded-full bg-emerald-400" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} /><span className="relative h-2 w-2 rounded-full bg-emerald-400" /></span>{profile.role} @ {profile.company}
            </p>
            <p className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-xs text-muted sm:text-sm"><LuMapPin size={14} aria-hidden />{profile.location}</p>
          </motion.div>
          <h1 className="mt-8 whitespace-nowrap font-display text-[2.6rem] font-bold leading-[1.05] sm:text-7xl lg:text-[5rem]">
            <motion.span {...rise(0.3, reduce, ready)} className="block">{first}</motion.span>
            <motion.span {...rise(0.45, reduce, ready)} className="block"><span className="bg-[linear-gradient(100deg,var(--accent)_0%,var(--accent-2)_50%,var(--accent-3)_100%)] bg-clip-text text-transparent">{last}</span><span className="text-accent3">.</span></motion.span>
          </h1>
          <motion.p {...rise(0.65, reduce, ready)} className="mt-8 text-2xl font-normal text-muted sm:text-3xl">{profile.role} at {profile.company}. I build <RotatingPhrase /></motion.p>
          <motion.p {...rise(0.8, reduce, ready)} className="mt-6 max-w-xl text-xl leading-relaxed text-muted/80">{profile.bio}</motion.p>
          <motion.div {...rise(0.95, reduce, ready)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex h-14 items-center gap-2 rounded-full bg-fg/70 px-7 font-semibold text-bg shadow-xl shadow-accent/20 transition hover:bg-fg/80">
              View work <FiArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href={profile.resume} download className="inline-flex h-14 items-center gap-2 rounded-full border border-line bg-white/60 px-7 font-semibold text-fg transition hover:border-accent dark:bg-white/5">
              <FiDownload size={16} aria-hidden /> Download résumé
            </a>
            <ul className="ml-1 flex items-center gap-1" aria-label="Social links">
              {[[FaGithub, 'GitHub', profile.links.github], [FaLinkedin, 'LinkedIn', profile.links.linkedin], [SiLeetcode, 'LeetCode', profile.links.leetcode]].map(([Icon, label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-card hover:text-fg"><Icon size={22} aria-hidden /></a></li>
              ))}
            </ul>
          </motion.div>
        </div>
        <SkillOrbit ready={ready} />
      </div>
    </section>
  )
}
