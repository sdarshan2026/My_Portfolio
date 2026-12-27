import React from "react";
import { ProfileData } from "@/lib/content";

interface ContactSectionProps {
  profile: ProfileData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => (
  <section id="contact" className="py-14 sm:py-16 scroll-mt-20">
    <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-white mb-4">
      Contact
    </h2>
    <p className="text-sm text-surface-600 dark:text-surface-400 mb-6 max-w-xl">
      Feel free to reach out about engineering, CAD, learning opportunities, or collaboration.
    </p>
    <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
      <a className="underline underline-offset-4 hover:text-surface-500" href={`mailto:${profile.contact.email}`}>
        Email
      </a>
      <a className="underline underline-offset-4 hover:text-surface-500" href={profile.contact.linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a className="underline underline-offset-4 hover:text-surface-500" href={profile.contact.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
    </div>
  </section>
);
