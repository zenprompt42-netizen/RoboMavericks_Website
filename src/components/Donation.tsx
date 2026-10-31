import { Heart, ArrowRight, Sparkles } from 'lucide-react';

const DONATE_URL = 'https://hcb.hackclub.com/donations/start/robomavericks-ftc-team-36739';

const perks = [
  { label: 'Robot parts & materials', desc: 'Motors, sensors, brackets, and raw materials to build our competition robot.' },
  { label: 'Competition fees', desc: 'Registration and event entry costs for FTC tournaments throughout the season.' },
  { label: 'Tools & equipment', desc: 'Hardware and prototyping supplies so we can design, test, and iterate fast.' },
];

export default function Donation() {
  return (
    <section id="donate" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-maverick-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <div className="glass-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left: message + donate button */}
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-maverick-500/10 border border-maverick-500/20 mb-6">
                <Heart className="w-4 h-4 text-maverick-400 fill-maverick-400" />
                <span className="text-sm font-medium text-maverick-300">Support the Team</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                Your help goes a <span className="text-gradient-maverick">long way</span>
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed text-[15px]">
                We are a rookie FTC team building our way up. Your support helps us build success,
                innovate, and become a competitive team in the BioBuzz challenge. Every contribution
                brings us closer to the competition field.
              </p>

              <div className="mt-6 rounded-xl bg-maverick-500/10 border border-maverick-500/25 p-4">
                <p className="text-sm font-bold text-maverick-200 leading-relaxed">
                  If you want to donate with a{' '}
                  <span className="font-extrabold text-white">company match</span>, go to{' '}
                  <a
                    href="https://benefity.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-maverick-300 underline underline-offset-2 hover:text-maverick-200"
                  >
                    benefity.org
                  </a>{' '}
                  and search: &ldquo;RoboMavericks (FTC team #36739)&rdquo;. Donate there, not here,
                  for this donation method.
                </p>
              </div>

              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-maverick-500 hover:bg-maverick-400 text-white font-semibold text-lg transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-maverick-500/30"
              >
                <Heart className="w-5 h-5 fill-white" />
                Donate Now
                <ArrowRight className="w-5 h-5" />
              </a>

              <p className="mt-4 text-xs text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-maverick-500" />
                Donations are processed securely through Hack Club Bank.
              </p>
            </div>

            {/* Right: where it goes */}
            <div className="p-8 sm:p-10 lg:p-12 bg-white/[0.02] border-t lg:border-t-0 lg:border-l border-white/5">
              <h3 className="font-display font-semibold text-lg text-white mb-6">
                Where your support goes
              </h3>
              <div className="space-y-5">
                {perks.map((perk) => (
                  <div key={perk.label} className="flex gap-3.5">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-maverick-500/10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-maverick-500" />
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-white text-[15px]">
                        {perk.label}
                      </h4>
                      <p className="mt-0.5 text-sm text-slate-400 leading-relaxed">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
