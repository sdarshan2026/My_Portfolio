import React from "react";
import { NoteEntry } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";

interface NotesSectionProps {
  notes: NoteEntry[];
}

export const NotesSection: React.FC<NotesSectionProps> = ({ notes }) => {
  return (
    <section id="notes" className="py-16 scroll-mt-20 border-b border-surface-200 dark:border-surface-800/80">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-surface-200 dark:border-surface-800 font-mono">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-black dark:bg-white" />
          <h2 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-wider uppercase font-ndot">
            04 / NOTES & LAB EXPERIMENTS
          </h2>
          <span className="text-surface-300 dark:text-surface-600">//</span>
          <span className="text-xs text-surface-500 dark:text-surface-400 font-mono">
            ENGINEERING LOGBOOK
          </span>
        </div>

        <TechLabel variant="bordered" size="xs">
          MICRO-BUILDS & OBSERVATIONS
        </TechLabel>
      </div>

      {/* Structured Lab Notebook Grid */}
      <div className="space-y-6">
        {notes.map((note) => (
          <article
            key={note.id}
            className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950/40 p-5 sm:p-6 transition-colors hover:border-black dark:hover:border-surface-600 shadow-sm"
          >
            {/* Note Meta Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-surface-200 dark:border-surface-800/60 font-mono text-xs text-surface-500 dark:text-surface-400">
              <div className="flex items-center space-x-3">
                <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
                <span className="text-black dark:text-white font-bold tracking-wider font-ndot">
                  {note.id}
                </span>
                <span className="text-surface-300 dark:text-surface-600">|</span>
                <span className="text-surface-700 dark:text-surface-300 font-mono">{note.date}</span>
                <span className="text-surface-300 dark:text-surface-600">//</span>
                <span className="text-surface-600 dark:text-surface-400 uppercase">{note.category}</span>
              </div>
              <TechLabel variant="dim" size="xs">
                LOG ENTRY
              </TechLabel>
            </div>

            {/* Note Title */}
            <h3 className="text-base sm:text-lg font-bold text-black dark:text-white tracking-tight mb-3 font-sans">
              {note.title}
            </h3>

            {/* Note Summary */}
            <p className="text-xs sm:text-sm text-surface-700 dark:text-surface-300 font-sans leading-relaxed mb-4">
              {note.summary}
            </p>

            {/* Takeaways Box */}
            {note.takeaways && (
              <div className="bg-surface-50 dark:bg-surface-900/60 border border-surface-200 dark:border-surface-800/80 p-3 mb-4 font-mono text-xs">
                <span className="text-black dark:text-white font-semibold uppercase tracking-wider block mb-1 font-ndot">
                  KEY ENGINEERING TAKEAWAY:
                </span>
                <p className="text-surface-700 dark:text-surface-300 font-sans text-xs leading-relaxed">
                  {note.takeaways}
                </p>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 font-mono">
              {note.tags.map((tag, idx) => (
                <TechLabel key={idx} variant="dim" size="xs">
                  #{tag}
                </TechLabel>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
