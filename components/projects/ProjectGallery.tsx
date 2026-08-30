"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProjectImage } from "@/lib/content";
import { TechLabel } from "../ui/TechLabel";
import { Crosshair } from "../ui/Crosshair";

interface ProjectGalleryProps {
  images: ProjectImage[];
  projectTitle: string;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  images,
  projectTitle,
}) => {
  const [selectedImage, setSelectedImage] = useState<ProjectImage | null>(null);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-surface-200 dark:border-surface-800 font-mono text-xs text-surface-500 dark:text-surface-400">
        <div className="flex items-center space-x-2">
          <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
          <span className="text-black dark:text-white font-bold tracking-wider uppercase">
            TECHNICAL IMAGE ARCHIVE & DRAWINGS ({images.length.toString().padStart(2, "0")})
          </span>
        </div>
        <span className="hidden sm:inline text-surface-500 dark:text-surface-400">
          CLICK IMAGE TO INSPECT FULL RESOLUTION
        </span>
      </div>

      {/* Grid of Drawings & CAD Renders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImage(img)}
            className="group cursor-pointer border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950 p-2 space-y-2 hover:border-black dark:hover:border-surface-500 transition-colors shadow-sm"
          >
            {/* Top Bar on Card */}
            <div className="flex items-center justify-between font-mono text-[10px] text-surface-500 dark:text-surface-400 px-1">
              <span>FIG. 0{idx + 1}</span>
              <TechLabel variant="dim" size="xs">
                {img.type}
              </TechLabel>
            </div>

            {/* Image Preview */}
            <div className="relative aspect-[16/10] w-full bg-surface-100 dark:bg-surface-900 overflow-hidden border border-surface-200 dark:border-surface-800/80">
              <Image
                src={img.url}
                alt={img.caption || `${projectTitle} Drawing ${idx + 1}`}
                fill
                className="object-contain p-1 filter contrast-125 transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </div>

            {/* Caption */}
            <p className="font-mono text-[11px] text-surface-600 dark:text-surface-400 leading-snug px-1 line-clamp-2">
              {img.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Full-Screen Inspection Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white dark:bg-surface-950 border border-surface-300 dark:border-surface-700 p-4 sm:p-6 space-y-4 max-h-[90vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-800 pb-3 font-mono text-xs">
              <div className="flex items-center space-x-2">
                <Crosshair size={10} className="text-surface-400 dark:text-surface-500" />
                <span className="text-black dark:text-white font-bold tracking-wider">
                  HIGH-RESOLUTION DRAWING INSPECTOR
                </span>
                <TechLabel variant="inverted" size="xs">
                  {selectedImage.type}
                </TechLabel>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="px-2 py-1 bg-surface-100 dark:bg-surface-900 border border-surface-300 dark:border-surface-700 text-black dark:text-white font-mono text-xs hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
              >
                [ ESC / CLOSE ✕ ]
              </button>
            </div>

            {/* Modal Image Body */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[450px] w-full bg-surface-100 dark:bg-surface-900 border border-surface-200 dark:border-surface-800 overflow-hidden">
              <Image
                src={selectedImage.url}
                alt={selectedImage.caption}
                fill
                className="object-contain p-2 filter contrast-125"
              />
            </div>

            {/* Modal Footer Caption */}
            <div className="font-mono text-xs text-surface-700 dark:text-surface-300 border-t border-surface-200 dark:border-surface-800 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p>{selectedImage.caption}</p>
              <a
                href={selectedImage.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-white underline text-[11px] hover:text-surface-600 dark:hover:text-surface-300"
              >
                OPEN RAW ASSET ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
