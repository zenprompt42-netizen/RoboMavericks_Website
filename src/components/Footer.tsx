import { Heart, Mail } from 'lucide-react';

const DONATE_URL = 'https://hcb.hackclub.com/donations/start/robomavericks-ftc-team-36739';
const EMAIL_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=ftc36739@gmail.com';

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/5 bg-deep-navy-950 py-14 sm:py-16">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute bottom-0 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full bg-maverick-500/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-3">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-maverick-500/45 blur-xl" />
            <img
              src="/image copy 9.png"
              alt="RoboMavericks logo"
              className="relative h-14 w-14 object-contain drop-shadow-[0_0_12px_rgba(255,138,0,0.55)]"
            />
          </div>
          <span className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Robo<span className="text-gradient-maverick">Mavericks</span>
          </span>
        </div>

        <p className="mt-7 max-w-3xl text-xl leading-relaxed text-slate-300 sm:text-2xl">
          FTC Team #36739 - building our own way from Fremont,
          <br className="hidden sm:block" /> California.
        </p>

        <div className="mt-16 flex items-center gap-8">
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-52 items-center justify-center gap-3 rounded-2xl bg-maverick-500 px-8 py-5 text-2xl font-bold text-white shadow-lg shadow-maverick-500/20 transition-all hover:-translate-y-1 hover:bg-maverick-400 hover:shadow-xl hover:shadow-maverick-500/30"
          >
            <Heart className="h-7 w-7 fill-white" />
            Donate
          </a>

          <a
            href={EMAIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email RoboMavericks"
            className="flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-slate-300 transition-all hover:-translate-y-1 hover:border-maverick-500/50 hover:bg-maverick-500/10 hover:text-maverick-300"
          >
            <Mail className="h-8 w-8" />
          </a>
        </div>
      </div>
    </footer>
  );
}
