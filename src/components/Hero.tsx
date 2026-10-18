import { ArrowDown, Cpu, Sparkles } from 'lucide-react';
import { teamStats } from '@/data/team';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.webp"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-navy-950/60 via-deep-navy-950/80 to-deep-navy-950" />
      </div>
      <div className="absolute inset-0 grid-bg opacity-50 z-0" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-maverick-500/20 rounded-full blur-3xl animate-pulse-glow z-0" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-navy-500/20 rounded-full blur-3xl animate-pulse-glow z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-maverick-400" />
            <span className="text-sm font-medium text-slate-300">
              Rookie FTC Team - Fremont, California
            </span>
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight animate-fade-in-up">
            We build our
            <br />
            <span className="text-gradient-maverick">own way.</span>
          </h1>

          <div
            className="mt-5 font-mono text-sm sm:text-base text-slate-300 animate-fade-in-up"
            style={{ animationDelay: '0.08s' }}
            aria-label="public class Mavericks extends Robo"
          >
            <span>public class </span>
            <span className="font-semibold text-maverick-400">Mavericks</span>
            <span> extends </span>
            <span className="font-semibold text-maverick-400">Robo</span>
          </div>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            We are FTC RoboMavericks <span className="text-maverick-400 font-semibold">#36739</span>.
            A rookie team from Fremont, CA with experience in FLL and Arduino.
            We think independently, engineer boldly, and compete with creativity that sets us apart.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <a
              href="#team"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-maverick-500 hover:bg-maverick-400 text-white font-semibold transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-maverick-500/30"
            >
              <Cpu className="w-5 h-5" />
              Meet the Mavericks
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/10 text-white font-semibold transition-all"
            >
              Learn about FTC
              <ArrowDown className="w-5 h-5" />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            {teamStats.map((stat) => (
              <div key={stat.label} className="glass-card p-4 text-center">
                <div className="font-display font-bold text-2xl sm:text-3xl text-gradient-maverick">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-white/40 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
