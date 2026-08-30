---
title: "Automated Benchtop Tensile Testing & Data Acquisition Rig"
slug: "tensile-test-rig"
partNumber: "PRJ_003"
category: "MECHATRONICS / AUTOMATION"
date: "2026.01"
status: "OPERATIONAL"
tools: ["FreeCAD", "Python (NumPy, Matplotlib)", "Arduino C++", "HX711 ADC", "Lead Screw Drive"]
materials: ["2040 Aluminum Extrusion", "S-Type Load Cell (5kN)", "NEMA 23 Stepper", "Linear Rails"]
thumbnail: "/images/projects/tensile-test-rig/rig-isometric.svg"
images:
  - url: "/images/projects/tensile-test-rig/rig-isometric.svg"
    caption: "3D CAD assembly of twin lead-screw tensile testing frame with dual linear rail guides."
    type: "CAD SOLID"
  - url: "/images/projects/tensile-test-rig/stress-strain-plot.svg"
    caption: "Real-time engineering stress-strain curve recorded during dogbone tensile pull."
    type: "TEST PLOT"
  - url: "/images/projects/tensile-test-rig/schematic-wiring.svg"
    caption: "Mechatronic schematic showing Arduino, HX711 24-bit ADC, and TB6600 stepper driver."
    type: "SYSTEM SCHEMATIC"
specifications:
  - label: "Maximum Tensile Force"
    value: "5,000 N (5.0 kN)"
  - label: "Crosshead Travel"
    value: "180 mm"
  - label: "Drive Mechanism"
    value: "Dual T8 Leadscrews with Anti-backlash Nuts"
  - label: "Speed Range"
    value: "0.5 – 50.0 mm/min (ISO 527 Compliant)"
  - label: "Load Cell Resolution"
    value: "24-Bit ADC (0.05 N Resolution)"
  - label: "Position Feedback"
    value: "Optical Rotary Encoder (0.005 mm/step)"
  - label: "Data Acquisition Rate"
    value: "80 Hz Real-time Serial Stream"
github: "https://github.com/darshan-engineering/automated-tensile-rig"
cadDownload: "#"
---

## Project Overview

Understanding the mechanical behavior of materials (yield strength, ultimate tensile strength, Young's modulus, and elongation at break) is fundamental to mechanical engineering. Commercial Universal Testing Machines (UTMs) are massive, proprietary, and inaccessible for rapid iterative benchtop specimen testing.

This project entailed engineering a compact, benchtop automated tensile testing frame capable of pulling standard ASTM D638 / ISO 527 plastic specimens up to 5 kN while recording real-time load vs. elongation data via Python.

---

## Mechanical Frame Architecture

### 1. Dual Linear Rail & Lead Screw Structure
- **Extrusion Chassis**: Constructed from heavy-duty 2040 T-slot aluminum extrusions with triangular gusset braces to maintain frame squareness under 5 kN compressive column loads.
- **Twin Driven Screws**: Two synchronized T8 pitch leadscrews driven by a closed-loop NEMA 23 stepper motor via a GT2 timing belt loop, preventing crosshead racking or non-axial specimen twisting.
- **Linear Bearing Guides**: Dual MGN12H linear guide rails ensure pure axial travel with minimal friction loss ($<0.02\text{ N}$ parasitic drag).

### 2. Wedge Grip Mechanism
Custom self-tightening serrated wedge grips were designed in FreeCAD and 3D printed with hardened steel jaw inserts. Under increasing tensile load, the wedge angle naturally clamps the specimen tighter, completely preventing slippage at high stresses.

---

## Mechatronics & Data Acquisition (DAQ)

- **Sensor Hardware**: High-precision S-type strain gauge load cell (5 kN rating) coupled with an HX711 24-bit low-noise analog-to-digital converter.
- **Firmware**: Arduino C++ firmware running a non-blocking constant-strain-rate velocity controller with hardware limit switches for over-travel protection.
- **Python DAQ Client**: Custom Python desktop script communicating via USB Serial at 115,200 baud:
  - Automatically zeros tare weight before run.
  - Plots live Stress vs. Strain curves using `matplotlib.animation`.
  - Calculates Young's modulus ($E = \frac{\Delta \sigma}{\Delta \varepsilon}$ in linear elastic region) and 0.2% offset yield strength automatically upon rupture detection.

---

## Experimental Validation & Results

Tested standard PLA dogbone specimens (ASTM D638 Type IV) printed with 100% infill:
- **Measured Ultimate Tensile Strength (UTS)**: $56.4\text{ MPa}$ (matches published literature benchmark of $55 - 60\text{ MPa}$).
- **Measured Young's Modulus**: $3.42\text{ GPa}$.
- **Rupture Repeatability**: Standard deviation across 5 consecutive tests was less than $3.1\%$, confirming excellent mechanical repeatability and sensor calibration linearity.

---

## Key Learnings

1. **Machine Frame Compliance**: The physical deflection of the load frame itself must be calibrated and subtracted from the total crosshead displacement to obtain true specimen elongation without requiring an external optical extensometer.
2. **Signal Filtering**: Strain gauge microvolt signals are susceptible to electromagnetic interference from stepper motor PWM chopping; hardware RC low-pass filters and shielded twisted-pair wiring are mandatory.
3. **Mechatronic Integration**: Combining mechanical mechanism design with automated sensor logging bridges physical design with digital validation.

---

## Future Improvements

- Integrate an optical camera with OpenCV digital image correlation (DIC) for non-contact strain field mapping.
- Add compression platens for testing 3D printed lattice crashworthiness.
