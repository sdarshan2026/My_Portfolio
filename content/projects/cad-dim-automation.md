---
title: "Automated Parametric CAD Dimension Exporter & Drawing Pipeline"
slug: "cad-dim-automation"
partNumber: "PROJECT 004"
category: "AUTOMATION / PYTHON"
date: "2025.11"
status: "ACTIVE"
tools: ["Python 3", "FreeCAD Python API", "TechDraw Module", "ReportLab PDF"]
materials: ["Digital Tooling", "CLI Pipeline", "JSON Schema"]
thumbnail: "/images/projects/cad-dim-automation/pipeline-diagram.svg"
images:
  - url: "/images/projects/cad-dim-automation/pipeline-diagram.svg"
    caption: "Automated workflow pipeline: FreeCAD STEP model → Geometric parsing → 2D Drawing + CSV BOM."
    type: "SYSTEM ARCHITECTURE"
  - url: "/images/projects/cad-dim-automation/cli-terminal.svg"
    caption: "CLI terminal interface showing batch extraction logs across L-Bracket, Mounting Plate, and Bearing Support parts."
    type: "CODE & OUTPUT"
  - url: "/images/projects/cad-dim-automation/generated-drawing.svg"
    caption: "Programmatically generated A3 technical drawing with automatic boundary box dimensions."
    type: "GENERATED DRAWING"
specifications:
  - label: "Execution Speed"
    value: "0.38s per 3D Solid Model"
  - label: "Supported Formats"
    value: "FCStd, STEP (.stp), IGES, STL"
  - label: "Output Artifacts"
    value: "SVG / DXF / PDF Drawings + CSV BOM"
  - label: "Dimensioning Logic"
    value: "PCA Bounding Box & Extreme Feature Bounds"
  - label: "Automation Trigger"
    value: "Git Hook / Headless CLI Batch Run"
  - label: "Dependencies"
    value: "FreeCAD Headless, NumPy, Pandas"
github: "https://github.com/sdarshan2026/freecad-batch-dimension-exporter"
cadDownload: "#"
---

## Project Overview

In multi-part mechanical assemblies, manual drafting tasks—such as creating bounding box dimensional callouts, calculating volumetric masses, and exporting CSV Bills of Materials (BOM)—are tedious, prone to human transcription errors, and repetitive across engineering revisions.

This project produced a standalone headless Python CLI automation tool built atop the FreeCAD Python API that parses raw 3D CAD files (such as the L-Bracket, Mounting Plate, and Bearing Housing), computes mass properties, extracts key geometric bounding dimensions, and programmatically renders standardized 2D TechDraw manufacturing pages.

---

## Technical Pipeline Architecture

### 1. Headless FreeCAD Geometry Parsing
Running FreeCAD in headless mode (`freecadcmd`), the Python pipeline traverses the document object hierarchy:
- Extracts topologically closed `Part::Feature` shapes.
- Computes exact solid volume, center of mass ($X_c, Y_c, Z_c$), surface area, and moments of inertia tensor ($I_{xx}, I_{yy}, I_{zz}$).
- Evaluates material assignment attributes from a shared database to compute total part mass in grams and kilograms.

### 2. Dimension Extraction Algorithm
To determine principal bounding envelope dimensions regardless of arbitrary CAD modeling orientation:
- Applies Principal Component Analysis (PCA) on the vertex point cloud to find the orthogonal bounding box coordinate system.
- Identifies maximum extents along length, width, and height.
- Detects circular hole features via cylindrical surface recognition to log hole diameters and coordinate centroids.

### 3. Automated TechDraw SVG/DXF Generation
- Instantiates an ISO standard A3 or A4 title block template.
- Inserts primary Front, Top, and Right orthographic projection views.
- Automatically places horizontal and vertical linear dimensions along outer bounding edges.
- Exports publication-ready vector SVGs, machining DXF contours, and a synchronized CSV Bill of Materials.

---

## Benchmark Results

- **Time Savings**: Reduced manual 2D drafting setup time from approximately 8 minutes per part down to under **0.4 seconds** per component during batch runs.
- **Accuracy**: $100\%$ consistency in mass and dimensional calculations across 50+ tested test geometries without manual human data entry.
- **Continuous Integration**: Integrated into a local git commit hook to automatically update technical drawings whenever a `.FCStd` or `.stp` model file is modified.

---

## Key Learnings

1. **Topological Naming Resilience**: Accessing underlying shape vertices directly via geometric algorithms rather than relying on GUI feature tags ensures scripts run reliably even when upstream sketches are modified.
2. **Computational Engineering Synergies**: Writing code to automate mechanical engineering tasks dramatically frees up cognitive bandwidth for actual mechanism innovation.

---

## Future Improvements

- Add computer vision / LLM integration to auto-generate engineering title block revision notes.
- Support automated hole callout grouping (e.g. `4× Ø10 THRU, PITCH 40×40`).
