---
title: "4-Hole Symmetrical Base Mounting Plate"
slug: "mounting-plate"
partNumber: "PROJECT 002"
category: "MECHANICAL / CAD"
date: "2026.03"
status: "COMPLETED"
tools: ["FreeCAD PartDesign", "TechDraw", "SolidWorks", "CNC Milling"]
materials: ["6061-T6 Aluminum Plate", "Mild Steel", "PLA Prototype"]
thumbnail: "/images/projects/mounting-plate/tech-drawing.svg"
images:
  - url: "/images/projects/mounting-plate/tech-drawing.svg"
    caption: "2D Production Engineering Drawing with 120 × 80 mm envelope, 60 × 40 mm pitch, and 4× R5 corner radii."
    type: "ENGINEERING DRAWING"
  - url: "/images/projects/mounting-plate/cad-isometric.svg"
    caption: "3D Axonometric Isometric view illustrating symmetrical hole distribution and edge deburring."
    type: "ISOMETRIC SCHEMATIC"
specifications:
  - label: "Plate Length"
    value: "120.00 mm"
  - label: "Plate Width"
    value: "80.00 mm"
  - label: "Plate Thickness"
    value: "10.00 mm"
  - label: "Corner Fillet"
    value: "4× R5.00 mm (All Corners)"
  - label: "Hole Diameter"
    value: "4× Ø8.00 mm Through Holes"
  - label: "Horizontal Hole Pitch"
    value: "60.00 mm (Center-to-Center)"
  - label: "Vertical Hole Pitch"
    value: "40.00 mm (Center-to-Center)"
  - label: "Edge Margins"
    value: "X: 30.00 mm / Y: 20.00 mm"
  - label: "Fastener Standard"
    value: "M6 (Loose Fit) / M8 (Close Clearance)"
  - label: "Manufacturing Process"
    value: "CNC Milling / Waterjet 2D Profile Cutting"
github: "https://github.com/sdarshan2026/mounting-plate-cad"
cadDownload: "#"
---

## Project Overview

Mounting plates serve as primary interfaces for securing sub-assemblies, motors, sensors, and structural frames to larger machine beds. Symmetrical bolt circle and rectangular patterns distribute clamping preload evenly across the joint surface.

This project involved parametric CAD solid modeling, geometric dimensioning, and production drawing generation of a **120 × 80 × 10 mm 4-hole mounting plate** with smooth $R5\text{ mm}$ corner edge blends.

---

## Geometric Parameters & GD&T Analysis

### 1. Envelope & Plate Stock
- **Length**: $120.00\text{ mm}$
- **Width**: $80.00\text{ mm}$
- **Thickness**: $10.00\text{ mm}$
- **Corner Fillets**: $4\times R5.00\text{ mm}$ (removes sharp burrs and dangerous handling corners).

### 2. Symmetrical 4-Hole Pattern
The four mounting holes are arranged in a rectangular grid centered precisely on the plate symmetry axes:
- **Hole Diameter**: $4\times \varnothing 8.00\text{ mm}$ through holes.
- **Horizontal Center-to-Center Spacing**: $60.00\text{ mm}$ (yielding edge margin $M_x = \frac{120 - 60}{2} = 30.00\text{ mm}$).
- **Vertical Center-to-Center Spacing**: $40.00\text{ mm}$ (yielding edge margin $M_y = \frac{80 - 40}{2} = 20.00\text{ mm}$).

---

## CAD Modeling Approach

1. **Center-Constrained Rectangle**: Began with a centered rectangle sketch constrained by length ($120\text{ mm}$) and width ($80\text{ mm}$) centered on the coordinate origin $(0,0)$.
2. **Symmetrical Hole Pattern**: Used symmetric sketch constraints across the X and Y axes to fix the 4 holes at $\pm 30\text{ mm}$ and $\pm 20\text{ mm}$ from origin.
3. **Corner Fillet Features**: Applied $5.00\text{ mm}$ fillets to the 4 outer corners in 3D to ensure clean toolpath entry on CNC mills.
4. **Drawing Generation (TechDraw)**: Produced high-contrast top and front elevation projection views detailing all linear dimensions and hole pitch callouts.

---

## Key Learnings

1. **Origin Centering Strategy**: Centering symmetric parts on $(0,0,0)$ makes downstream assembly mating constraints in CAD significantly faster and less prone to broken references.
2. **Hole Clearance Standard**: A $\varnothing 8.00\text{ mm}$ hole provides standard clearance for M6 socket fasteners with ample room for alignment adjustment or exact clearance for M8 dowel pins.
3. **Flatness Tolerance**: For a $10\text{ mm}$ thick plate, specifying face milling surface finish ($Ra \leq 1.6\ \mu\text{m}$) ensures rigid contact and prevents rocking on mating surfaces.
