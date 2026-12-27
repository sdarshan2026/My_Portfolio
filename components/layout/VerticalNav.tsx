import React from "react";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const VerticalNav: React.FC = () => (
  <nav aria-label="Main sections" className="py-5 border-b border-surface-200 dark:border-surface-800">
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-surface-600 dark:text-surface-300">
      {navItems.map((item) => (
        <li key={item.href}>
          <a href={item.href} className="hover:text-black dark:hover:text-white transition-colors">
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);
