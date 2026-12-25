/* =============================================================================
 *  i18n-ph.js — traduzioni inglesi del costruttore di reticoli esteso e del
 *  modulo 3 (fononi: catena di atomi, calore specifico di Debye).
 *  Chiave = testo italiano normalizzato (le formule restano in LaTeX).
 * ============================================================================= */
(() => {
  'use strict';
  const I = I18N, T = s => I.t(s);

  I.add({
    /* ---- home ---- */
    '9 strumenti interattivi · equazioni reali': '9 interactive tools · real equations',
    'Tre percorsi': 'Three paths',
    'Fononi': 'Phonons',
    'Modulo 3': 'Module 3',
    'ω(k) · acustico e ottico · Debye': 'ω(k) · acoustic and optical · Debye',
    'Vibrazioni del reticolo: dispersione di una catena di atomi, rami acustico e ottico, calore specifico.':
      'Lattice vibrations: dispersion of an atomic chain, acoustic and optical branches, specific heat.',
    'Catena e dispersione': 'Chain and dispersion', 'Calore specifico di Debye': 'Debye specific heat',
    'Fononi e Vibrazioni Reticolari': 'Phonons and Lattice Vibrations',
    'Catena di atomi': 'Atomic chain', 'Dispersione, rami acustico e ottico': 'Dispersion, acoustic and optical branches',
    'Calore specifico': 'Specific heat', 'Modelli di Einstein e Debye': 'Einstein and Debye models',

    /* ---- costruttore di reticoli ---- */
    'Cubici': 'Cubic', 'Tetragonali': 'Tetragonal', 'Ortorombici': 'Orthorhombic',
    'Esagonale e romboedrico': 'Hexagonal and rhombohedral', 'Monoclini e triclino': 'Monoclinic and triclinic',
    'Blenda di zinco (ZnS, GaAs)': 'Zincblende (ZnS, GaAs)', 'Salgemma (NaCl)': 'Rock salt (NaCl)',
    'Cloruro di cesio (CsCl)': 'Caesium chloride (CsCl)',
    'Tetragonale semplice (P)': 'Simple tetragonal (P)', 'Tetragonale a corpo centrato (I)': 'Body-centred tetragonal (I)',
    'Ortorombico semplice (P)': 'Simple orthorhombic (P)', 'Ortorombico a basi centrate (C)': 'Base-centred orthorhombic (C)',
    'Ortorombico a corpo centrato (I)': 'Body-centred orthorhombic (I)', 'Ortorombico a facce centrate (F)': 'Face-centred orthorhombic (F)',
    'Esagonale semplice': 'Simple hexagonal', 'Esagonale compatto (hcp)': 'Hexagonal close-packed (hcp)',
    'Romboedrico (trigonale)': 'Rhombohedral (trigonal)', 'Monoclino semplice (P)': 'Simple monoclinic (P)',
    'Monoclino a basi centrate (C)': 'Base-centred monoclinic (C)', 'Triclino (P)': 'Triclinic (P)',
    // etichette dei reticoli (badge)
    'Cubico semplice (SC)': 'Simple cubic (SC)', 'Cubico a corpo centrato (BCC)': 'Body-centred cubic (BCC)',
    'Cubico a facce centrate (FCC)': 'Face-centred cubic (FCC)', 'Diamante': 'Diamond',
    'Blenda di zinco (due specie)': 'Zincblende (two species)', 'Salgemma NaCl (due specie)': 'Rock salt NaCl (two species)',
    'Cloruro di cesio CsCl (due specie)': 'Caesium chloride CsCl (two species)',
    'Esagonale compatto (hcp, base a due atomi)': 'Hexagonal close-packed (hcp, two-atom basis)',
    // direzioni di contatto
    '⟨100⟩ (spigoli)': '⟨100⟩ (edges)', '⟨111⟩ (diagonali di corpo)': '⟨111⟩ (body diagonals)',
    '⟨110⟩ (diagonali di faccia)': '⟨110⟩ (face diagonals)', '⟨111⟩ (legami tetraedrici)': '⟨111⟩ (tetrahedral bonds)',
    '⟨100⟩ (legami catione–anione)': '⟨100⟩ (cation–anion bonds)',
    'lungo a e c': 'along a and c', 'diagonali di corpo': 'body diagonals', 'lungo gli assi': 'along the axes',
    'diagonali della base': 'base diagonals', 'diagonali di faccia': 'face diagonals',
    'nel piano e lungo c': 'in the plane and along c', 'nel piano e a ±c/2': 'in the plane and at ±c/2',
    'lungo i tre assi': 'along the three axes',
    // parametri e pannello dati
    'Rapporto b/a': 'Ratio b/a', 'Rapporto c/a': 'Ratio c/a', 'Angolo α': 'Angle α', 'Angolo β': 'Angle β', 'Angolo γ': 'Angle γ',
    'Sistema cristallino': 'Crystal system', 'Cubico': 'Cubic', 'Tetragonale': 'Tetragonal', 'Ortorombico': 'Orthorhombic',
    'Esagonale': 'Hexagonal', 'Romboedrico': 'Rhombohedral', 'Monoclino': 'Monoclinic', 'Triclino': 'Triclinic',
    'Angoli incompatibili: cella degenere': 'Incompatible angles: degenerate cell',
    'V cella': 'Cell volume', 'struttura A7 (due atomi con parametro u)': 'A7 structure (two atoms with parameter u)',

    /* ---- teoria: reticoli di Bravais ---- */
    'I 14 reticoli di Bravais': 'The 14 Bravais lattices',
    'Ogni reticolo ha una cella con tre lunghezze $a,b,c$ e tre angoli $\\alpha,\\beta,\\gamma$. La simmetria impone vincoli su questi parametri e divide i reticoli in 7 sistemi cristallini; con i centramenti (P semplice, I corpo centrato, F facce centrate, C basi centrate) si ottengono 14 reticoli.':
      'Every lattice has a cell with three lengths $a,b,c$ and three angles $\\alpha,\\beta,\\gamma$. Symmetry constrains these parameters and splits the lattices into 7 crystal systems; with the centrings (P primitive, I body-centred, F face-centred, C base-centred) one gets 14 lattices.',
    'Cubico: $a=b=c$, angoli di $90^\\circ$ (SC, BCC, FCC).': 'Cubic: $a=b=c$, angles of $90^\\circ$ (SC, BCC, FCC).',
    'Tetragonale: $a=b\\ne c$, angoli di $90^\\circ$ (P, I).': 'Tetragonal: $a=b\\ne c$, angles of $90^\\circ$ (P, I).',
    'Ortorombico: $a\\ne b\\ne c$, angoli di $90^\\circ$ (P, C, I, F).': 'Orthorhombic: $a\\ne b\\ne c$, angles of $90^\\circ$ (P, C, I, F).',
    'Esagonale: $a=b\\ne c$, $\\gamma=120^\\circ$.': 'Hexagonal: $a=b\\ne c$, $\\gamma=120^\\circ$.',
    'Romboedrico (trigonale): $a=b=c$, $\\alpha=\\beta=\\gamma\\ne90^\\circ$.': 'Rhombohedral (trigonal): $a=b=c$, $\\alpha=\\beta=\\gamma\\ne90^\\circ$.',
    'Monoclino: $a\\ne b\\ne c$, un angolo $\\beta\\ne90^\\circ$ (P, C).': 'Monoclinic: $a\\ne b\\ne c$, one angle $\\beta\\ne90^\\circ$ (P, C).',
    'Triclino: nessun vincolo.': 'Triclinic: no constraints.',
    'Il reticolo esagonale compatto (hcp) non è un reticolo di Bravais: è un reticolo esagonale con base di due atomi, in $(0,0,0)$ e $(\\tfrac13,\\tfrac23,\\tfrac12)$. Lo stesso vale per diamante, blenda, NaCl e CsCl, che sono reticoli cubici con una base. Con le sfere di raggio massimo $r=d_{min}/2$ il fattore di impacchettamento è $\\mathrm{APF}=N\\tfrac43\\pi r^3/V_{cella}$ e per hcp con $c/a=\\sqrt{8/3}\\approx1.633$ vale $0.740$, come FCC.':
      'The hexagonal close-packed lattice (hcp) is not a Bravais lattice: it is a hexagonal lattice with a two-atom basis, at $(0,0,0)$ and $(\\tfrac13,\\tfrac23,\\tfrac12)$. The same holds for diamond, zincblende, NaCl and CsCl, which are cubic lattices with a basis. With spheres of maximum radius $r=d_{min}/2$ the packing fraction is $\\mathrm{APF}=N\\tfrac43\\pi r^3/V_{cell}$ and for hcp with $c/a=\\sqrt{8/3}\\approx1.633$ it equals $0.740$, like FCC.',
    'Nelle strutture a due specie (NaCl, CsCl, blenda) ogni specie ha il proprio colore: atomi uguali hanno sempre lo stesso colore, ovunque siano nella cella.':
      'In two-species structures (NaCl, CsCl, zincblende) each species has its own colour: identical atoms always have the same colour, wherever they sit in the cell.',

    /* ---- catena di atomi ---- */
    'Catena di atomi: dispersione dei fononi': 'Atomic chain: phonon dispersion',
    'Vibrazione della catena': 'Chain vibration', 'spostamenti amplificati': 'displacements magnified',
    'Catena': 'Chain', 'Monoatomica (una massa)': 'Monatomic (one mass)', 'Biatomica (due masse)': 'Diatomic (two masses)',
    "Ramo mostrato nell'animazione": 'Branch shown in the animation', 'Acustico': 'Acoustic', 'Ottico': 'Optical',
    'Massa $M_1$': 'Mass $M_1$', 'Massa $M_2$': 'Mass $M_2$', 'Costante elastica $C$': 'Spring constant $C$',
    'Passo reticolare $a$': 'Lattice spacing $a$', "Vettore d'onda $k$": 'Wave vector $k$', 'Animazione': 'Animation',
    'catena monoatomica': 'monatomic chain', 'catena biatomica': 'diatomic chain',
    'ramo acustico': 'acoustic branch', 'ramo ottico': 'optical branch',
    'u_n (spostamento)': 'u_n (displacement)', 'ν(k)': 'ν(k)',
    'v_s (k → 0)': 'v_s (k → 0)', 'ν (k attuale)': 'ν (current k)', 'ν massima = (1/π)√(C/M)': 'max ν = (1/π)√(C/M)',
    'ν acustico al bordo': 'acoustic ν at the zone edge', 'ν ottico a k = 0': 'optical ν at k = 0',
    'ν ottico al bordo': 'optical ν at the zone edge', 'gap in frequenza': 'frequency gap',
    'V/U (rapporto tra le ampiezze)': 'V/U (amplitude ratio)',
    'I due atomi della cella si muovono in fase: moto acustico.': 'The two atoms of the cell move in phase: acoustic motion.',
    'I due atomi della cella si muovono in opposizione di fase: moto ottico.': 'The two atoms of the cell move in antiphase: optical motion.',
    'Con due atomi per cella la zona di Brillouin si dimezza: il ramo ottico nasce dal ripiegamento della catena monoatomica.':
      'With two atoms per cell the Brillouin zone is halved: the optical branch comes from the folding of the monatomic chain.',
    'Un atomo per cella: un solo ramo, acustico. A k = π/a gli atomi vicini oscillano in opposizione e la velocità di gruppo si annulla.':
      'One atom per cell: a single, acoustic branch. At k = π/a neighbouring atoms oscillate in antiphase and the group velocity vanishes.',

    /* ---- teoria: catena ---- */
    'Equazione del moto e relazione di dispersione': 'Equation of motion and dispersion relation',
    "Gli atomi, di massa $M$, sono legati ai primi vicini da molle di costante $C$ e spostati di $u_n$ dalla posizione di equilibrio $na$. Per l'atomo $n$:":
      'The atoms, of mass $M$, are bound to their nearest neighbours by springs of constant $C$ and displaced by $u_n$ from the equilibrium position $na$. For atom $n$:',
    'Si cerca un\'onda $u_n = u\\,e^{i(kna-\\omega t)}$ e si ottiene:': 'Looking for a wave $u_n = u\\,e^{i(kna-\\omega t)}$ one obtains:',
    "La curva è periodica in $k$ di $2\\pi/a$: basta la prima zona di Brillouin, $-\\pi/a<k\\le\\pi/a$. Per $k\\to0$ è lineare, $\\omega=v_s k$ con $v_s=a\\sqrt{C/M}$ (la velocità del suono), e ai bordi di zona $\\omega$ è massima e la velocità di gruppo $v_g=d\\omega/dk$ si annulla (onda stazionaria).":
      'The curve is periodic in $k$ with period $2\\pi/a$: the first Brillouin zone, $-\\pi/a<k\\le\\pi/a$, is enough. For $k\\to0$ it is linear, $\\omega=v_s k$ with $v_s=a\\sqrt{C/M}$ (the speed of sound), and at the zone edges $\\omega$ is maximal and the group velocity $v_g=d\\omega/dk$ vanishes (standing wave).',
    'Catena biatomica: rami acustico e ottico': 'Diatomic chain: acoustic and optical branches',
    'Con due atomi per cella, di masse $M_1$ e $M_2$ e cella lunga $a$, ci sono due equazioni accoppiate. Le soluzioni sono due rami:':
      'With two atoms per cell, of masses $M_1$ and $M_2$ and cell length $a$, there are two coupled equations. The solutions are two branches:',
    "Ramo acustico ($-$): $\\omega\\to0$ per $k\\to0$, i due atomi della cella si muovono in fase, come in un'onda sonora. Al bordo di zona vale $\\sqrt{2C/M_{pesante}}$.":
      'Acoustic branch ($-$): $\\omega\\to0$ for $k\\to0$, the two atoms of the cell move in phase, as in a sound wave. At the zone edge it equals $\\sqrt{2C/M_{heavy}}$.',
    "Ramo ottico ($+$): $\\omega(0)=\\sqrt{2C(1/M_1+1/M_2)}$, i due atomi si muovono in opposizione di fase (il centro di massa resta fermo). Se sono ioni di carica opposta l'onda genera un dipolo oscillante e interagisce con la luce infrarossa. Al bordo di zona vale $\\sqrt{2C/M_{leggero}}$.":
      'Optical branch ($+$): $\\omega(0)=\\sqrt{2C(1/M_1+1/M_2)}$, the two atoms move in antiphase (the centre of mass stays still). If they are ions of opposite charge the wave produces an oscillating dipole and couples to infrared light. At the zone edge it equals $\\sqrt{2C/M_{light}}$.',
    'Tra i due rami si apre una gap in frequenza, tanto più larga quanto più le masse sono diverse: per $M_1=M_2$ si chiude e si ritrova la catena monoatomica ripiegata.':
      'A frequency gap opens between the two branches, wider the more different the masses are: for $M_1=M_2$ it closes and the folded monatomic chain is recovered.',
    'Quantizzazione: i fononi': 'Quantisation: phonons',
    'Ogni modo normale $(k,\\text{ramo})$ è un oscillatore armonico con energie $E=\\hbar\\omega\\,(n+\\tfrac12)$. Il quanto di eccitazione, di energia $\\hbar\\omega(k)$ e quasi-impulso $\\hbar k$, è il fonone. Con $N$ celle e $r$ atomi per cella ci sono $3rN$ modi in 3D: 3 rami acustici e $3r-3$ ottici.':
      'Every normal mode $(k,\\text{branch})$ is a harmonic oscillator with energies $E=\\hbar\\omega\\,(n+\\tfrac12)$. The quantum of excitation, with energy $\\hbar\\omega(k)$ and quasi-momentum $\\hbar k$, is the phonon. With $N$ cells and $r$ atoms per cell there are $3rN$ modes in 3D: 3 acoustic branches and $3r-3$ optical ones.',

    /* ---- calore specifico ---- */
    'Calore specifico reticolare: Debye ed Einstein': 'Lattice specific heat: Debye and Einstein',
    'Materiale (imposta $\\Theta_D$)': 'Material (sets $\\Theta_D$)',
    'Temperatura di Debye $\\Theta_D$': 'Debye temperature $\\Theta_D$', 'Temperatura $T$': 'Temperature $T$',
    'temperatura di Debye non definita': 'Debye temperature not defined',
    'Materiale': 'Material', 'legge T³': 'T³ law', 'Debye': 'Debye', 'Dulong-Petit': 'Dulong-Petit',
    'g(ν) di Debye': 'Debye g(ν)', 'modi eccitati g·n(ν, T)': 'excited modes g·n(ν, T)',
    'C_V Debye / 3Nk_B': 'Debye C_V / 3Nk_B', 'C_V Debye': 'Debye C_V', 'C_V Einstein': 'Einstein C_V',
    'Dulong-Petit 3R': 'Dulong-Petit 3R', 'legge T³: 1944·(T/Θ_D)³': 'T³ law: 1944·(T/Θ_D)³',
    'Regime di bassa temperatura: C_V ∝ T³, contano solo i fononi acustici con ħω ≲ k_BT.':
      'Low-temperature regime: C_V ∝ T³, only acoustic phonons with ħω ≲ k_BT matter.',
    'Sopra Θ_D tutti i modi sono eccitati: si ritrova Dulong-Petit.': 'Above Θ_D all modes are excited: Dulong-Petit is recovered.',
    'Regime intermedio: i modi di frequenza più alta si stanno "accendendo".': 'Intermediate regime: the higher-frequency modes are "switching on".',
    'Calore specifico reticolare': 'Lattice specific heat', 'Modello di Einstein': 'Einstein model', 'Modello di Debye': 'Debye model',
    "L'energia termica del reticolo è la somma sui modi, ciascuno popolato da bosoni (Bose-Einstein):":
      'The thermal energy of the lattice is the sum over the modes, each populated by bosons (Bose-Einstein):',
    'Ad alta temperatura ogni modo contribuisce $k_B$ e si ritrova la legge di Dulong-Petit, $C_V=3Nk_B$ ($\\approx 24.9$ J mol$^{-1}$K$^{-1}$), indipendente dal materiale. A bassa temperatura il valore sperimentale tende invece a zero: il calore specifico classico è sbagliato.':
      'At high temperature every mode contributes $k_B$ and the Dulong-Petit law is recovered, $C_V=3Nk_B$ ($\\approx 24.9$ J mol$^{-1}$K$^{-1}$), independent of the material. At low temperature the measured value instead goes to zero: the classical specific heat is wrong.',
    'Tutti i $3N$ oscillatori hanno la stessa frequenza $\\omega_E$, con $\\Theta_E=\\hbar\\omega_E/k_B$:':
      'All $3N$ oscillators have the same frequency $\\omega_E$, with $\\Theta_E=\\hbar\\omega_E/k_B$:',
    'Spiega la caduta a bassa $T$, ma esponenziale ($\\propto e^{-\\Theta_E/T}$): troppo rapida rispetto ai dati, che seguono una legge di potenza.':
      'It explains the drop at low $T$, but exponential ($\\propto e^{-\\Theta_E/T}$): too fast compared with the data, which follow a power law.',
    'Si sostituisce la dispersione vera con $\\omega=v_sk$ fino a una frequenza di taglio $\\omega_D$, scelta in modo da avere esattamente $3N$ modi. La densità degli stati è quadratica, $g(\\omega)=9N\\omega^2/\\omega_D^3$, e $\\Theta_D=\\hbar\\omega_D/k_B$:':
      'The true dispersion is replaced by $\\omega=v_sk$ up to a cutoff frequency $\\omega_D$, chosen to have exactly $3N$ modes. The density of states is quadratic, $g(\\omega)=9N\\omega^2/\\omega_D^3$, and $\\Theta_D=\\hbar\\omega_D/k_B$:',
    "Per $T\\ll\\Theta_D$ l'integrale tende a $4\\pi^4/15$ e si ottiene la legge di Debye $C_V=\\tfrac{12\\pi^4}{5}Nk_B\\,(T/\\Theta_D)^3$, confermata dagli esperimenti: sono eccitati solo i fononi acustici di bassa energia, con $\\hbar\\omega\\lesssim k_BT$. Per $T\\gg\\Theta_D$ tende a Dulong-Petit.":
      'For $T\\ll\\Theta_D$ the integral tends to $4\\pi^4/15$ and one obtains the Debye law $C_V=\\tfrac{12\\pi^4}{5}Nk_B\\,(T/\\Theta_D)^3$, confirmed by experiments: only low-energy acoustic phonons, with $\\hbar\\omega\\lesssim k_BT$, are excited. For $T\\gg\\Theta_D$ it tends to Dulong-Petit.',
    '$\\Theta_D$ è la scala di temperatura del materiale: alta per i legami rigidi e gli atomi leggeri (diamante, Be), bassa per quelli molli e pesanti (Bi, Au).':
      '$\\Theta_D$ is the temperature scale of the material: high for stiff bonds and light atoms (diamond, Be), low for soft, heavy ones (Bi, Au).'
  });

  I.rule(/^Struttura ipotetica: il (.+) reale è (.+)\. La costante a resta quella sperimentale\.$/,
    m => `Hypothetical structure: real ${T(m[1])} is ${T(m[2])}. The constant a stays the experimental one.`);
  I.rule(/^a = ([\d.]+) · b = ([\d.]+) · c = ([\d.]+) Å$/, m => `a = ${m[1]} · b = ${m[2]} · c = ${m[3]} Å`);
  I.rule(/^gap ([\d.]+) THz$/, m => `gap ${m[1]} THz`);
  I.rule(/^T\/Θ_D = ([\d.]+)$/, m => `T/Θ_D = ${m[1]}`);
  I.rule(/^APF ideale (.+)$/, m => `Ideal APF ${m[1]}`);
})();
