---
title: "Parametric L-Bracket Mount with Optimized Stiffening Ribs"
slug: "l-bracket-mount"
partNumber: "PRJ_001"
category: "MECHANICAL / CAD"
date: "2026.03"
status: "COMPLETED"
tools: ["FreeCAD PartDesign", "TechDraw", "CalculiX FEM", "Cura"]
materials: ["6061-T6 Aluminum (Production)", "PETG (Functional Prototype)"]
thumbnail: "/images/projects/l-bracket-mount/cad-isometric.svg"
images:
  - url: "/images/projects/l-bracket-mount/cad-isometric.svg"
    caption: "Isometric CAD solid model with parametric fillet blends and central gusset rib."
    type: "CAD SOLID"
  - url: "/images/projects/l-bracket-mount/tech-drawing.svg"
    caption: "2D Engineering Drawing with orthographic projections, datum references, and GD&T."
    type: "TECHNICAL DRAWING"
  - url: "/images/projects/l-bracket-mount/fem-stress.svg"
    caption: "CalculiX FEA von Mises stress distribution under 1.2 kN cantilever point load."
    type: "FEA SIMULATION"
specifications:
  - label: "Overall Dimensions"
    value: "120 × 80 × 50 mm"
  - label: "Wall Thickness"
    value: "6.0 mm (Uniform)"
  - label: "Rib Geometry"
    value: "4.5 mm Gusset (0.75t rule)"
  - label: "Design Load"
    value: "1,200 N (Vertical Cantilever)"
  - label: "Factor of Safety (FoS)"
    value: "2.85 (Yield Basis)"
  - label: "Fastener Standard"
    value: "4× M6 ISO 4762 Counterbore"
  - label: "Manufacturing Process"
    value: "CNC 3-Axis Milling / Waterjet + Bend"
github: "https://github.com/darshan-engineering/cad-parametric-lbracket"
cadDownload: "#"
---

## Project Overview

In mechanical assemblies, right-angle structural mounts frequently experience high bending moments at the 90° vertex, resulting in localized stress concentrations and unwanted angular deflection. 

This project involved designing a fully parametric, rib-reinforced L-bracket mount engineered to support a 1.2 kN static overhang load while minimizing component mass and complying strictly with standard sheet metal and CNC machining manufacturing constraints.

---

## The Engineering Problem

A standard uniform-thickness 90° angle bracket subjected to a vertical point load of 1.2 kN at an 80 mm moment arm suffers from:
1. **Severe Vertex Stress Concentrations**: High tensile stresses along the inner bend radius leading to premature fatigue failure.
2. **Excessive Angular Compliance**: Elastic deflection exceeding 1.2 mm at the free end, throwing mounted optical/sensor hardware out of alignment.
3. **Mass Inefficiency**: Simply increasing overall wall thickness from 6mm to 10mm doubled the component mass without addressing the root bending stiffness deficit.

---

## Design & Modeling Approach

### 1. Parametric Geometry Definition
Using FreeCAD's PartDesign workbench, the entire geometry was built on a parametric spreadsheet. Key dimensional variables—including length, height, mounting hole pitch, corner radii, and rib thickness—were constrained through mathematical formulas:

- **Rib Thickness Rule**: Constrained to $T_{rib} = 0.75 \times T_{wall} = 4.5\text{ mm}$ to prevent thermal shrinkage sink marks in cast/molded variants and ensure optimal tool clearance during 3-axis CNC pocketing.
- **Stress-Relief Blend Radius**: Internal corner radius increased to $R = 8.0\text{ mm}$ based on Peterson's Stress Concentration Factors ($K_t$ reduced from 2.4 to 1.35).

### 2. Fastener Pattern & GD&T Detailing
Four M6 socket head cap screw holes with standard counterbores (ISO 4762) were positioned with diametrical true position tolerances ($\varnothing 0.2\text{ mm}$ at MMC) referenced to primary datum plane $A$ (bottom mounting surface).

---

## Finite Element Analysis (FEA) Validation

The CAD solid model was meshed using quadratic tetrahedral elements (C3D10) within FreeCAD's FEM workbench (CalculiX solver):
- **Boundary Condition**: Fixed zero-displacement constraint applied to the four cylindrical bolt holes and rear face.
- **Load Application**: Uniform distributed surface traction equivalent to 1,200 N applied downwards on the top horizontal flange.
- **Results**:
  - Peak von Mises stress: $96.8\text{ MPa}$ located at the base of the reinforcing gusset rib.
  - Yield strength of 6061-T6 Aluminum: $276\text{ MPa}$.
  - Calculated Factor of Safety: $\text{FoS} = \frac{276}{96.8} = 2.85$.
  - Maximum vertical deflection at free edge: $0.18\text{ mm}$ (an 85% reduction compared to the un-ribbed version).

---

## Prototyping & Physical Verification

A 1:1 scale functional prototype was sliced in Ultimaker Cura and 3D printed using PETG (4 perimeters, 40% gyroid infill) to verify:
- Bolt hole alignment against mating aluminum extrusion frames.
- Allen key wrench access clearance for M6 cap screws.
- Visual validation of load path and rib rigidity.

---

## Key Learnings

1. **Gusset Rib Placement vs Thickness**: Increasing the height of a central triangular rib increases section modulus $Z$ exponentially ($I \propto h^3$), offering vastly superior stiffness per gram compared to thickening horizontal plates.
2. **Drafting Standards Matter**: Converting 3D CAD solids into production-ready 2D drawings (TechDraw) with proper ISO/ASME section views, datum references, and surface finish callouts requires disciplined understanding of how a machinist setups raw stock on a mill.
3. **Parametric Rigidity**: Setting up a clean spreadsheet-driven dependency tree early prevents topological naming problems when resizing features later.

---

## Future Improvements

- Implement topological optimization using Python scripts to sculpt an organic lightweight webbing pattern.
- Integrate automated fatigue life cycle estimation under cyclic sinusoidal loading.
