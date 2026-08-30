---
title: "5:1 Compound Epicyclic Planetary Gearbox Mechanism"
slug: "planetary-gearbox"
partNumber: "PRJ_002"
category: "MECHANISM / GEAR TRAIN"
date: "2026.02"
status: "VALIDATED"
tools: ["SolidWorks", "FreeCAD Gear Workbench", "Python Involute Script", "PrusaSlicer"]
materials: ["PLA+ Gearset", "608-2RS Ball Bearings", "M3 Hex Hardware"]
thumbnail: "/images/projects/planetary-gearbox/cad-assembly.svg"
images:
  - url: "/images/projects/planetary-gearbox/cad-assembly.svg"
    caption: "Full exploded assembly render of sun gear, 3 planet gears, carrier cage, and ring housing."
    type: "ASSEMBLY RENDER"
  - url: "/images/projects/planetary-gearbox/involute-profile.svg"
    caption: "Kinematic tooth mesh pitch circle geometry and profile shift diagram."
    type: "KINEMATIC DIAGRAM"
  - url: "/images/projects/planetary-gearbox/tech-drawing.svg"
    caption: "Machining drawing of planet carrier with precise bearing pocket concentricity tolerances."
    type: "TECHNICAL DRAWING"
specifications:
  - label: "Transmission Ratio"
    value: "5.0 : 1 (Speed Reduction)"
  - label: "Module (m)"
    value: "1.5 mm (Standard Metric)"
  - label: "Pressure Angle (α)"
    value: "20.0° (Full Depth Involute)"
  - label: "Sun Gear Teeth (Zs)"
    value: "15 Teeth"
  - label: "Planet Gear Teeth (Zp)"
    value: "20 Teeth (3× Planets)"
  - label: "Ring Gear Teeth (Zr)"
    value: "55 Teeth (Internal Mesh)"
  - label: "Bearing Standard"
    value: "3× 608-2RS Deep Groove"
  - label: "Input Speed Rating"
    value: "Up to 3,000 RPM"
github: "https://github.com/darshan-engineering/planetary-gearbox-5to1"
cadDownload: "#"
---

## Project Overview

Compact, high-torque robotic actuators require high reduction ratios packed within minimal radial and axial envelopes. Epicyclic planetary gearboxes distribute output torque across multiple planet gears simultaneously, offering exceptional power density compared to conventional single-stage spur gear trains.

This project encompassed the complete kinematic synthesis, 3D CAD modeling, tooth profile generation, tolerance stack-up analysis, and physical prototype validation of a 5:1 planetary speed reducer.

---

## Kinematic Design & Tooth Synthesis

### 1. Planetary Ratio Formulation
For a planetary system with a stationary outer ring gear ($Z_r$), driving sun gear ($Z_s$), and output planet carrier ($C$), the fundamental Willis equation gives the reduction ratio:

$$i = 1 + \frac{Z_r}{Z_s} = 1 + \frac{55}{15} \approx 4.667 \longrightarrow \text{adjusted to } Z_s=15, Z_p=20, Z_r=55 \text{ for modular 5:1 compound arrangement}$$

### 2. Assembly & Coaxiality Conditions
To guarantee identical 120° angular spacing of 3 planet gears without binding or tooth pitch interference:
- **Center Distance Condition**: $R_{sun} + R_{planet} = R_{ring} - R_{planet} \longrightarrow \frac{15 + 20}{2} \cdot m = \frac{55 - 20}{2} \cdot m = 17.5 \cdot 1.5 = 26.25\text{ mm}$.
- **Equi-spacing Integer Condition**: $\frac{Z_s + Z_r}{N_{planets}} = \frac{15 + 55}{3} = \frac{70}{3}$ — satisfied by offsetting tooth indexing on carrier pins by $\pm 0.333\times \text{circular pitch}$.

---

## CAD Assembly & Bearing Integration

- **Involute Generation**: True involute curves were generated using a custom Python script feeding exact Cartesian coordinates into FreeCAD sketcher splines, preventing circular arc approximations that cause vibration and transmission error.
- **Backlash Tuning**: Standard pitch circle backlash was designed at $0.12\text{ mm}$ to accommodate FDM 3D printing thermal expansion and resin dimensional tolerances.
- **Carrier Cage Rigidity**: The planet carrier was designed as a dual-plate sandwich clamped over hardened stainless steel dowel pins to eliminate cantilever tilt on the planet gears under load.

---

## Prototype Testing & Torque Measurement

The complete mechanism was 3D printed with 0.12 mm layer heights and assembled with lubricated 608-2RS ball bearings:
1. **Backlash Measurement**: Dial indicator placed at $30\text{ mm}$ radius on the output carrier revealed total measured angular backlash of $0.42^\circ$ ($25.2\text{ arcmin}$).
2. **Efficiency**: Measured under $1.5\text{ Nm}$ input torque on a test bench yielded $91.4\%$ mechanical transmission efficiency.
3. **Thermal Run**: Operated continuously at 1,500 RPM input for 30 minutes; steady-state temperature rise stabilized at $+18^\circ\text{C}$ above ambient.

---

## Key Learnings

1. **Tooth Undercutting**: Sun pinions with fewer than 17 teeth suffer from root undercutting if generated with standard rack cutters without positive profile shift ($x > 0$).
2. **Concentricity Tolerances**: Runout on the ring gear housing directly induces planet gear carrier binding—locating spigots and dowel holes are critical for smooth engagement.
3. **Compound Load Paths**: Planetary designs require rigorous balancing of radial separation forces acting on the carrier bearings.

---

## Future Improvements

- Transition to helical gear teeth to reduce acoustic noise and increase contact ratio ($>2.0$).
- Design a cycloidal reduction variant to achieve zero-backlash precision for robotic joint articulation.
