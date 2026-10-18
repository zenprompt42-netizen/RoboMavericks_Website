import { Lightbulb, Code2, Zap } from 'lucide-react';

const reasons = [
  {
    icon: Lightbulb,
    title: 'Standouts, Not Followers',
    desc: 'Mavericks refuse to follow the crowd. We think completely outside the box and approach every challenge with fresh perspective.',
  },
  {
    icon: Code2,
    title: 'Maverick-Level Coding',
    desc: 'In programming, a "Maverick" coder breaks traditional conventions to find faster, more innovative solutions than the standard approach.',
  },
  {
    icon: Zap,
    title: 'Bold Creativity',
    desc: 'We build our own way, think independently, and compete with bold creativity that sets our FTC team apart from the rest.',
  },
];

export default function WhyMavericks() {
  return (
    <section id="why" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-950/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="text-maverick-400 font-mono text-sm font-medium tracking-wide">
              // the name
            </span>
            <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
              Why <span className="text-gradient-maverick">RoboMavericks?</span>
            </h2>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              Mavericks means being a standout - not following the crowd, being independent.
              We are creative, use critical thinking, and apply superior problem-solving to
              make everything run smoothly.
            </p>

            <div className="mt-8 space-y-5">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-maverick-500/10 flex items-center justify-center">
                    <reason.icon className="w-5 h-5 text-maverick-400" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white">{reason.title}</h3>
                    <p className="mt-1 text-slate-400 leading-relaxed text-[15px]">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: highlight card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-maverick-500/20 to-navy-500/20 rounded-3xl blur-2xl" />
            <div className="relative glass-card overflow-hidden p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-maverick-500/15 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-maverick-400" strokeWidth={2} />
                </div>
                <span className="font-display font-semibold text-white text-lg">The Maverick Mindset</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                A maverick is someone who refuses to follow the crowd and thinks completely
                outside the box. To us, being the Mavericks means we build our own way,
                think independently, and compete with bold creativity that sets our FTC team apart.
              </p>
              <div className="mt-6 pt-6 border-t border-white/5">
                <p className="text-sm text-maverick-400 font-medium">
                  Building our own way - Fremont, CA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
