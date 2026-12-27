# Solid State Physics Visualizer

🇮🇹 [Leggi in italiano](README.it.md)

Interactive web lab for solid-state physics: crystallography, X-ray diffraction, band theory and lattice vibrations, with 3D visualizations and adjustable parameters. Bilingual interface (Italian / English).

**Live demo:** https://solid-state-physics-seven.vercel.app

Started as an optional task of the Solid State Physics course at Politecnico di Torino and developed as a self-directed project. Built with AI-assisted coding: I chose the physical models, the reference data and the structure of the tool, and checked the computed band diagrams against textbook figures.

Plain HTML + CSS + vanilla JavaScript; Three.js, Chart.js and MathJax are loaded from CDN. No build step, no npm.

## Screenshots

![Real bands of silicon along L→Γ→X→W→K→Γ, with the crystal structure and the Brillouin zone](screenshots/bands-3d.webp)
*Real bands of silicon along L→Γ→X→W→K→Γ, with the crystal structure and the Brillouin zone.*

![Real ↔ reciprocal space bridge: Ewald spheres and Laue detector](screenshots/ewald-laue.webp)
*Real ↔ reciprocal space bridge: Ewald spheres and Laue detector.*

## Modules

### 1. Crystallography
- **Lattice builder**: the 14 Bravais lattices plus hcp, diamond, zincblende (ZnS, GaAs), rocksalt (NaCl) and CsCl; adjustable axis ratios, angles and atomic radius.
- **Real ↔ reciprocal space**: crystal, reciprocal lattice, Ewald sphere and Laue detector.
- **X-ray room**: powder diffractogram with Debye–Scherrer rings, Miller indices, 2θ, d-spacing, multiplicity, structure factor and Debye–Waller factor.

### 2. Band theory
- Kronig–Penney model.
- Tight binding: 1D monatomic and diatomic chains; 3D SC, BCC and FCC lattices; Bi (sp³ with spin–orbit) and graphene (π bands).
- Empirical pseudopotentials (plane waves): Si, Ge, GaAs, Al, Be, Mg. Other metals use a simplified nearly-free-electron model.

### 3. Phonons
- Dispersion of monatomic and diatomic chains (acoustic and optical branches), with an animation of the vibrating atoms.
- Lattice specific heat: Debye and Einstein models.

Each module includes a theory section with the underlying equations.

## Accuracy and limitations

This is a teaching tool, not a research code.

- The empirical-pseudopotential gap of Si comes out at about 0.8 eV, below the experimental 1.12 eV; the topology of the bands and the positions of the extrema (indirect gap, minimum about 85% of the way from Γ to X) are correct. The experimental gap is shown next to the computed one.
- Be, Mg and Bi are qualitative/approximate: Be gets the right topology but not the details of the Fermi pockets; Bi gets band overlap and the gap at L to the right order of magnitude. Bi tight-binding parameters were validated on the T–L overlap, the gap at L and the experimental carrier density.
- Transition metals (Fe, Ni, Cu, Ag, Au, W, Mo) are available in the crystallography tools; their d bands are not modelled.
- Phonons are limited to 1D chains and the Debye/Einstein specific heat: no 3D phonon dispersion of real materials.
- Band diagrams were compared with the corresponding textbook figures.

## Project structure

```
index.html        SPA structure and theory texts
css/style.css     theme, layout (sidebar + 2/3 graphics + 1/3 controls), animations
js/physics.js     constants, materials database, all equations (testable with Node)
js/visuals.js     Three.js scenes, Chart.js plots, Canvas 2D detector
js/i18n.js        IT | EN switch: translates texts at runtime (text nodes, attributes, charts)
js/i18n-static.js English translations of the texts in index.html (UI, theory, notes)
js/i18n-dyn.js    English translations of texts produced by main.js / physics.js
js/i18n-ph.js     English translations of the extended lattice builder and the Phonons module
js/home-fx.js     Home page effects (3D hero lattice, reveal, counters); see design/design.md
js/main.js        hash navigation (#/cryst/lattice …) and tool controllers
```

## Single HTML file

`python build-standalone.py` generates `solid-state-lab-standalone.html`: CSS and JavaScript are embedded, so it opens with a double click, no server needed. Internet is only required for the CDN libraries (Three.js, Chart.js, MathJax) and the fonts. Regenerate it after every change to the site.

## Run locally

A static server is required (the modules load local files):

```
python3 -m http.server 8000
```

then open http://localhost:8000

## Deploy on Vercel

1. Push the folder to a GitHub repository.
2. On vercel.com → *Add New Project* → import the repository.
3. Framework preset: **Other**, no build command, output directory: the root.

## Data sources

- Bismuth (3D bands): sp³ tight binding with spin–orbit on A7, in the style of Liu & Allen, PRB 52, 1566 (1995); parameters not checked against the original table, validated on the T–L overlap, the gap at L and the experimental carrier density
- Graphene (3D bands): first- and second-neighbour π bands, t = 2.8 eV, t′ = 0.1 eV (standard literature values)
- Lattice constants, Debye temperatures: Kittel, *Introduction to Solid State Physics*
- Valence electrons: Ashcroft & Mermin, Table 1.1
- Atomic form factors (Cromer–Mann): *International Tables for Crystallography* Vol. C, Table 6.1.1.4
- ssσ hopping: Harrison's universal rule (η = −1.40)
- Empty-core radii: N. W. Ashcroft, Phys. Lett. 23, 48 (1966)

## Author

Rita Marcucci, Physical Engineering student at Politecnico di Torino.

License: [MIT](LICENSE)
