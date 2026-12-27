# Solid State Lab

🇬🇧 [Read in English](README.md)

Laboratorio web interattivo di fisica dello stato solido: cristallografia, diffrazione a raggi X, teoria delle bande e vibrazioni reticolari, con visualizzazioni 3D e parametri regolabili. Interfaccia bilingue (italiano / inglese).

**Demo online:** https://solid-state-physics-seven.vercel.app

Nato come attività facoltativa del corso di Fisica dello Stato Solido al Politecnico di Torino e sviluppato come progetto personale. Realizzato con programmazione assistita dall'AI: i modelli fisici, i dati di riferimento e la struttura dello strumento li ho scelti io, e ho confrontato i diagrammi di banda calcolati con le figure dei libri di testo.

HTML + CSS + JavaScript vanilla; Three.js, Chart.js e MathJax caricati da CDN. Nessun build, nessun npm.

## Schermate

![Bande reali del silicio lungo L→Γ→X→W→K→Γ, con struttura cristallina e zona di Brillouin](screenshots/bands-3d.webp)
*Bande reali del silicio lungo L→Γ→X→W→K→Γ, con struttura cristallina e zona di Brillouin.*

![Ponte spazio reale ↔ reciproco: sfere di Ewald e rivelatore di Laue](screenshots/ewald-laue.webp)
*Ponte spazio reale ↔ reciproco: sfere di Ewald e rivelatore di Laue.*

## Moduli

### 1. Cristallografia
- **Costruttore di reticoli**: i 14 reticoli di Bravais più hcp, diamante, blenda di zinco (ZnS, GaAs), salgemma (NaCl) e CsCl; rapporti tra gli assi, angoli e raggio atomico regolabili.
- **Spazio reale ↔ reciproco**: cristallo, reticolo reciproco, sfera di Ewald e rivelatore di Laue.
- **Stanza dei raggi X**: diffrattogramma di polveri con anelli di Debye-Scherrer, indici di Miller, 2θ, distanza tra i piani, molteplicità, fattore di struttura e fattore di Debye-Waller.

### 2. Teoria delle bande
- Modello di Kronig-Penney.
- Tight binding: catene 1D monoatomiche e biatomiche; reticoli 3D SC, BCC e FCC; Bi (sp³ con spin-orbita) e grafene (bande π).
- Pseudopotenziali empirici (onde piane): Si, Ge, GaAs, Al, Be, Mg. Gli altri metalli usano un modello semplificato di elettroni quasi liberi.

### 3. Fononi
- Dispersione di catene monoatomiche e biatomiche (rami acustico e ottico), con animazione degli atomi che vibrano.
- Calore specifico reticolare: modelli di Debye ed Einstein.

Ogni modulo ha una sezione di teoria con le equazioni alla base.

## Accuratezza e limiti

È uno strumento didattico, non un codice di ricerca.

- La gap del Si con lo pseudopotenziale empirico risulta circa 0.8 eV, sotto il valore sperimentale di 1.12 eV; la topologia delle bande e la posizione degli estremi (gap indiretta, minimo a circa l'85% di Γ→X) sono corrette. La gap sperimentale è mostrata accanto a quella calcolata.
- Be, Mg e Bi sono qualitativi/approssimati: il Be ha la topologia giusta ma non i dettagli delle tasche di Fermi; il Bi ha sovrapposizione di bande e gap in L dell'ordine di grandezza giusto. I parametri tight binding del Bi sono stati validati su sovrapposizione T–L, gap in L e densità di portatori sperimentale.
- I metalli di transizione (Fe, Ni, Cu, Ag, Au, W, Mo) sono disponibili negli strumenti di cristallografia; le loro bande d non sono modellate.
- I fononi sono limitati alle catene 1D e al calore specifico di Debye/Einstein: niente dispersione fononica 3D di materiali reali.
- I diagrammi di banda sono stati confrontati con le figure corrispondenti dei libri di testo.

## Struttura del progetto

```
index.html        struttura della SPA e testi di teoria
css/style.css     tema, layout (sidebar + 2/3 grafica + 1/3 controlli), animazioni
js/physics.js     costanti, database materiali, tutte le equazioni (testabile con Node)
js/visuals.js     scene Three.js, grafici Chart.js, rivelatore Canvas 2D
js/i18n.js        selettore IT | EN: traduce i testi a runtime (nodi di testo, attributi, grafici)
js/i18n-static.js traduzioni inglesi dei testi di index.html (UI, teoria, note)
js/i18n-dyn.js    traduzioni inglesi dei testi prodotti da main.js / physics.js
js/i18n-ph.js     traduzioni inglesi del costruttore di reticoli esteso e del modulo Fononi
js/home-fx.js     effetti della Home (reticolo 3D hero, reveal, contatori); vedi design/design.md
js/main.js        navigazione con hash (#/cryst/lattice …) e controller degli strumenti
```

## File HTML unico

`python build-standalone.py` genera `solid-state-lab-standalone.html`: CSS e JavaScript sono incorporati, quindi si apre con un doppio clic, senza server. Serve Internet solo per le librerie da CDN (Three.js, Chart.js, MathJax) e per i font. Va rigenerato dopo ogni modifica al sito.

## Avvio locale

Serve un server statico (i moduli caricano file locali):

```
python3 -m http.server 8000
```

poi apri http://localhost:8000

## Deploy su Vercel

1. Carica la cartella su un repository GitHub.
2. Su vercel.com → *Add New Project* → importa il repository.
3. Framework preset: **Other**, nessun build command, output directory: la radice.

## Fonti dei dati

- Bismuto (bande 3D): tight binding sp³ con spin-orbita sull'A7 nello stile di Liu & Allen, PRB 52, 1566 (1995); parametri non verificati sulla tabella originale, validati su sovrapposizione T–L, gap in L e densità di portatori sperimentale
- Grafene (bande 3D): bande π di primi e secondi vicini, t = 2.8 eV, t′ = 0.1 eV (valori standard della letteratura)
- Costanti reticolari, temperature di Debye: Kittel, *Introduction to Solid State Physics*
- Elettroni di valenza: Ashcroft & Mermin, Tab. 1.1
- Fattori di forma atomici (Cromer-Mann): *International Tables for Crystallography* Vol. C, Tab. 6.1.1.4
- Hopping ssσ: regola universale di Harrison (η = −1.40)
- Raggi di empty core: N. W. Ashcroft, Phys. Lett. 23, 48 (1966)

## Autrice

Rita Marcucci, studentessa di Ingegneria Fisica al Politecnico di Torino.

Licenza: [MIT](LICENSE)
