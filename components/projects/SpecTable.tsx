import React from "react";
import { ProjectSpec } from "@/lib/content";
import { Crosshair } from "../ui/Crosshair";

interface SpecTableProps {
  specifications: ProjectSpec[];
  materials?: string[];
  tools: string[];
}

export const SpecTable: React.FC<SpecTableProps> = ({
  specifications,
  materials,
  tools,
}) => {
  return (
    <div className="border border-surface-300 dark:border-surface-800 bg-white dark:bg-surface-950 p-4 sm:p-6 font-sans text-xs shadow-sm">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-surface-200 dark:border-surface-800 text-surface-500 dark:text-surface-400">
        <div className="flex items-center space-x-2">
          <Crosshair size={8} className="text-surface-400 dark:text-surface-500" />
          <span className="text-black dark:text-white font-bold tracking-wider uppercase font-ndot">
            TECHNICAL SPECIFICATIONS // DATUM MATRIX
          </span>
        </div>
        <span className="text-surface-500 dark:text-surface-400 font-sans">ISO 2768-m</span>
      </div>

      <div className="divide-y divide-surface-200 dark:divide-surface-800/60">
        {/* Specifications List */}
        {specifications.map((spec, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 hover:bg-surface-50 dark:hover:bg-surface-900/30 transition-colors font-sans"
          >
            <span className="text-surface-600 dark:text-surface-400 font-medium">{spec.label}</span>
            <span className="text-black dark:text-white font-semibold text-right">{spec.value}</span>
          </div>
        ))}

        {/* Materials */}
        {materials && materials.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 hover:bg-surface-50 dark:hover:bg-surface-900/30 transition-colors font-sans">
            <span className="text-surface-600 dark:text-surface-400 font-medium">Materials & Alloys</span>
            <span className="text-black dark:text-white font-semibold text-right">
              {materials.join(", ")}
            </span>
          </div>
        )}

        {/* Tools */}
        {tools && tools.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 hover:bg-surface-50 dark:hover:bg-surface-900/30 transition-colors font-sans">
            <span className="text-surface-600 dark:text-surface-400 font-medium">Software & Tooling</span>
            <span className="text-black dark:text-white font-semibold text-right">
              {tools.join(", ")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
