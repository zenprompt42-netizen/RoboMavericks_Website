import { Wrench, Users, Trophy, Rocket } from 'lucide-react';

const features = [
  {
    icon: Wrench,
    title: 'Design & Build',
    desc: 'Teams engineer, program, and test robots they create from scratch to compete in an exciting game.',
  },
  {
    icon: Users,
    title: 'Teamwork',
    desc: 'Students work together with mentors to solve complex problems on and off the field.',
  },
  {
    icon: Trophy,
    title: 'Compete',
    desc: 'A new game is released every September, challenging teams to innovate and adapt.',
  },
  {
    icon: Rocket,
    title: 'Grow',
    desc: 'Students develop STEM skills, practice engineering innovation, and build confidence.',
  },
];

export default function AboutFTC() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-navy-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-maverick-400 font-mono text-sm font-medium tracking-wide">
            // the competition
          </span>
          <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            What is <span className="text-gradient-maverick">FTC?</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">
            FTC stands for <span className="text-white font-semibold">First Tech Challenge</span> -
            a competition where you engineer, program, and work as a team to solve problems.
            Teams design, build, and test the robots they create.
          </p>
          <blockquote className="mt-6 glass-card p-5 border-l-4 border-l-maverick-500">
            <p className="text-slate-300 italic leading-relaxed">
              "FIRST Tech Challenge students work together with their mentors to design and build
              dynamic robots to compete in an exciting game released every September. On and off
              the field, students develop STEM skills, engage in community outreach, practice
              engineering innovation, and build confidence to help them succeed."
            </p>
            <cite className="block mt-3 text-sm text-slate-400 not-italic">
              - <a href="https://www.firstinspires.org/programs/ftc/" target="_blank" rel="noopener noreferrer" className="text-maverick-400 hover:text-maverick-300 transition-colors underline">FIRST Inspires</a>
            </cite>
          </blockquote>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="glass-card p-6 hover:border-maverick-500/40 hover:bg-white/[0.06] transition-all duration-300 group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-maverick-500/10 flex items-center justify-center group-hover:bg-maverick-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-maverick-400" strokeWidth={2} />
              </div>
              <h3 className="mt-4 font-display font-semibold text-lg text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
