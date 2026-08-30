# DARSHAN S — PERSONAL ENGINEERING PORTFOLIO & ARCHIVE

A production-quality personal digital engineering archive for **Darshan S**, a Mechanical Engineering student.

Built with a **Nothing OS-inspired monochrome technical aesthetic** (black, white, strong typography, micro-labels, hairline geometric borders, precise spacing, and vertical button navigation).

---

## ⚡ Quick Start / Running Locally

### 1. Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** or **pnpm** or **yarn**

### 2. Installation & Local Development
```bash
# Navigate into the project folder
cd darshan-engineering-portfolio

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

---

## 📂 Content Architecture & Update Guide

The website is **100% content-driven**. You never need to modify React components to add or update your work.

```
darshan-engineering-portfolio/
├── content/
│   ├── profile.json          # Personal bio, headlines, location, and social links
│   ├── skills.json           # Categorized technical skills taxonomy
│   ├── work.json             # Academic & engineering experience timeline
│   ├── notes.json            # Lab notebook entries & small experiments
│   └── projects/             # Markdown project case studies
│       ├── l-bracket-mount.md
│       ├── planetary-gearbox.md
│       ├── tensile-test-rig.md
│       └── cad-dim-automation.md
└── public/
    └── images/
        ├── profile/
        │   └── profile.jpg   # Your personal photograph
        └── projects/         # Project CAD renders, drawings & screenshots
            ├── l-bracket-mount/
            └── ...
```

---

## 🛠️ How to Update Content

### 1. Adding a New Project
To add a new project, create a new `.md` Markdown file inside `content/projects/`:
e.g., `content/projects/hydraulic-press-arm.md`

#### Frontmatter Schema:
```markdown
---
title: "Parametric Hydraulic Press Cylinder Mount"
slug: "hydraulic-press-arm"
partNumber: "PRJ_005"
category: "MECHANICAL / CAD"
date: "2026.05"
status: "COMPLETED"
tools: ["FreeCAD PartDesign", "CalculiX FEA", "Cura"]
materials: ["4140 Alloy Steel", "PLA Prototyping"]
thumbnail: "/images/projects/hydraulic-press-arm/cad-render.svg"
images:
  - url: "/images/projects/hydraulic-press-arm/cad-render.svg"
    caption: "Isometric solid view of hydraulic cylinder support bracket."
    type: "CAD SOLID"
  - url: "/images/projects/hydraulic-press-arm/tech-drawing.svg"
    caption: "Orthographic engineering drawing with GD&T callouts."
    type: "TECHNICAL DRAWING"
specifications:
  - label: "Maximum Working Pressure"
    value: "210 bar (3,000 psi)"
  - label: "Factor of Safety"
    value: "3.2 (Yield)"
  - label: "Bore Diameter"
    value: "Ø63.00 mm H8"
github: "https://github.com/darshan-engineering/hydraulic-press-mount"
cadDownload: "#"
---

## Project Overview
Write your project introduction here...

## The Engineering Problem
Explain the mechanical challenge...

## Design & Modeling Approach
Describe your CAD modeling process, calculations, and choices...

## Results & Validation
Document your FEA simulation, test bench data, or prototype results...

## Key Learnings
1. First takeaway...
2. Second takeaway...
```

The website will **automatically generate**:
- Archive row in the `01 / PROJECTS` section
- Dynamic case study page at `/projects/hydraulic-press-arm`
- Technical specifications table & interactive image gallery
- SEO tags and sitemap entries

---

### 2. Adding Project Images
Place all CAD renders, screenshots, and 2D engineering drawings inside:
`public/images/projects/<project-slug>/`

Supported formats: `.svg`, `.png`, `.jpg`, `.webp`.

Reference them in your project frontmatter as:
```yaml
thumbnail: "/images/projects/<project-slug>/image-name.png"
```

---

### 3. Updating Your Profile Photo
Replace the image located at:
`public/images/profile/profile.jpg`

> **Note:** For the best editorial Nothing-inspired look, use a **high-contrast black-and-white rectangular portrait**.

---

### 4. Updating Skills
Open `content/skills.json` and edit or add categories and skills:
```json
{
  "id": "01",
  "category": "MECHANICAL & DESIGN",
  "description": "Core physical principles, kinematic analysis, machine elements.",
  "items": [
    "Mechanical Design",
    "Engineering Graphics",
    "GD&T (ASME Y14.5)",
    "Finite Element Analysis (FEA)"
  ]
}
```

---

### 5. Updating Work & Academic Experience
Open `content/work.json` and add an entry:
```json
{
  "id": "WORK_004",
  "period": "2026.06 — 2026.08",
  "role": "Mechanical Design Engineering Intern",
  "organization": "Company / Research Lab Name",
  "location": "Bengaluru, India",
  "type": "INTERNSHIP",
  "description": "Engineered custom automation tooling and fixtures for production assembly.",
  "highlights": [
    "Modeled 15+ sheet metal components in SolidWorks adhering to DFM standards.",
    "Conducted FEA structural simulations reducing assembly weight by 18%."
  ],
  "tools": ["SolidWorks", "FEA", "DFM", "GD&T"]
}
```

---

### 6. Adding Notes & Lab Experiments
Open `content/notes.json` and add your technical observation:
```json
{
  "id": "NOTE_005",
  "date": "2026.05",
  "title": "Optimizing Infill Density vs Bending Modulus in 3D Printed Beams",
  "category": "MATERIALS / TESTING",
  "tags": ["3D PRINTING", "DFAM", "FEA", "MATERIALS"],
  "summary": "Tested 3-point bend deflection on 20%, 40%, and 80% gyroid infill specimens. Gyroid infill achieved 82% of solid stiffness at only 40% mass.",
  "takeaways": "Gyroid infill distributes shear loads isotropically far better than rectilinear grids."
}
```

---

### 7. Changing Social & Contact Links
Open `content/profile.json` and update the `contact` section:
```json
"contact": {
  "email": "your-real-email@gmail.com",
  "emailPlaceholder": "your-email[at]gmail.com",
  "github": "https://github.com/your-username",
  "linkedin": "https://linkedin.com/in/your-profile",
  "cadRepo": "https://grabcad.com/your-profile",
  "resumeUrl": "/resume.pdf"
}
```

---

## 🚀 GitHub & Vercel Deployment Workflow

Once deployed, updating your portfolio requires only standard Git commands:

```bash
# 1. Build or test something new locally
# 2. Add your project markdown and images
git add .

# 3. Commit your changes
git commit -m "Add new planetary gearbox project"

# 4. Push to GitHub
git push origin main
```

**Vercel will automatically:**
1. Detect the GitHub push.
2. Build the Next.js application.
3. Deploy the new version instantly to your live domain.

### Initial Vercel Deployment (One-Time Setup):
1. Push this repository to your GitHub account (`https://github.com/your-username/darshan-engineering-portfolio`).
2. Log into [Vercel](https://vercel.com).
3. Click **"Add New Project"** and select your GitHub repository.
4. Click **"Deploy"** (all build settings are automatically detected).
5. Done! Your portfolio is live with a free SSL certificate.

---

## 📐 Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Static Site Generation)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Monochrome design tokens, custom hairline borders)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Content Engine**: File-based Markdown + [Gray-Matter](https://github.com/jonschlinkert/gray-matter) + [Remark](https://remark.js.org/)
- **Typography**: Inter / JetBrains Mono

---

## 🛡️ License

Personal Engineering Portfolio Archive © 2026 by Darshan S.
Code is open-source under the MIT License.
