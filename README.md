# Darshan S // Personal Mechanical Engineering Portfolio & Archive

A minimal, monochrome, technical personal digital archive created for **Darshan S**, a Mechanical Engineering student.

This archive documents mechanical design, parametric CAD solid modeling, 2D technical drawings, physical prototyping, mechanism synthesis, Python engineering automation, and AI-assisted workflows.

---

## 📐 Design Philosophy

Inspired by the monochrome design ethos of **Nothing OS**:
- **Monochrome Palette**: High-contrast black, white, and subtle zinc hairline borders.
- **Dual Typography Stack**: **Ndot matrix font** for principal titles and headers; clean, high-legibility **sans-serif typography** for technical specifications, narrative body copy, and metadata tags.
- **Technical Micro-Details**: ISO 128 / ASME Y14.5 drafting conventions, datum indicators, crosshair markers, and zero-flicker Dark / Light mode toggle.
- **In-Flow Navigation Index**: Responsive vertical control panel for seamless section navigation.

---

## 🛠️ Built Engineering Projects & Case Studies

### 01 / 90° Formed L-Bracket with Precision Bend Radii (`/projects/l-bracket`)
- Structural right-angle bracket engineered to transfer cantilevered loads across orthogonal planes.
- **Envelope**: $80 \times 60 \times 40\text{ mm}$ ($10\text{ mm}$ uniform wall thickness).
- **Radii**: $R6.0\text{ mm}$ inner bend radius, $R16.0\text{ mm}$ outer bend radius ($R_{outer} - R_{inner} = t$).
- **Fasteners**: $2\times \varnothing 11.0\text{ mm}$ clearance holes ($h=64\text{ mm}$, $d=25\text{ mm}$) for M10 socket fasteners.
- **Documentation**: Includes 3D CAD solid model screenshots, orthographic 2D drawings, and K-factor bend allowance analyses.

### 02 / 4-Hole Symmetrical Base Mounting Plate (`/projects/mounting-plate`)
- Precision interface plate for securing sub-assemblies and machine beds.
- **Envelope**: $120 \times 80 \times 10\text{ mm}$.
- **Fillets**: $4\times R5.0\text{ mm}$ rounded corner radii.
- **Pattern**: $4\times \varnothing 8.0\text{ mm}$ clearance holes arranged on a symmetrical $60 \times 40\text{ mm}$ rectangular pitch.
- **Documentation**: ISO 2768-m tolerance matrices, CAD wireframe schematics, and metrology notes.

### 03 / Flanged Bearing Support Bracket with Stiffening Gussets (`/projects/flanged-bearing-bracket`)
- Rigid housing for rotary shafts and lead screws engineered against cantilever moments.
- **Base Flange**: $60 \times 60 \times 10\text{ mm}$ with $4\times \varnothing 10.0\text{ mm}$ mounting holes ($40 \times 40\text{ mm}$ pitch).
- **Body & Bore**: $60 \times 40 \times 50\text{ mm}$ body block housing a central $\varnothing 30.0\text{ mm}$ H7 bearing bore.
- **Gusset Ribs**: $2\times 8.0\text{ mm}$ side stiffening ribs ($7.90555^\circ$ slope angle) reducing reaction bending stress by over $55\%$.

### 04 / Automated Parametric CAD Exporter & Drawing Pipeline (`/projects/cad-dim-automation`)
- Standalone headless Python CLI automation tool built atop the FreeCAD Python API.
- Automatically parses raw 3D CAD solids (`.FCStd`, `.stp`), computes PCA bounding envelopes, generates 2D TechDraw orthographic projections, and exports CSV Bills of Materials in under $0.38\text{ seconds}$ per part.

---

## 🔬 Additional Archive Sections

- **02 / Work & Academic Experience**: Chronological history of mechanical engineering coursework, machine shop tooling, metrology, and materials testing labs.
- **03 / Technical Skills & Taxonomy**: Categorized skill matrix covering CAD/CAM, GD&T, Kinematics, FEA, Python Automation, and Prototyping.
- **04 / Notes & Lab Experiments**: Engineering logbook detailing bend radius ratios, gusset stress transfer, coordinate tolerancing, and FreeCAD API scripting.
- **05 / About & Engineering Ethos**: First-principles physical feedback loop methodology (Equations → CAD → Prototype → Metrology → Automation).
- **06 / Contact Terminal**: Direct channels for mail and technical collaborations.

---

© Darshan S. All technical rights reserved.
