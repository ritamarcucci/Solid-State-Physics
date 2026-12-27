# Solid State Physics Visualizer

Interactive web lab for solid-state physics: crystallography, X-ray diffraction, band theory and lattice vibrations, with 3D visualizations and adjustable parameters. Bilingual (Italian / English).

**Live demo:** https://solid-state-physics-seven.vercel.app

Started as an optional task of the Solid State Physics course at Politecnico di Torino and developed as a self-directed project. Built with AI-assisted coding: I chose the physical models, the reference data and the structure of the tool, and checked the computed band diagrams against textbook figures.

## Modules

**1. Crystallography**
- *Lattice builder*: the 14 Bravais lattices plus hcp, diamond, zincblende (ZnS, GaAs), rocksalt (NaCl) and CsCl; adjustable axis ratios, angles and atomic radius.
- *Real ↔ reciprocal space*: crystal, reciprocal lattice, Ewald sphere and Laue detector.
- *X-ray room*: powder diffractogram with Debye–Scherrer rings, Miller indices, 2θ, d-spacing, multiplicity, structure factor and Debye–Waller factor.

**2. Band theory**
- Kronig–Penney model.
- Tight binding: 1D monatomic and diatomic chains; 3D SC, BCC and FCC lattices; Bi (sp³ with spin–orbit) and graphene (π bands).
- Empirical pseudopotentials (plane waves): Si, GaAs, Al, Be, Mg. Other metals use a simplified nearly-free-electron model.

**3. Phonons**
- Dispersion of monatomic and diatomic chains (acoustic and optical branches).
- Lattice specific heat: Debye and Einstein models.

Each module includes a theory section with the underlying equations.

## Accuracy and limitations

This is a teaching tool, not a research code.
- The computed Si band gap is about 0.8 eV against 1.12 eV experimental.
- Be, Mg and Bi are qualitative/approximate; the Bi tight-binding parameters were not checked against the original table and were validated on the T–L overlap, the gap at L and the experimental carrier density.
- Transition metals (Fe, Ni, Cu, Ag, Au, W, Mo) are not covered.
- Band diagrams were compared with the corresponding textbook figures [add the materials you checked, e.g. Si, GaAs, graphene].

## Run locally

Plain HTML/CSS/JavaScript, no build step and no npm. A static server is required (the modules load local files):

```
python3 -m http.server 8000
```

then open http://localhost:8000. Three.js, Chart.js and MathJax are loaded from CDN.

## Author

Rita Marcucci, Physical Engineering student at Politecnico di Torino.
License: [e.g. MIT]

---

# Italiano

Laboratorio web interattivo di fisica dello stato solido: cristallografia, diffrazione, teoria delle bande e fononi. HTML + CSS + JavaScript vanilla; Three.js, Chart.js e MathJax caricati da CDN. Nessun build, nessun npm.

## Struttura

```
index.html        struttura della SPA e testi di teoria
css/style.css     tema, layout (sidebar + 2/3 grafica + 1/3 controlli), animazioni
js/physics.js     costanti, database materiali, tutte le equazioni (testabile con Node)
js/visuals.js     scene Three.js, grafici Chart.js, rivelatore Canvas 2D
js/i18n.js        selettore IT | EN: traduce i testi a runtime (nodi di testo, attributi, grafici)
js/i18n-static.js traduzioni inglesi dei testi di index.html (UI, teoria, note)
js/i18n-dyn.js    traduzioni inglesi dei testi prodotti da main.js / physics.js (pannelli dati, badge, materiali)
js/i18n-ph.js     traduzioni inglesi del costruttore di reticoli esteso e del modulo Fononi
js/home-fx.js     effetti della Home (reticolo 3D hero, reveal, contatori); vedi design/design.md
js/main.js        navigazione con hash (#/cryst/lattice …) e controller degli strumenti
```

## File HTML unico

`python build-standalone.py` genera `solid-state-lab-standalone.html`: CSS e JavaScript sono incorporati, quindi si apre con un doppio clic, senza server. Servono solo Internet per le librerie da CDN (Three.js, Chart.js, MathJax) e i font. Va rigenerato dopo ogni modifica al sito.

## Avvio locale

Serve un server statico (i moduli caricano file locali):

```
python3 -m http.server 8000
```

poi apri http://localhost:8000

## Deploy su Vercel

1. Carica la cartella su un repository GitHub.
2. Su vercel.com → Add New Project → importa il repository.
3. Framework preset: Other, nessun build command, output directory: la radice.

## Fonti dei dati

* Bismuto (bande 3D): tight binding sp³ con spin-orbita sull'A7 nello stile di Liu & Allen, PRB 52, 1566 (1995); parametri non verificati sulla tabella originale, validati su sovrapposizione T–L, gap in L e densità di portatori sperimentali
* Grafene (bande 3D): π di primi e secondi vicini, t = 2.8 eV, t′ = 0.1 eV (valori standard della letteratura)
* Costanti reticolari, temperature di Debye: Kittel, Introduction to Solid State Physics
* Elettroni di valenza: Ashcroft & Mermin, Tab. 1.1
* Fattori di forma atomici (Cromer-Mann): International Tables for Crystallography Vol. C, Tab. 6.1.1.4
* Hopping ssσ: regola universale di Harrison (η = −1.40)
* Raggi di empty core: N. W. Ashcroft, Phys. Lett. 23, 48 (1966)

## Test rapido della fisica

```
node -e "const P=require('./js/physics.js'); console.log(P.STRUCTURES.fcc.apfIdeal)"
```
