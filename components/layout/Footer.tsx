import React from "react";

export const Footer: React.FC = () => (
  <footer className="border-t border-surface-200 dark:border-surface-800 py-6 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-2 justify-between text-xs text-surface-500 dark:text-surface-400">
      <span>© {new Date().getFullYear()} Darshan S</span>
      <span>Mechanical Engineering Student · Coimbatore, India</span>
    </div>
  </footer>
);
