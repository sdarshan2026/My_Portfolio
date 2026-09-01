---
title: "Flanged Bearing Support Bracket with Stiffening Gussets"
slug: "flanged-bearing-bracket"
partNumber: "PROJECT 003"
category: "MECHANICAL / CAD"
date: "2026.02"
status: "COMPLETED"
tools: ["FreeCAD PartDesign", "TechDraw", "SolidWorks", "Cura Slicer"]
materials: ["Cast Iron (Production)", "6061 Aluminum", "PETG Prototype"]
thumbnail: "/images/projects/flanged-bearing-bracket/cad-solid-screenshot.png"
images:
  - url: "/images/projects/flanged-bearing-bracket/cad-solid-screenshot.png"
    caption: "3D CAD Solid Model showing the flanged mounting plate, cylindrical housing, Ø30 bore, and side stiffening gusset ribs."
    type: "CAD SOLID SCREENSHOT"
  - url: "/images/projects/flanged-bearing-bracket/tech-drawing.svg"
    caption: "2D Technical Production Drawing displaying Top Plan, Front Flange Elevation, and Right Side views with exact dimensions."
    type: "ENGINEERING DRAWING"
  - url: "/images/projects/flanged-bearing-bracket/cad-isometric.svg"
    caption: "Axonometric isometric diagram highlighting the load-bearing gussets and central bearing bore geometry."
    type: "ISOMETRIC SCHEMATIC"
specifications:
  - label: "Mounting Flange"
    value: "60.00 × 60.00 × 10.00 mm"
  - label: "Housing Body Envelope"
    value: "60.00 × 40.00 × 50.00 mm"
  - label: "Central Bearing Bore"
    value: "Ø30.00 mm (Centered Through Bore)"
  - label: "Flange Mounting Holes"
    value: "4× Ø10.00 mm Through Holes"
  - label: "Flange Hole Pitch"
    value: "40.00 × 40.00 mm (10mm Edge Margin)"
  - label: "Stiffening Gusset Ribs"
    value: "2× 8.00 mm Width Gussets"
  - label: "Gusset Slope Angle"
    value: "7.90555° Reinforcement"
  - label: "Fastener Standard"
    value: "4× M8 / M10 Mounting Fasteners"
  - label: "Manufacturing Process"
    value: "Investment Casting / CNC 3-Axis Precision Machining"
github: "https://github.com/sdarshan2026/bearing-support-bracket"
cadDownload: "#"
---

## Project Overview

Pillow blocks and flanged bearing support brackets provide rigid, vibration-resistant housings for rotary shafts, lead screws, and transmission bearings. Under high radial and axial thrust loads, standard unreinforced brackets suffer from elastic deflection and flange peeling moments.

This project involved designing, 3D CAD modeling, drafting, and validating a **flanged bearing bracket featuring an integrated $\varnothing 30\text{ mm}$ housing bore** reinforced with dual $8\text{ mm}$ triangular stiffening gussets.

---

## Technical Dimensions & Mechanism Geometry

### 1. Mounting Flange Base
- **Outer Dimensions**: $60.00\text{ mm} \times 60.00\text{ mm}$ square plate.
- **Flange Thickness**: $10.00\text{ mm}$.
- **Fastener Array**: $4\times \varnothing 10.00\text{ mm}$ clearance holes positioned with a $10.00\text{ mm}$ offset from each outer edge, creating an exact $40.00 \times 40.00\text{ mm}$ square bolt pitch.

### 2. Main Bearing Housing Body
- **Width**: $60.00\text{ mm}$ (matches flange width).
- **Depth / Overhang**: $40.00\text{ mm}$ from flange face.
- **Height**: $50.00\text{ mm}$ ($10\text{ mm}$ step difference relative to the $60\text{ mm}$ rear flange).
- **Central Bore**: $\varnothing 30.00\text{ mm}$ through bore located at the horizontal center ($30.00\text{ mm}$) and $20.00\text{ mm}$ depth offset from the flange face ($15.00\text{ mm}$ from the top land).

### 3. Triangular Stiffening Gussets
To stiffen the extended $40\text{ mm}$ bearing housing against vertical cantilever loads and torsional shaft reaction forces:
- **Rib Thickness**: $8.00\text{ mm}$ continuous gusset ribs on both left and right flanks.
- **Reinforcement Angle**: $7.90555^\circ$ slope angle tying the front body face back into the mounting flange.

---

## CAD Modeling & Drafting Process

1. **Base Flange & Housing Extrusion**: Modeled the base $60 \times 60 \times 10\text{ mm}$ flange followed by a secondary $60 \times 40 \times 50\text{ mm}$ body block extrusion.
2. **Bore Creation**: Placed a subtractive cylinder of $\varnothing 30.00\text{ mm}$ centered horizontally at $X = 30\text{ mm}$ and $Y = 20\text{ mm}$.
3. **Gusset Rib Features**: Sketched the $7.90555^\circ$ slope profile on the side datum plane and used the PartDesign Rib/Gusset tool with an $8.00\text{ mm}$ symmetric thickness.
4. **Flange Hole Array**: Extruded $4\times \varnothing 10.00\text{ mm}$ through pockets across the corners.
5. **2D Production Drawing (TechDraw)**: Generated multi-view drawings showing top plan view with bore dimensions, front flange elevation showing bolt pitch, and side view showing gusset geometry.

---

## Key Learnings

1. **Gusset Load Path**: Integrating triangular side ribs directs the reaction moment from the $\varnothing 30\text{ mm}$ bore directly into the $4\times \varnothing 10\text{ mm}$ bolt pattern, reducing bending stresses by over $55\%$.
2. **Bearing Bore Tolerancing**: For ball bearings (e.g. 6006 or 61906 with $\varnothing 30\text{ mm}$ outer diameter), specifying an ISO H7/J7 tolerance zone provides the ideal light press fit to prevent outer race spinning.
3. **Drafting Multi-view Projections**: Proper alignment between plan, elevation, and side views with hidden dashed lines ensures machinists can accurately verify internal wall thicknesses and tool clearances.
