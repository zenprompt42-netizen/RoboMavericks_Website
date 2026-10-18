import {
  Trophy,
  CircuitBoard,
  Code,
  Blocks,
  Cpu,
} from 'lucide-react';

const skills = [
  { name: 'FLL', icon: Trophy },
  { name: 'Arduino', icon: CircuitBoard },
  { name: 'Python', icon: Code },
  { name: 'Java', icon: Code },
  { name: 'C++', icon: Code },
  { name: 'JavaScript', icon: Code },
  { name: 'Scratch', icon: Blocks },
  { name: 'Hardware', icon: Cpu },
];

export default function SkillsMarquee() {
  const doubled = [...skills, ...skills];
  return (
    <section className="relative py-16 overflow-hidden border-y border-white/5 bg-white/[0.02]">
      <div className="text-center mb-8">
        <span className="font-mono text-sm text-slate-500 tracking-wide">
          // our toolbox
        </span>
      </div>
      <div className="relative">
        <div className="flex animate-scroll-x gap-4 w-max">
          {doubled.map((skill, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-3 glass-card whitespace-nowrap flex-shrink-0"
            >
              <skill.icon className="w-5 h-5 text-maverick-400" strokeWidth={2} />
              <span className="font-display font-semibold text-white text-lg">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-deep-navy-950 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-deep-navy-950 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
