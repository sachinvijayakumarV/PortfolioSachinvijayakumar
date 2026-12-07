import { motion } from 'framer-motion';
import { experience, type Experience as ExperienceType } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

export default function Experience() {
  return (
    <>
      <SectionHeading
        kicker="Career"
        title="Experience"
        aside={<p className="max-w-xs text-sm text-mist">Where I have worked, what I built, and where I am now.</p>}
      />

      <ol className="relative mx-auto max-w-3xl pl-10 md:pl-0">
        <span aria-hidden className="absolute top-2 bottom-2 left-2 w-px bg-white/10 md:left-0" />
        <div className="space-y-10">
          {experience.map((e, i) => (
            <ExperienceItem key={e.company} experience={e} index={i} />
          ))}
        </div>
      </ol>
    </>
  );
}

function ExperienceItem({ experience: e, index }: { experience: ExperienceType; index: number }) {
  const current = e.status === 'Currently Working';
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
      className="relative pl-8 md:pl-0"
    >
      <span
        aria-hidden
        className={`absolute left-2 top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 md:left-0 ${
          current ? 'border-crimson-2 bg-crimson shadow-[0_0_18px_rgba(229,19,43,0.8)]' : 'border-white/25 bg-ink'
        }`}
      />
      <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-2xl tracking-wide text-bone sm:text-3xl">
            {e.company}
            {e.role ? <span className="ml-3 align-middle font-sans text-sm font-semibold text-mist">- {e.role}</span> : null}
          </h3>
          {e.period ? <p className="text-xs font-bold uppercase tracking-[0.22em] text-smoke">{e.period}</p> : null}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {current ? (
            <span className="rounded-full bg-crimson px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">Currently Working</span>
          ) : null}
          {e.place ? <span className="text-xs text-mist">{e.place}</span> : null}
        </div>
        <ul className="mt-5 space-y-2.5">
          {e.points.map((p) => (
            <li key={p} className="flex gap-3 text-sm leading-relaxed text-bone/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
