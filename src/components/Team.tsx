import {
  Cpu,
  Gamepad2,
  CircuitBoard,
  Music,
  GraduationCap,
  Award,
  MapPin,
} from 'lucide-react';
import { teamMembers } from '@/data/team';

const iconMap: Record<string, typeof Cpu> = {
  Cpu,
  Gamepad2,
  CircuitBoard,
  Music,
};

export default function Team() {
  return (
    <section id="team" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-maverick-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-maverick-400 font-mono text-sm font-medium tracking-wide">
            // the members
          </span>
          <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
            Meet the <span className="text-gradient-maverick">Mavericks</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">
Four 8th graders from Fremont, CA bringing together robotics, coding, and creativity.
            Currently growing and ready to take on FTC.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => {
            const Icon = iconMap[member.icon] ?? Cpu;
            return (
              <div
                key={member.name}
                className="glass-card overflow-hidden transition-all duration-300 group hover:border-white/20"
              >
                {/* Card header */}
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-maverick-500/30 to-navy-500/30 rounded-2xl blur-md group-hover:blur-lg transition-all" />
                      <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-maverick-500/20 to-navy-500/20 border border-white/10 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-maverick-400" strokeWidth={2} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white leading-tight">
                        {member.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                        <GraduationCap className="w-3.5 h-3.5" />
                        {member.grade}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {member.school}
                  </div>

                  {/* Bio */}
                  <p className="mt-4 text-slate-300 leading-relaxed text-[15px]">
                    {member.bio}
                  </p>

                  {/* Skills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Achievements */}
                  <div className="mt-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-maverick-400 mb-3">
                      <Award className="w-4 h-4" />
                      Achievements
                    </div>
                    <ul className="space-y-2.5">
                      {member.achievements.map((achievement) => (
                        <li key={achievement} className="flex gap-2.5 text-sm text-slate-400">
                          <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-maverick-500" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Closing paragraph */}
                  <p className="mt-5 text-slate-300 leading-relaxed text-[15px]">
                    {member.funFact}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
