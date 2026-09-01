"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProfileData } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";
import { MonoButton } from "../ui/MonoButton";

interface HeroSectionProps {
  profile: ProfileData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  const [imgSrc, setImgSrc] = useState<string>("/images/profile/profile.jpg");

  return (
    <section className="relative pt-8 pb-16 border-b border-surface-200 dark:border-surface-800/80">
      {/* Top Section Metadata Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-8 border-b border-surface-200 dark:border-surface-800/60 font-mono text-xs text-surface-500 dark:text-surface-400">
        <div className="flex items-center space-x-2">
          <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
          <span className="tracking-widest uppercase text-surface-700 dark:text-surface-300">
            ARCHIVE ENTRY: DARSHAN S // 001
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="tracking-wider text-surface-500 dark:text-surface-400">STATUS:</span>
          <TechLabel variant="inverted" size="xs">
            {profile.status}
          </TechLabel>
          <span className="text-surface-300 dark:text-surface-700 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-surface-600 dark:text-surface-300 tracking-wider">
            YEAR: {profile.year}
          </span>
        </div>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Bold Typographic Headline & Authentic Bio (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Identifier */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <TechLabel variant="dim" size="xs">
                FIG. 01 // PRINCIPAL IDENTIFIER
              </TechLabel>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-black dark:text-white uppercase font-ndot leading-none">
              DARSHAN S
            </h1>
            <p className="font-mono text-sm sm:text-base text-surface-700 dark:text-surface-300 tracking-wider uppercase font-medium pt-1">
              MECHANICAL ENGINEERING STUDENT
            </p>
          </div>

          {/* Authentic Personal Statement */}
          <div className="border-l-2 border-black dark:border-white pl-4 sm:pl-6 py-1 space-y-3">
            <p className="text-base sm:text-lg text-surface-800 dark:text-surface-200 leading-relaxed font-sans font-light">
              I study mechanical engineering and document what I build across{" "}
              <strong className="text-black dark:text-white font-medium">CAD solid modeling</strong>,{" "}
              <strong className="text-black dark:text-white font-medium">mechanism design</strong>,{" "}
              <strong className="text-black dark:text-white font-medium">Python automation</strong>, and{" "}
              <strong className="text-black dark:text-white font-medium">AI-assisted engineering</strong>.
            </p>
            <p className="text-xs sm:text-sm text-surface-600 dark:text-surface-400 font-mono leading-relaxed">
              Learning through direct experimentation, first-principles physics, and iterative manufacturing.
            </p>
          </div>

          {/* Micro Engineering Metadata Strip */}
          <div className="pt-2">
            <div className="text-[10px] font-mono text-surface-500 dark:text-surface-400 uppercase tracking-widest mb-2">
              CORE DISCIPLINES // FOCUS VECTORS
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono">
              <TechLabel variant="bordered" size="xs">
                MECHANICAL / CAD
              </TechLabel>
              <TechLabel variant="bordered" size="xs">
                KINEMATICS
              </TechLabel>
              <TechLabel variant="bordered" size="xs">
                PYTHON SCRIPTING
              </TechLabel>
              <TechLabel variant="bordered" size="xs">
                MECHATRONICS
              </TechLabel>
              <TechLabel variant="bordered" size="xs">
                AI WORKFLOWS
              </TechLabel>
              <TechLabel variant="bordered" size="xs">
                GD&T DRAFTING
              </TechLabel>
            </div>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="pt-4 flex flex-wrap gap-3">
            <MonoButton
              href="#projects"
              variant="primary"
              size="md"
              suffixSymbol="↓"
            >
              EXPLORE PROJECTS ARCHIVE
            </MonoButton>
            <MonoButton
              href="#contact"
              variant="outline"
              size="md"
              suffixSymbol="→"
            >
              CONTACT TERMINAL
            </MonoButton>
          </div>
        </div>

        {/* Right Column: Editorial Portrait Placeholder (5 cols) */}
        <div className="lg:col-span-5 relative">
          <div className="relative border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950 p-2 sm:p-3 group shadow-sm">
            {/* Top Frame Tech Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-200 dark:border-surface-800 text-[10px] font-mono text-surface-500 dark:text-surface-400">
              <div className="flex items-center space-x-1.5">
                <Crosshair size={8} />
                <span>SUBJECT_ID: DARSHAN_S</span>
              </div>
              <span>ASSET_REF: /images/profile/profile.jpg</span>
            </div>

            {/* Editorial Image Container (High-contrast, rectangular, clean crop) */}
            <div className="relative aspect-[4/5] w-full bg-surface-100 dark:bg-surface-900 overflow-hidden border border-surface-200 dark:border-surface-800/80">
              <Image
                src={imgSrc}
                alt="Darshan S - Mechanical Engineering Student Portrait"
                fill
                priority
                className="object-cover grayscale contrast-125 filter transition-all duration-300 group-hover:contrast-150"
                onError={() => {
                  setImgSrc("/images/profile/profile.svg");
                }}
              />

              {/* Technical Hairline Crosshairs on photo */}
              <div className="absolute top-2 left-2 pointer-events-none">
                <Crosshair size={10} className="text-white/80" />
              </div>
              <div className="absolute top-2 right-2 pointer-events-none">
                <Crosshair size={10} className="text-white/80" />
              </div>
              <div className="absolute bottom-2 left-2 pointer-events-none">
                <Crosshair size={10} className="text-white/80" />
              </div>
              <div className="absolute bottom-2 right-2 pointer-events-none">
                <Crosshair size={10} className="text-white/80" />
              </div>

              {/* Subtle bottom gradient and tech stamp */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/60 to-transparent p-3 pt-8 font-mono text-[10px] text-surface-300 flex justify-between items-end">
                <div>
                  <div className="text-white font-semibold font-ndot tracking-wider">
                    DARSHAN S
                  </div>
                  <div className="text-surface-300 text-[9px]">
                    PORTRAIT SPEC: B&W HIGH-CONTRAST
                  </div>
                </div>
                <div className="text-right text-[9px] text-surface-300">
                  <span>SCALE: 1:1</span>
                </div>
              </div>
            </div>

            {/* Bottom Caption & Replacement Note */}
            <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-surface-500 dark:text-surface-400">
              <span>PHOTO PLACEHOLDER ACTIVE</span>
              <span className="text-surface-500 dark:text-surface-400">REPLACE IN /public/images/profile</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
