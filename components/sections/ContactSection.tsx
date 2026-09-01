import React from "react";
import { ProfileData } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";
import { MonoButton } from "../ui/MonoButton";

interface ContactSectionProps {
  profile: ProfileData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  return (
    <section id="contact" className="py-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-surface-200 dark:border-surface-800 font-mono">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-black dark:bg-white" />
          <h2 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-wider uppercase font-ndot">
            06 / CONTACT & COMMUNICATIONS
          </h2>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="text-xs text-surface-500 dark:text-surface-400 font-mono">
            DIRECT TERMINAL
          </span>
        </div>

        <TechLabel variant="bordered" size="xs">
          STATUS: INBOX OPEN
        </TechLabel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Message (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-black dark:text-white tracking-tight font-ndot">
            Connect for Mechanical Projects, Research & Internships
          </h3>
          <p className="text-sm text-surface-700 dark:text-surface-300 font-sans leading-relaxed">
            Whether you want to discuss CAD mechanism design, automated test fixtures, Python engineering scripts, or collaborative engineering opportunities, feel free to reach out.
          </p>
          <div className="pt-2">
            <TechLabel variant="dim" size="xs">
              BASE LOCATION: {profile.location} ({profile.coordinates})
            </TechLabel>
          </div>
        </div>

        {/* Right Column: Direct Channels Terminal (6 cols) */}
        <div className="lg:col-span-6 border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950/80 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-surface-200 dark:border-surface-800 font-mono text-xs text-surface-500 dark:text-surface-400">
            <div className="flex items-center space-x-2">
              <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
              <span className="font-ndot">TERMINAL_CHANNELS</span>
            </div>
            <span>PORT_22 // SECURE</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {/* Email Channel */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border border-surface-200 dark:border-surface-800/80 bg-surface-50 dark:bg-surface-900/40 hover:border-black dark:hover:border-surface-600 transition-colors gap-2">
              <div>
                <div className="text-[10px] text-surface-500 dark:text-surface-400 uppercase tracking-widest font-ndot">
                  DIRECT EMAIL
                </div>
                <div className="text-black dark:text-white font-medium text-xs sm:text-sm">
                  {profile.contact.emailPlaceholder || profile.contact.email}
                </div>
              </div>
              <MonoButton
                href={`mailto:${profile.contact.email}`}
                variant="primary"
                size="sm"
                suffixSymbol="↗"
              >
                SEND MAIL
              </MonoButton>
            </div>

            {/* LinkedIn Channel */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border border-surface-200 dark:border-surface-800/80 bg-surface-50 dark:bg-surface-900/40 hover:border-black dark:hover:border-surface-600 transition-colors gap-2">
              <div>
                <div className="text-[10px] text-surface-500 dark:text-surface-400 uppercase tracking-widest font-ndot">
                  LINKEDIN NETWORK
                </div>
                <div className="text-black dark:text-white font-medium text-xs sm:text-sm">
                  linkedin.com/in/darshan-engineering
                </div>
              </div>
              <MonoButton
                href={profile.contact.linkedin}
                variant="outline"
                size="sm"
                external
                suffixSymbol="↗"
              >
                PROFILE
              </MonoButton>
            </div>

            {/* GitHub Channel */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border border-surface-200 dark:border-surface-800/80 bg-surface-50 dark:bg-surface-900/40 hover:border-black dark:hover:border-surface-600 transition-colors gap-2">
              <div>
                <div className="text-[10px] text-surface-500 dark:text-surface-400 uppercase tracking-widest font-ndot">
                  GITHUB REPOSITORY
                </div>
                <div className="text-black dark:text-white font-medium text-xs sm:text-sm">
                  github.com/sdarshan2026
                </div>
              </div>
              <MonoButton
                href={profile.contact.github}
                variant="outline"
                size="sm"
                external
                suffixSymbol="↗"
              >
                REPOS
              </MonoButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
