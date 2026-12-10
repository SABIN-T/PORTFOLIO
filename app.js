/* ==========================================================================
   Sabin T — Editorial Monochrome Portfolio
   Interactive Physics Simulations, Optical Interconnects, Thermal Animations,
   Adaptive Visitor Lens, Gestures & Digital vCard
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Central Portfolio Configuration
   */
  const PROFILE_LINKS = {
    linkedin: 'https://www.linkedin.com',
    github: 'https://github.com/SABIN-T',
    cvPdf: '', // e.g. 'assets/Sabin_T_CV.pdf'
    formEndpoint: '', // e.g. 'https://formspree.io/f/your-id'
    labReports: {
      al2o3: '',
      'lab-ybco': '',
      'lab-xrd': '',
      'lab-ito': '',
      'lab-stm': '',
    },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function haptic(ms) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms || 8);
    } catch {}
  }

  /* ------------------------------------------------------------------------
     Monochrome Scientific Figure SVGs (Fallback until real PNG/JPG in assets/)
     ------------------------------------------------------------------------ */
  const FIGURE_SVGS = {
    al2o3: `
      <svg class="modal-figure__svg" viewBox="0 0 420 150" role="img" aria-label="Optical stack diagram of Al2O3 on Silicon">
        <g stroke="currentColor" stroke-opacity="0.14" stroke-width="1">
          <line x1="0" y1="35" x2="420" y2="35"/><line x1="0" y1="70" x2="420" y2="70"/>
          <line x1="105" y1="0" x2="105" y2="150"/><line x1="210" y1="0" x2="210" y2="150"/><line x1="315" y1="0" x2="315" y2="150"/>
        </g>
        <g stroke="currentColor" stroke-width="1.5" fill="none">
          <line x1="90" y1="16" x2="165" y2="82"/><line x1="165" y1="82" x2="240" y2="16"/>
          <line x1="165" y1="82" x2="195" y2="114" stroke-dasharray="4 3"/>
          <line x1="195" y1="114" x2="225" y2="82" stroke-dasharray="4 3"/>
          <line x1="225" y1="82" x2="300" y2="16"/>
        </g>
        <rect x="20" y="82" width="380" height="32" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
        <rect x="20" y="114" width="380" height="26" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.2"/>
        <g fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9.5">
          <text x="28" y="75" opacity="0.65">AIR (n₀ = 1.00)</text>
          <text x="28" y="102" font-weight="600">Al₂O₃ DIELECTRIC FILM · d, n₁(λ)</text>
          <text x="28" y="131" font-weight="600">SILICON SUBSTRATE · n₂(λ)</text>
        </g>
      </svg>`,
    vanamap: `
      <svg class="modal-figure__svg" viewBox="0 0 420 150" role="img" aria-label="VanaMap full-stack architecture schematic">
        <g stroke="currentColor" stroke-width="1.2" fill="none">
          <rect x="22" y="28" width="110" height="94" rx="8" fill="currentColor" fill-opacity="0.05"/>
          <rect x="155" y="28" width="110" height="94" rx="8" fill="currentColor" fill-opacity="0.09"/>
          <rect x="288" y="28" width="110" height="94" rx="8" fill="currentColor" fill-opacity="0.05"/>
          <line x1="132" y1="75" x2="155" y2="75"/><line x1="265" y1="75" x2="288" y2="75"/>
        </g>
        <g fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">
          <text x="77" y="58" font-weight="700">REACT CLIENT</text>
          <text x="77" y="76" opacity="0.7">Room Simulator</text>
          <text x="77" y="92" opacity="0.7">Vercel Edge</text>
          <text x="210" y="58" font-weight="700">NODE / EXPRESS</text>
          <text x="210" y="76" opacity="0.7">Recommendation</text>
          <text x="210" y="92" opacity="0.7">JWT + Commerce</text>
          <text x="343" y="58" font-weight="700">DATA LAYER</text>
          <text x="343" y="76" opacity="0.7">MongoDB Atlas</text>
          <text x="343" y="92" opacity="0.7">Cloudinary CDN</text>
        </g>
      </svg>`,
    refractive: `
      <svg class="modal-figure__svg" viewBox="0 0 420 150" role="img" aria-label="Refractive index versus solute concentration trend">
        <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1">
          <line x1="48" y1="20" x2="48" y2="124"/><line x1="48" y1="124" x2="395" y2="124"/>
          <line x1="48" y1="90" x2="395" y2="90" stroke-dasharray="3 4"/><line x1="48" y1="55" x2="395" y2="55" stroke-dasharray="3 4"/>
        </g>
        <line x1="65" y1="112" x2="375" y2="34" stroke="currentColor" stroke-width="1.8"/>
        <g fill="currentColor">
          <circle cx="85" cy="107" r="3.2"/><circle cx="145" cy="91" r="3.2"/><circle cx="205" cy="77" r="3.2"/>
          <circle cx="268" cy="61" r="3.2"/><circle cx="330" cy="46" r="3.2"/><circle cx="368" cy="36" r="3.2"/>
        </g>
        <g fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">
          <text x="56" y="28">n(C) = n₀ + k·C</text>
          <text x="260" y="140" opacity="0.7">SOLUTE CONCENTRATION (C) →</text>
        </g>
      </svg>`,
    'lab-ybco': `
      <svg class="modal-figure__svg" viewBox="0 0 420 150" role="img" aria-label="YBCO superconducting resistance-temperature transition profile">
        <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1">
          <line x1="48" y1="18" x2="48" y2="124"/><line x1="48" y1="124" x2="395" y2="124"/>
          <line x1="168" y1="18" x2="168" y2="124" stroke-dasharray="3 3"/>
        </g>
        <path d="M 55 123 L 154 123 C 166 123, 168 68, 178 60 L 380 28" fill="none" stroke="currentColor" stroke-width="2"/>
        <g fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">
          <text x="174" y="34" font-weight="600">Tc Transition (~90 K)</text>
          <text x="60" y="114" opacity="0.7">R → 0 Ω</text>
          <text x="268" y="140" opacity="0.7">TEMPERATURE (K) →</text>
        </g>
      </svg>`,
    'lab-xrd': `
      <svg class="modal-figure__svg" viewBox="0 0 420 150" role="img" aria-label="YBCO X-ray diffraction intensity peaks versus 2-theta">
        <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1">
          <line x1="42" y1="18" x2="42" y2="124"/><line x1="42" y1="124" x2="398" y2="124"/>
        </g>
        <path d="M 46 120 L 92 120 L 98 96 L 104 120 L 148 120 L 155 72 L 162 120 L 196 120 L 204 24 L 212 120 L 246 120 L 253 84 L 260 120 L 308 120 L 315 58 L 322 120 L 356 120 L 362 94 L 368 120 L 392 120" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <g fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">
          <text x="216" y="32" font-weight="600">(103)/(110) Peak</text>
          <text x="275" y="140" opacity="0.7">2θ (DEGREES) →</text>
        </g>
      </svg>`,
    'lab-ito': '',
    'lab-stm': '',
  };

  /* ------------------------------------------------------------------------
     Structured Dossier Modal Data
     ------------------------------------------------------------------------ */
  const DOSSIER_ITEMS = {
    al2o3: {
      kicker: 'M.Sc. Thesis Project · IIT Palakkad · Jul 2025 – Mar 2026',
      title: 'Thin Film Analysis of Al₂O₃ on Silicon Using Low-Cost Spectroscopic Reflectometry',
      summary:
        'Supervised by Dr. Arvind Ajoy (Associate Professor, Dept. of Electrical Engineering, IIT Palakkad). Engineered an accessible, non-destructive thin-film metrology pipeline combining custom optical hardware calibration with analytical electromagnetic modelling.',
      asset: 'assets/al2o3-setup.png',
      captionLeft: 'Fig. 01 · Al₂O₃ / Si Optical Stack',
      captionRight: 'Hamamatsu C12880MA · TMM',
      highlights: [
        'Designed, built, and calibrated a low-cost spectroscopic reflectometry setup anchored by a Hamamatsu C12880MA mini-spectrometer.',
        'Formulated wavelength-dependent reflectance models using Fresnel equations and the Transfer Matrix Method (TMM) for Al₂O₃ dielectric layers on silicon substrates.',
        'Implemented Python (NumPy, SciPy, Matplotlib) non-linear spectral fitting pipelines to extract film thickness accurately.',
        'Quantified measurement repeatability and precision through statistical analysis across repeated spectral acquisitions.',
      ],
      tags: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'Hamamatsu C12880MA', 'Fresnel Equations', 'Transfer Matrix Method'],
    },
    vanamap: {
      kicker: 'Startup Project · Dec 2025 · Live Deployment',
      title: 'VanaMap: Intelligent Plant Recommendation Platform',
      summary:
        'Full-stack production web application deployed at www.vanamap.online, bridging environmental data analysis with interactive spatial visualization and e-commerce.',
      asset: 'assets/vanamap-preview.png',
      captionLeft: 'Fig. 02 · Full-Stack Platform Flow',
      captionRight: 'www.vanamap.online',
      highlights: [
        'Architected and deployed an end-to-end MERN stack platform recommending suitable plant species based on user location and environmental parameters.',
        'Engineered an interactive room simulation experience enabling users to visualize plant placement before selection.',
        'Integrated JWT-secured authentication, Cloudinary media management, MongoDB Atlas persistence, and a complete e-commerce checkout workflow on Vercel.',
      ],
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'Cloudinary', 'Vercel'],
      link: { label: 'Open www.vanamap.online', href: 'https://www.vanamap.online' },
    },
    refractive: {
      kicker: 'B.Sc. Optics Project · Mar 2023 · University of Calicut',
      title: 'Concentration Dependence of Refractive Index of Liquids',
      summary:
        'Conducted at Government Arts and Science College Nadapuram, University of Calicut. Investigated optical dispersion and concentration-dependent refractive index shifts in liquid solutions.',
      asset: 'assets/refractive-curve.png',
      captionLeft: 'Fig. 03 · Concentration–Index Trend',
      captionRight: 'Optical Spectrometry',
      highlights: [
        'Measured refractive indices across systematically varied solute concentrations using a precision optical spectrometer.',
        'Established and validated the quantitative concentration–refractive index relationship for calibration and solution analysis.',
      ],
      tags: ['Spectrometer', 'Optical Metrology', 'Refractive Index', 'Data Calibration'],
    },
    'lab-ybco': {
      kicker: 'Advanced Lab Report 01 · Solid-State Processing & PPMS',
      title: 'YBCO Synthesis and Electrical Characterization',
      summary:
        'End-to-end solid-state fabrication and cryogenic transport characterization of the high-Tc superconductor YBa₂Cu₃O₇₋δ (YBCO).',
      asset: 'assets/ybco-ppms.png',
      captionLeft: 'Lab 01 · R–T Superconducting Transition',
      captionRight: 'PPMS Four-Probe',
      highlights: [
        'Synthesized YBCO bulk samples through precursor mixing, calcination, sintering, controlled oxygen annealing, and pelletization.',
        'Executed Physical Property Measurement System (PPMS) four-probe resistance and I–V measurements across temperature sweeps.',
        'Analysed resistance–temperature (R–T) curves to accurately identify the superconducting transition temperature.',
      ],
      tags: ['Solid-State Synthesis', 'Calcination & Sintering', 'Oxygen Annealing', 'PPMS', 'Four-Probe I–V'],
    },
    'lab-xrd': {
      kicker: 'Advanced Lab Report 02 · Crystallography & Microstructure',
      title: 'X-Ray Diffraction and Microstructural Analysis of YBCO',
      summary:
        'Structural verification and line-broadening analysis of synthesized YBCO powders to evaluate crystalline purity, grain size, and lattice strain.',
      asset: 'assets/ybco-xrd.png',
      captionLeft: 'Lab 02 · Diffraction Peaks & Fitting',
      captionRight: 'Match! · Origin · W–H',
      highlights: [
        'Performed crystallographic phase identification using Match! software against reference diffraction patterns.',
        'Applied baseline correction and profile peak fitting in Origin to extract accurate peak positions and FWHM values.',
        'Used Williamson–Hall analysis to decouple crystallite size and microstrain contributions.',
      ],
      tags: ['XRD', 'Match!', 'Origin', 'Peak Fitting', 'Williamson–Hall Analysis'],
    },
    'lab-ito': {
      kicker: 'Advanced Lab Report 03 · UV–VIS–NIR Spectrophotometry',
      title: 'Optical Characterization of Indium Tin Oxide (ITO) Thin Films',
      summary:
        'Optical transmission, absorption, and electronic bandgap evaluation of transparent conducting oxide (ITO) thin films. Drag the tangent slider below to explore the Tauc-plot direct bandgap extraction.',
      asset: 'assets/ito-tauc.png',
      microLab: 'tauc',
      highlights: [
        'Acquired and processed UV–VIS–NIR absorption spectra using a bare-glass reference and rigorous baseline correction.',
        'Constructed Tauc plots to determine both direct and indirect optical bandgaps of the ITO thin film.',
      ],
      tags: ['UV–VIS–NIR', 'Spectrophotometry', 'Baseline Correction', 'Tauc-Plot Analysis', 'ITO Thin Films'],
    },
    'lab-stm': {
      kicker: 'Advanced Lab Report 04 · Scanning Tunnelling Microscopy',
      title: 'Atomic-Scale Surface Characterization of HOPG using STM',
      summary:
        'Nanoscale topography and quantum tunnelling spectroscopy on Highly Oriented Pyrolytic Graphite (HOPG). Drag the split-curtain slider below to compare Forward vs. Retrace constant-current scan consistency.',
      asset: 'assets/hopg-stm.png',
      microLab: 'stm',
      highlights: [
        'Acquired constant-current STM images and compared forward and retrace scans to validate imaging stability and minimize drift artifacts.',
        'Analysed I–V and I–distance (I–z) spectroscopy alongside atomic line profiles to characterize tunnelling behaviour and surface lattice periodicity.',
      ],
      tags: ['STM', 'HOPG', 'Constant-Current Imaging', 'I–V & I–z Spectra', 'Surface Periodicity'],
    },
  };

  /* ------------------------------------------------------------------------
     Real-World Thin-Film Applications Catalog
     ------------------------------------------------------------------------ */
  const THIN_FILM_APPS = {
    arc: {
      thickness: 90,
      badge: 'ARC · DESTRUCTIVE INTERFERENCE (n·d ≈ λ/4)',
      desc: '<strong>Anti-Reflection Coating (90 nm):</strong> Quarter-wave optical path (n·d ≈ λ/4) causes destructive interference in visible light, maximizing photon absorption in silicon solar cells and CMOS image sensors.',
    },
    gate: {
      thickness: 45,
      badge: 'HIGH-κ GATE OXIDE · ULTRA-THIN METROLOGY',
      desc: '<strong>High-κ Gate Dielectric (45 nm):</strong> Al₂O₃ serves as a high-permittivity gate insulator and surface passivation barrier in MOSFETs and III–V/Si semiconductor fabs where nm-level uniformity is critical.',
    },
    passivation: {
      thickness: 240,
      badge: 'PHOTONIC PASSIVATION · WAVEGUIDE CLADDING',
      desc: '<strong>Photonic Passivation &amp; Cladding (240 nm):</strong> Protects integrated silicon waveguides, optical interconnects, and MEMS mirrors from oxidation while controlling interfacial reflection.',
    },
    fabry: {
      thickness: 420,
      badge: 'FABRY–PÉROT CAVITY · MULTI-FRINGE FILTER',
      desc: '<strong>Fabry–Pérot Optical Filter (420 nm):</strong> Multiple constructive and destructive fringes across 340–850 nm enable narrowband wavelength selection, optical biosensors, and high-precision spectral interferometry.',
    },
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const docEl = document.documentElement;
  const scrollProgress = document.getElementById('scrollProgress');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const printCvBtn = document.getElementById('printCvBtn');
  const drawerPrintBtn = document.getElementById('drawerPrintBtn');
  const drawerVcardBtn = document.getElementById('drawerVcardBtn');
  const downloadCvBtn = document.getElementById('downloadCvBtn');

  const portraitFrame = document.getElementById('portraitFrame');
  const portraitImg = document.getElementById('portraitImg');

  const drawerOpenBtn = document.getElementById('drawerOpenBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const detailBackdrop = document.getElementById('detailBackdrop');
  const detailSheet = document.getElementById('detailSheet');
  const detailCloseBtn = document.getElementById('detailCloseBtn');
  const sheetKicker = document.getElementById('sheetKicker');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetBody = document.getElementById('sheetBody');

  const cmdOpenBtn = document.getElementById('cmdOpenBtn');
  const cmdCloseBtn = document.getElementById('cmdCloseBtn');
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  const qrOpenBtn = document.getElementById('qrOpenBtn');
  const qrCloseBtn = document.getElementById('qrCloseBtn');
  const qrBackdrop = document.getElementById('qrBackdrop');
  const qrBox = document.getElementById('qrBox');
  const downloadVcardBtn = document.getElementById('downloadVcardBtn');

  const labsTrack = document.getElementById('labsTrack');
  const deckPrevBtn = document.getElementById('deckPrevBtn');
  const deckNextBtn = document.getElementById('deckNextBtn');

  const contactForm = document.getElementById('contactForm');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');
  const formStatus = document.getElementById('formStatus');
  const cursorPill = document.getElementById('cursorPill');
  const toastEl = document.getElementById('toast');

  const linkedinEl = document.getElementById('linkedinLink');
  const githubEl = document.getElementById('githubLink');
  if (linkedinEl && PROFILE_LINKS.linkedin) linkedinEl.href = PROFILE_LINKS.linkedin;
  if (githubEl && PROFILE_LINKS.github) githubEl.href = PROFILE_LINKS.github;

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Editorial Portrait Auto-Detection
     ------------------------------------------------------------------------ */
  if (portraitImg && portraitFrame) {
    const activatePhoto = () => {
      if (portraitImg.naturalWidth > 0) portraitFrame.classList.add('has-photo');
    };
    portraitImg.addEventListener('load', activatePhoto);
    portraitImg.addEventListener('error', () => portraitFrame.classList.remove('has-photo'));
    if (portraitImg.complete) activatePhoto();
  }

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Copy to Clipboard
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    haptic(8);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('Copied: ' + text);
    } catch {
      showToast('Unable to copy automatically');
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (value) copyText(value);
    });
  });

  /* ------------------------------------------------------------------------
     One-Click CV Download & vCard (.vcf) Contact Export
     ------------------------------------------------------------------------ */
  function triggerCvDownload() {
    haptic(10);
    if (PROFILE_LINKS.cvPdf) {
      const a = document.createElement('a');
      a.href = PROFILE_LINKS.cvPdf;
      a.download = 'Sabin_T_CV.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Downloading Sabin T CV (PDF)');
    } else {
      showToast('Opening print-ready PDF view');
      setTimeout(() => window.print(), 220);
    }
  }

  function downloadVcard() {
    haptic(10);
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:T;Sabin;;;',
      'FN:Sabin T',
      'TITLE:M.Sc. Physics (IIT Palakkad) | Optical Metrology & Materials',
      'ORG:NIT Calicut / IIT Palakkad Alumnus',
      'EMAIL;TYPE=INTERNET:sabintmarch@gmail.com',
      'TEL;TYPE=CELL:+919188773534',
      'ADR;TYPE=HOME:;;Kerala;;;India',
      'URL:https://github.com/SABIN-T',
      'NOTE:Thin-Film Optical Metrology, Optical Interconnects, Temperature Dependence, PPMS, XRD, STM, Python | VanaMap: https://www.vanamap.online',
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sabin_T.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Saved Sabin_T.vcf Contact Card');
  }

  downloadCvBtn?.addEventListener('click', triggerCvDownload);
  printCvBtn?.addEventListener('click', () => window.print());
  downloadVcardBtn?.addEventListener('click', downloadVcard);
  drawerVcardBtn?.addEventListener('click', () => {
    closeDrawer();
    downloadVcard();
  });
  drawerPrintBtn?.addEventListener('click', () => {
    closeDrawer();
    setTimeout(() => window.print(), 220);
  });

  /* ------------------------------------------------------------------------
     Offline Standard QR Code Generator (Version 2-L, 25x25, GF(256) RS-ECC)
     Encodes "mailto:sabintmarch@gmail.com" cleanly with zero external CDN
     ------------------------------------------------------------------------ */
  function buildQrVersion2L(text) {
    const size = 25;
    const dataCap = 34; // Version 2-L data codewords
    const eccCount = 10; // Version 2-L ECC codewords

    const bytes = Array.from(text).map((ch) => ch.charCodeAt(0) & 0xff);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8);
    bytes.forEach((b) => pushBits(b, 8));
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      data.push(byte);
    }
    const padBytes = [0xec, 0x11];
    let pIdx = 0;
    while (data.length < dataCap) {
      data.push(padBytes[pIdx % 2]);
      pIdx++;
    }

    // GF(256) multiply (poly 0x11d)
    const gfMul = (a, b) => {
      let r = 0;
      for (let i = 0; i < 8; i++) {
        if (b & 1) r ^= a;
        const hi = a & 0x80;
        a = (a << 1) & 0xff;
        if (hi) a ^= 0x1d;
        b >>= 1;
      }
      return r;
    };

    // Reed-Solomon generator polynomial of degree eccCount
    let gen = [1];
    let root = 1;
    for (let i = 0; i < eccCount; i++) {
      const next = new Array(gen.length + 1).fill(0);
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], root);
      }
      gen = next;
      root = gfMul(root, 2);
    }

    const ecc = new Array(eccCount).fill(0);
    data.forEach((b) => {
      const factor = b ^ ecc.shift();
      ecc.push(0);
      for (let i = 0; i < eccCount; i++) {
        ecc[i] ^= gfMul(gen[i + 1], factor);
      }
    });

    const codewords = data.concat(ecc);
    const grid = Array.from({ length: size }, () => new Array(size).fill(null));
    const fixed = Array.from({ length: size }, () => new Array(size).fill(false));

    const setMod = (r, c, v, isFixed) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      grid[r][c] = v ? 1 : 0;
      if (isFixed) fixed[r][c] = true;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inside &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setMod(r, c, dark, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment pattern at (18, 18) for Version 2
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
        setMod(18 + dr, 18 + dc, dark, true);
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    // Dark module & reserve format info
    setMod(size - 8, 8, true, true);
    for (let i = 0; i < 9; i++) {
      if (!fixed[8][i]) setMod(8, i, false, true);
      if (!fixed[i][8]) setMod(i, 8, false, true);
    }
    for (let i = size - 8; i < size; i++) {
      if (!fixed[8][i]) setMod(8, i, false, true);
      if (!fixed[i][8]) setMod(i, 8, false, true);
    }

    // Place data + ECC bits in zigzag columns with Mask 0 ((r + c) % 2 === 0)
    const bitStream = [];
    codewords.forEach((cw) => {
      for (let i = 7; i >= 0; i--) bitStream.push((cw >> i) & 1);
    });

    let bIdx = 0;
    let upward = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const row = upward ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!fixed[row][c]) {
            const bit = bIdx < bitStream.length ? bitStream[bIdx++] : 0;
            const masked = (row + c) % 2 === 0 ? bit ^ 1 : bit;
            grid[row][c] = masked;
          }
        }
      }
      upward = !upward;
    }

    // Format string for ECC Level L (01) + Mask 0 (000) => precomputed 15-bit BCH: 0b111011111000100
    const fmt = 0b111011111000100;
    const fmtBits = [];
    for (let i = 14; i >= 0; i--) fmtBits.push((fmt >> i) & 1);

    const coordsA = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ];
    const coordsB = [
      [24, 8], [23, 8], [22, 8], [21, 8], [20, 8], [19, 8], [18, 8],
      [8, 17], [8, 18], [8, 19], [8, 20], [8, 21], [8, 22], [8, 23], [8, 24],
    ];
    for (let i = 0; i < 15; i++) {
      grid[coordsA[i][0]][coordsA[i][1]] = fmtBits[i];
      grid[coordsB[i][0]][coordsB[i][1]] = fmtBits[i];
    }

    const quiet = 2;
    const total = size + quiet * 2;
    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="QR Code for sabintmarch@gmail.com"><rect width="${total}" height="${total}" fill="#ffffff"/><g fill="#0a0a0a">${rects}</g></svg>`;
  }

  function openQrModal() {
    if (!qrBackdrop) return;
    haptic(8);
    if (qrBox && !qrBox.innerHTML.trim()) {
      qrBox.innerHTML = buildQrVersion2L('mailto:sabintmarch@gmail.com');
    }
    qrBackdrop.classList.add('is-open');
    qrBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    qrCloseBtn?.focus();
  }

  function closeQrModal() {
    if (!qrBackdrop?.classList.contains('is-open')) return;
    qrBackdrop.classList.remove('is-open');
    qrBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  qrOpenBtn?.addEventListener('click', openQrModal);
  qrCloseBtn?.addEventListener('click', closeQrModal);
  qrBackdrop?.addEventListener('click', (e) => {
    if (e.target === qrBackdrop) closeQrModal();
  });

  /* ------------------------------------------------------------------------
     Adaptive Visitor Lens Switcher & Quick-Proof Recruiter Prompts
     ------------------------------------------------------------------------ */
  const lensButtons = Array.from(document.querySelectorAll('[data-lens-pick]'));
  const lensTargets = Array.from(document.querySelectorAll('[data-lens]'));

  lensButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(6);
      const pick = btn.getAttribute('data-lens-pick');
      lensButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      lensTargets.forEach((card) => {
        if (pick === 'all') {
          card.classList.remove('lens-dimmed');
        } else {
          const tags = (card.getAttribute('data-lens') || '').split(/\s+/);
          card.classList.toggle('lens-dimmed', !tags.includes(pick));
        }
      });
      if (pick !== 'all') {
        showToast('Tailored view: ' + btn.textContent.trim());
      }
    });
  });

  document.querySelectorAll('[data-proof]').forEach((chip) => {
    chip.addEventListener('click', () => {
      haptic(8);
      const selector = chip.getAttribute('data-proof');
      const target = selector ? document.querySelector(selector) : null;
      if (!target) return;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      target.classList.remove('proof-highlight');
      void target.offsetWidth;
      target.classList.add('proof-highlight');
      setTimeout(() => target.classList.remove('proof-highlight'), 2400);
    });
  });

  /* ------------------------------------------------------------------------
     UPGRADED Interactive Al2O3-on-Silicon Simulator:
     - Animated Thickness Cross-Section + Travelling Optical Waves
     - Real-World Industry Application Regimes (Smooth Eased Transitions)
     - Auto-Sweep Thickness Animation
     - "Fit the Measured C12880MA Spectrum" Mini-Challenge
     ------------------------------------------------------------------------ */
  const stackCanvas = document.getElementById('stackCanvas');
  const simCanvas = document.getElementById('reflectanceCanvas');
  const thicknessSlider = document.getElementById('thicknessSlider');
  const thicknessReadout = document.getElementById('thicknessReadout');
  const simPeakLambda = document.getElementById('simPeakLambda');
  const simMeanR = document.getElementById('simMeanR');
  const simProbe = document.getElementById('simProbe');
  const simSweepBtn = document.getElementById('simSweepBtn');
  const simFitBtn = document.getElementById('simFitBtn');
  const simFitBanner = document.getElementById('simFitBanner');
  const simFitStatus = document.getElementById('simFitStatus');
  const simFitRms = document.getElementById('simFitRms');
  const simAppDesc = document.getElementById('simAppDesc');
  const simAppBtns = Array.from(document.querySelectorAll('.sim-app-btn'));

  const simState = {
    thicknessNm: 90,
    targetThicknessNm: 90,
    activeApp: 'arc',
    sweeping: false,
    sweepDir: 1,
    fitActive: false,
    fitTargetNm: 268,
    fitNoise: [],
    fitSolved: false,
    hoverLambda: null,
    wavePhase: 0,
  };

  function calcReflectanceAl2O3OnSi(lambdaNm, thicknessNm) {
    const lamUm = lambdaNm / 1000;
    const invLam2 = 1 / (lamUm * lamUm);
    const invLam4 = invLam2 * invLam2;

    const n0 = 1.0;
    const n1 = 1.755 + 0.0085 * invLam2; // Al2O3 Cauchy dispersion
    const n2 = 3.44 + 0.16 * invLam2 + 0.025 * invLam4; // Effective Si index

    const r01 = (n0 - n1) / (n0 + n1);
    const r12 = (n1 - n2) / (n1 + n2);
    const delta = (4 * Math.PI * n1 * thicknessNm) / lambdaNm;
    const cosDelta = Math.cos(delta);

    const num = r01 * r01 + r12 * r12 + 2 * r01 * r12 * cosDelta;
    const den = 1 + r01 * r01 * r12 * r12 + 2 * r01 * r12 * cosDelta;
    return Math.min(1, Math.max(0, num / den));
  }

  function generateFitChallenge() {
    const candidates = [145, 212, 268, 315, 376, 442];
    const filtered = candidates.filter((v) => Math.abs(v - simState.thicknessNm) > 55);
    simState.fitTargetNm = filtered[Math.floor(Math.random() * filtered.length)] || 268;
    simState.fitSolved = false;
    simState.fitNoise = [];
    for (let i = 0; i <= 120; i++) {
      simState.fitNoise.push((Math.random() - 0.5) * 0.018);
    }
    simFitBanner?.classList.add('is-visible');
    simFitBanner?.classList.remove('is-solved');
    if (simFitStatus) simFitStatus.textContent = 'Drag d slider to fit dashed C12880MA data';
  }

  function drawStackCrossSection() {
    if (!stackCanvas) return;
    const ctx = stackCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = stackCanvas.clientWidth || 320;
    const h = stackCanvas.clientHeight || 112;
    stackCanvas.width = Math.max(1, Math.floor(w * dpr));
    stackCanvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = docEl.getAttribute('data-theme') === 'dark';
    const ink = isDark ? '245, 245, 245' : '10, 10, 10';
    ctx.clearRect(0, 0, w, h);

    // Physical Al2O3 layer height scales smoothly from 10px (20nm) to 44px (500nm)
    const siHeight = 24;
    const filmFrac = (simState.thicknessNm - 20) / (500 - 20);
    const filmHeight = 10 + filmFrac * 36;
    const siY = h - siHeight;
    const filmY = siY - filmHeight;

    // Silicon substrate
    ctx.fillStyle = `rgba(${ink}, 0.16)`;
    ctx.fillRect(0, siY, w, siHeight);
    ctx.strokeStyle = `rgba(${ink}, 0.55)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, siY);
    ctx.lineTo(w, siY);
    ctx.stroke();

    // Al2O3 thin film layer (physically expands/contracts!)
    ctx.fillStyle = `rgba(${ink}, 0.075)`;
    ctx.fillRect(0, filmY, w, filmHeight);
    ctx.strokeStyle = `rgba(${ink}, 0.85)`;
    ctx.beginPath();
    ctx.moveTo(0, filmY);
    ctx.lineTo(w, filmY);
    ctx.stroke();

    // Animated optical ray + phase interference waves at λ = 550 nm
    const R550 = calcReflectanceAl2O3OnSi(550, simState.thicknessNm);
    const hitX = w * 0.44;
    const bounceX = hitX + Math.max(14, filmHeight * 0.72);
    const exitX = bounceX + Math.max(14, filmHeight * 0.72);

    const drawWaveLine = (x1, y1, x2, y2, amp, alpha, dashed) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;

      ctx.beginPath();
      if (dashed) ctx.setLineDash([3, 3]);
      else ctx.setLineDash([]);
      const segs = Math.max(14, Math.floor(len / 2.5));
      for (let i = 0; i <= segs; i++) {
        const s = (i / segs) * len;
        const osc = Math.sin(s * 0.42 - simState.wavePhase) * amp;
        const px = x1 + ux * s + nx * osc;
        const py = y1 + uy * s + ny * osc;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `rgba(${ink}, ${alpha})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.setLineDash([]);
    };

    // Incident wave from Air -> Al2O3
    drawWaveLine(hitX - 58, 10, hitX, filmY, 3.2, 0.85, false);
    // Primary top-surface reflection
    drawWaveLine(hitX, filmY, hitX + 46, 10, 1.5 + R550 * 4.2, 0.35 + R550 * 0.6, false);
    // Internal wave bouncing off Silicon substrate
    drawWaveLine(hitX, filmY, bounceX, siY, 2.0, 0.55, true);
    drawWaveLine(bounceX, siY, exitX, filmY, 2.0, 0.55, true);
    // Emergent interfering wave
    drawWaveLine(exitX, filmY, exitX + 48, 10, 1.2 + R550 * 4.8, 0.3 + R550 * 0.65, false);

    // Thickness dimension bracket on right side
    const bx = w - 26;
    ctx.strokeStyle = `rgba(${ink}, 0.7)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx, filmY + 1);
    ctx.lineTo(bx, siY - 1);
    ctx.moveTo(bx - 4, filmY + 1);
    ctx.lineTo(bx + 4, filmY + 1);
    ctx.moveTo(bx - 4, siY - 1);
    ctx.lineTo(bx + 4, siY - 1);
    ctx.stroke();

    // Crisp monochrome engineering labels
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = `rgba(${ink}, 0.62)`;
    ctx.textAlign = 'left';
    const appBadge = THIN_FILM_APPS[simState.activeApp]?.badge || 'AIR / Al₂O₃ / Si';
    ctx.fillText(appBadge, 10, 13);

    ctx.fillStyle = `rgba(${ink}, 0.88)`;
    ctx.fillText(`Al₂O₃ (${Math.round(simState.thicknessNm)} nm)`, 10, filmY + Math.min(filmHeight - 3, Math.max(9, filmHeight * 0.62)));
    ctx.fillText('SILICON SUBSTRATE', 10, siY + 15);

    ctx.textAlign = 'right';
    ctx.fillStyle = `rgba(${ink}, 0.72)`;
    ctx.fillText(`R@550nm ${(R550 * 100).toFixed(0)}%`, w - 10, siY + 15);
  }

  function drawReflectanceSimulator() {
    if (!simCanvas) return;
    const ctx = simCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = simCanvas.clientWidth || 320;
    const h = simCanvas.clientHeight || 178;

    simCanvas.width = Math.max(1, Math.floor(w * dpr));
    simCanvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = docEl.getAttribute('data-theme') === 'dark';
    const ink = isDark ? '245, 245, 245' : '10, 10, 10';

    const pad = { top: 18, right: 14, bottom: 26, left: 36 };
    const plotW = Math.max(40, w - pad.left - pad.right);
    const plotH = Math.max(40, h - pad.top - pad.bottom);
    const lamMin = 340;
    const lamMax = 850;
    const rMax = 0.65;

    ctx.clearRect(0, 0, w, h);

    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textBaseline = 'middle';
    [0, 0.2, 0.4, 0.6].forEach((rVal) => {
      const y = pad.top + plotH * (1 - rVal / rMax);
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${ink}, ${rVal === 0 ? 0.22 : 0.1})`;
      ctx.lineWidth = 1;
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();

      ctx.fillStyle = `rgba(${ink}, 0.55)`;
      ctx.textAlign = 'right';
      ctx.fillText(`${Math.round(rVal * 100)}%`, pad.left - 6, y);
    });

    [340, 500, 680, 850].forEach((lam) => {
      const x = pad.left + ((lam - lamMin) / (lamMax - lamMin)) * plotW;
      ctx.fillStyle = `rgba(${ink}, 0.55)`;
      ctx.textAlign = lam === 340 ? 'left' : lam === 850 ? 'right' : 'center';
      ctx.fillText(`${lam}nm`, x, h - 10);
    });

    const steps = 120;
    let sumR = 0;
    let maxR = -1;
    let peakLam = lamMin;
    let sqErr = 0;
    const pts = [];

    // Draw dashed noisy "Measured C12880MA" target curve when Curve Fit mode is active
    if (simState.fitActive) {
      ctx.beginPath();
      ctx.setLineDash([4, 3]);
      for (let i = 0; i <= steps; i++) {
        const frac = i / steps;
        const lam = lamMin + frac * (lamMax - lamMin);
        const targetR = Math.min(rMax, Math.max(0, calcReflectanceAl2O3OnSi(lam, simState.fitTargetNm) + (simState.fitNoise[i] || 0)));
        const x = pad.left + frac * plotW;
        const y = pad.top + plotH * (1 - targetR / rMax);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${ink}, 0.45)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const lam = lamMin + frac * (lamMax - lamMin);
      const R = calcReflectanceAl2O3OnSi(lam, simState.thicknessNm);
      sumR += R;
      if (R > maxR) {
        maxR = R;
        peakLam = lam;
      }
      if (simState.fitActive) {
        const targetR = calcReflectanceAl2O3OnSi(lam, simState.fitTargetNm);
        const diff = R - targetR;
        sqErr += diff * diff;
      }
      const x = pad.left + frac * plotW;
      const y = pad.top + plotH * (1 - Math.min(rMax, R) / rMax);
      pts.push({ x, y, lam, R });
    }

    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
    grad.addColorStop(0, `rgba(${ink}, 0.16)`);
    grad.addColorStop(1, `rgba(${ink}, 0.01)`);

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.top + plotH);
    pts.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, pad.top + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    pts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = `rgba(${ink}, 0.92)`;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    if (simPeakLambda) simPeakLambda.textContent = `${Math.round(peakLam)} nm`;
    if (simMeanR) simMeanR.textContent = `${((sumR / (steps + 1)) * 100).toFixed(1)}%`;

    if (simState.fitActive) {
      const rmsPct = Math.sqrt(sqErr / (steps + 1)) * 100;
      if (simFitRms) simFitRms.textContent = `RMS: ${rmsPct.toFixed(2)}%`;
      if (rmsPct < 1.3 && !simState.fitSolved) {
        simState.fitSolved = true;
        simFitBanner?.classList.add('is-solved');
        if (simFitStatus) simFitStatus.textContent = `✓ Fit converged! Extracted d ≈ ${simState.fitTargetNm} nm`;
        haptic(18);
        showToast(`Curve fitted! Film thickness = ${simState.fitTargetNm} nm`);
      }
    }

    if (simState.hoverLambda !== null) {
      const lam = Math.min(lamMax, Math.max(lamMin, simState.hoverLambda));
      const R = calcReflectanceAl2O3OnSi(lam, simState.thicknessNm);
      const px = pad.left + ((lam - lamMin) / (lamMax - lamMin)) * plotW;
      const py = pad.top + plotH * (1 - Math.min(rMax, R) / rMax);

      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = `rgba(${ink}, 0.45)`;
      ctx.lineWidth = 1;
      ctx.moveTo(px, pad.top);
      ctx.lineTo(px, pad.top + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${ink})`;
      ctx.fill();

      if (simProbe) simProbe.textContent = `${Math.round(lam)}nm · ${(R * 100).toFixed(1)}%`;
    } else if (simProbe) {
      simProbe.textContent = 'Hover / drag curve';
    }
  }

  function syncThicknessUI() {
    const rounded = Math.round(simState.thicknessNm);
    if (thicknessSlider) thicknessSlider.value = String(rounded);
    if (thicknessReadout) thicknessReadout.textContent = `${rounded} nm`;
  }

  function selectThinFilmApp(appKey) {
    const app = THIN_FILM_APPS[appKey];
    if (!app) return;
    haptic(8);
    simState.activeApp = appKey;
    simState.sweeping = false;
    simSweepBtn?.classList.remove('is-active');
    simSweepBtn?.setAttribute('aria-pressed', 'false');
    if (simSweepBtn) simSweepBtn.textContent = '▶ Sweep d';

    simState.targetThicknessNm = app.thickness;
    if (prefersReducedMotion) {
      simState.thicknessNm = app.thickness;
      syncThicknessUI();
    }

    simAppBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-app') === appKey));
    if (simAppDesc) simAppDesc.innerHTML = app.desc;
  }

  if (simCanvas && thicknessSlider) {
    thicknessSlider.addEventListener('input', (e) => {
      simState.sweeping = false;
      simSweepBtn?.classList.remove('is-active');
      if (simSweepBtn) simSweepBtn.textContent = '▶ Sweep d';
      simState.thicknessNm = Number(e.target.value);
      simState.targetThicknessNm = simState.thicknessNm;
      syncThicknessUI();
      drawStackCrossSection();
      drawReflectanceSimulator();
    });

    simAppBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectThinFilmApp(btn.getAttribute('data-app'));
      });
    });

    simSweepBtn?.addEventListener('click', () => {
      haptic(8);
      simState.sweeping = !simState.sweeping;
      simSweepBtn.classList.toggle('is-active', simState.sweeping);
      simSweepBtn.setAttribute('aria-pressed', String(simState.sweeping));
      simSweepBtn.textContent = simState.sweeping ? '⏸ Pause d' : '▶ Sweep d';
    });

    simFitBtn?.addEventListener('click', () => {
      haptic(8);
      simState.fitActive = !simState.fitActive;
      simFitBtn.classList.toggle('is-active', simState.fitActive);
      simFitBtn.setAttribute('aria-pressed', String(simState.fitActive));
      if (simState.fitActive) {
        simState.sweeping = false;
        simSweepBtn?.classList.remove('is-active');
        if (simSweepBtn) simSweepBtn.textContent = '▶ Sweep d';
        generateFitChallenge();
      } else {
        simFitBanner?.classList.remove('is-visible', 'is-solved');
      }
      drawReflectanceSimulator();
    });

    const handleProbe = (clientX) => {
      const rect = simCanvas.getBoundingClientRect();
      const padLeft = 36;
      const padRight = 14;
      const rel = (clientX - rect.left - padLeft) / Math.max(1, rect.width - padLeft - padRight);
      simState.hoverLambda = 340 + Math.min(1, Math.max(0, rel)) * (850 - 340);
      drawReflectanceSimulator();
    };

    simCanvas.addEventListener('pointermove', (e) => handleProbe(e.clientX));
    simCanvas.addEventListener('pointerdown', (e) => handleProbe(e.clientX));
    simCanvas.addEventListener('pointerleave', () => {
      simState.hoverLambda = null;
      drawReflectanceSimulator();
    });

    // Animation loop for thin-film cross-section wave motion & smooth thickness transitions
    let simVisible = true;
    const thesisCard = document.getElementById('thesisCard');
    if ('IntersectionObserver' in window && thesisCard) {
      new IntersectionObserver((entries) => {
        simVisible = entries[0].isIntersecting;
      }).observe(thesisCard);
    }

    function tickThinFilm() {
      if (simVisible && !prefersReducedMotion) {
        simState.wavePhase += 0.14;
        if (simState.sweeping) {
          simState.thicknessNm += simState.sweepDir * 1.15;
          if (simState.thicknessNm >= 480) simState.sweepDir = -1;
          if (simState.thicknessNm <= 30) simState.sweepDir = 1;
          simState.targetThicknessNm = simState.thicknessNm;
          syncThicknessUI();
          drawReflectanceSimulator();
        } else if (Math.abs(simState.targetThicknessNm - simState.thicknessNm) > 0.35) {
          simState.thicknessNm += (simState.targetThicknessNm - simState.thicknessNm) * 0.14;
          syncThicknessUI();
          drawReflectanceSimulator();
        }
        drawStackCrossSection();
      }
      requestAnimationFrame(tickThinFilm);
    }

    drawStackCrossSection();
    drawReflectanceSimulator();
    if (!prefersReducedMotion) requestAnimationFrame(tickThinFilm);
  }

  /* ------------------------------------------------------------------------
     RESEARCH FRONTIER 01: OPTICAL INTERCONNECTS (Silicon Photonics Microring)
     ------------------------------------------------------------------------ */
  const interconnectCanvas = document.getElementById('interconnectCanvas');
  const detuningSlider = document.getElementById('detuningSlider');
  const detuningReadout = document.getElementById('detuningReadout');
  const wdmModeBtn = document.getElementById('wdmModeBtn');
  const interconnectPauseBtn = document.getElementById('interconnectPauseBtn');
  const dropPortStat = document.getElementById('dropPortStat');
  const throughPortStat = document.getElementById('throughPortStat');
  const channelStat = document.getElementById('channelStat');

  const photonState = {
    detuning: 0,
    wdm: true,
    paused: false,
    t: 0,
    visible: true,
  };

  function drawOpticalInterconnects() {
    if (!interconnectCanvas) return;
    const ctx = interconnectCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = interconnectCanvas.clientWidth || 320;
    const h = interconnectCanvas.clientHeight || 210;
    interconnectCanvas.width = Math.max(1, Math.floor(w * dpr));
    interconnectCanvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = docEl.getAttribute('data-theme') === 'dark';
    const ink = isDark ? '245, 245, 245' : '10, 10, 10';
    ctx.clearRect(0, 0, w, h);

    // Lorentzian microring coupling efficiency
    const dropEff = 0.92 / (1 + Math.pow(photonState.detuning / 0.38, 2));
    const throughEff = 1 - dropEff;

    const topY = h * 0.25;
    const botY = h * 0.77;
    const cx = w * 0.5;
    const cy = (topY + botY) * 0.5;
    const ringR = Math.max(24, (botY - topY) * 0.43);

    // Subtle chip substrate grid
    ctx.strokeStyle = `rgba(${ink}, 0.07)`;
    ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // Silicon Bus Waveguides (Input -> Through, and Drop Bus)
    ctx.lineWidth = 7;
    ctx.strokeStyle = `rgba(${ink}, 0.14)`;
    ctx.beginPath();
    ctx.moveTo(14, topY);
    ctx.lineTo(w - 14, topY);
    ctx.moveTo(14, botY);
    ctx.lineTo(w - 14, botY);
    ctx.stroke();

    ctx.lineWidth = 1.3;
    ctx.strokeStyle = `rgba(${ink}, 0.55)`;
    ctx.beginPath();
    ctx.moveTo(14, topY - 3.5);
    ctx.lineTo(w - 14, topY - 3.5);
    ctx.moveTo(14, topY + 3.5);
    ctx.lineTo(w - 14, topY + 3.5);
    ctx.moveTo(14, botY - 3.5);
    ctx.lineTo(w - 14, botY - 3.5);
    ctx.moveTo(14, botY + 3.5);
    ctx.lineTo(w - 14, botY + 3.5);
    ctx.stroke();

    // Microring Resonator
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${ink}, ${0.22 + dropEff * 0.65})`;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${ink}, 0.78)`;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Animated photonic wave-packets
    const channels = photonState.wdm ? [0, 0.33, 0.66] : [0];
    channels.forEach((offset, chIdx) => {
      const p = (photonState.t * 0.012 + offset) % 1;
      const inX = 18 + p * (cx - 18);
      const outX = cx + p * (w - 18 - cx);
      const dropX = cx - p * (cx - 18);
      const isPrimary = chIdx === 0;
      const chDrop = isPrimary ? dropEff : 0.08;
      const chThru = 1 - chDrop;

      // Incoming packet along input waveguide
      const drawPulse = (x, y, radius, alpha, hollow) => {
        if (alpha < 0.06) return;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        if (hollow) {
          ctx.strokeStyle = `rgba(${ink}, ${alpha})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${ink}, ${alpha})`;
          ctx.fill();
        }
        // Subtle monochrome halo
        ctx.beginPath();
        ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ink}, ${(alpha * 0.28).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      };

      drawPulse(inX, topY, isPrimary ? 4.2 : 3.1, isPrimary ? 0.95 : 0.55, !isPrimary);

      // Through-port packet
      drawPulse(outX, topY, isPrimary ? 4.0 : 3.1, Math.min(0.95, 0.18 + chThru * 0.8), !isPrimary);

      // Circulating resonant modes inside the microring
      if (isPrimary && dropEff > 0.12) {
        for (let k = 0; k < 4; k++) {
          const ang = photonState.t * 0.065 + (k * Math.PI) / 2;
          const rx = cx + Math.cos(ang) * ringR;
          const ry = cy + Math.sin(ang) * ringR;
          drawPulse(rx, ry, 3.2, dropEff * 0.9, false);
        }
      }

      // Drop-port routed packet (exiting lower waveguide to receiver node)
      if (isPrimary) {
        drawPulse(dropX, botY, 4.2, dropEff * 0.95, false);
      }
    });

    // Port Labels
    ctx.font = '9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = `rgba(${ink}, 0.72)`;
    ctx.textAlign = 'left';
    ctx.fillText('TX INPUT (WDM)', 14, topY - 13);
    ctx.fillText(`DROP PORT (${Math.round(dropEff * 100)}%)`, 14, botY + 18);
    ctx.textAlign = 'right';
    ctx.fillText(`THROUGH (${Math.round(throughEff * 100)}%)`, w - 14, topY - 13);
    ctx.fillText('ADD PORT', w - 14, botY + 18);
    ctx.textAlign = 'center';
    ctx.fillStyle = `rgba(${ink}, 0.65)`;
    ctx.fillText('Si RING', cx, cy + 3);

    // Update live readouts
    if (dropPortStat) dropPortStat.textContent = `${Math.round(dropEff * 100)}%`;
    if (throughPortStat) throughPortStat.textContent = `${Math.round(throughEff * 100)}%`;
    if (channelStat) channelStat.textContent = `${(1550 + photonState.detuning).toFixed(2)} nm`;
  }

  if (interconnectCanvas && detuningSlider) {
    detuningSlider.addEventListener('input', (e) => {
      photonState.detuning = Number(e.target.value);
      const label = Math.abs(photonState.detuning) < 0.12 ? ' (Resonant)' : ' (Off-Resonance)';
      if (detuningReadout) detuningReadout.textContent = `${photonState.detuning.toFixed(2)} nm${label}`;
      drawOpticalInterconnects();
    });

    wdmModeBtn?.addEventListener('click', () => {
      haptic(8);
      photonState.wdm = !photonState.wdm;
      wdmModeBtn.classList.toggle('is-active', photonState.wdm);
      wdmModeBtn.setAttribute('aria-pressed', String(photonState.wdm));
      wdmModeBtn.textContent = photonState.wdm ? '3-Ch WDM Active' : 'Single Channel λ₁';
      drawOpticalInterconnects();
    });

    interconnectPauseBtn?.addEventListener('click', () => {
      haptic(8);
      photonState.paused = !photonState.paused;
      interconnectPauseBtn.classList.toggle('is-active', photonState.paused);
      interconnectPauseBtn.setAttribute('aria-pressed', String(photonState.paused));
      interconnectPauseBtn.textContent = photonState.paused ? '▶ Resume Wave' : '⏸ Pause Wave';
    });

    const icCard = document.getElementById('interconnectCard');
    if ('IntersectionObserver' in window && icCard) {
      new IntersectionObserver((entries) => {
        photonState.visible = entries[0].isIntersecting;
      }).observe(icCard);
    }

    function tickInterconnect() {
      if (photonState.visible && !photonState.paused && !prefersReducedMotion) {
        photonState.t += 1;
        drawOpticalInterconnects();
      }
      requestAnimationFrame(tickInterconnect);
    }

    drawOpticalInterconnects();
    if (!prefersReducedMotion) requestAnimationFrame(tickInterconnect);
  }

  /* ------------------------------------------------------------------------
     RESEARCH FRONTIER 02: TEMPERATURE DEPENDENCE
     Dual Animation: Cryogenic R(T) + Lattice Phonons | Thermo-Optic Si dn/dT
     ------------------------------------------------------------------------ */
  const thermalCanvas = document.getElementById('thermalCanvas');
  const tempSlider = document.getElementById('tempSlider');
  const tempReadout = document.getElementById('tempReadout');
  const tempSweepBtn = document.getElementById('tempSweepBtn');
  const tempPresetBtns = Array.from(document.querySelectorAll('[data-temp]'));
  const tempRegimeStat = document.getElementById('tempRegimeStat');
  const tempResStat = document.getElementById('tempResStat');
  const tempShiftStat = document.getElementById('tempShiftStat');

  const thermalState = {
    tempK: 300,
    sweeping: false,
    sweepDir: -1,
    t: 0,
    visible: true,
  };

  function ybcoNormalizedR(T) {
    // Sharp superconducting transition around Tc = 90 K
    const tc = 90;
    const width = 4.2;
    const step = 1 / (1 + Math.exp(-(T - tc) / width));
    const linearMetal = 0.28 + 0.72 * (T / 300);
    return Math.max(0, step * linearMetal);
  }

  function drawTemperatureDependence() {
    if (!thermalCanvas) return;
    const ctx = thermalCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = thermalCanvas.clientWidth || 320;
    const h = thermalCanvas.clientHeight || 210;
    thermalCanvas.width = Math.max(1, Math.floor(w * dpr));
    thermalCanvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = docEl.getAttribute('data-theme') === 'dark';
    const ink = isDark ? '245, 245, 245' : '10, 10, 10';
    ctx.clearRect(0, 0, w, h);

    const T = thermalState.tempK;
    const Rnorm = ybcoNormalizedR(T);
    // Silicon photonic thermo-optic wavelength shift ~0.082 nm/K relative to 300 K
    const dLambdaNm = 0.082 * (T - 300);

    const midX = w * 0.52;
    ctx.strokeStyle = `rgba(${ink}, 0.16)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(midX, 10);
    ctx.lineTo(midX, h - 10);
    ctx.stroke();

    // --- LEFT PANEL: Cryogenic R(T) Curve + Animated Thermal Atomic Lattice ---
    const padL = 16;
    const plotW = midX - padL * 2;
    const plotTop = 88;
    const plotH = h - plotTop - 24;

    // Animated atomic lattice (top-left) showing thermal phonon amplitude ~ sqrt(T)
    const vibAmp = Math.sqrt(Math.max(4, T) / 450) * 4.5;
    const cols = 6;
    const rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = padL + 12 + (c / (cols - 1)) * (plotW - 24);
        const by = 32 + r * 24;
        const jx = Math.sin(thermalState.t * 0.24 + c * 1.9 + r * 3.1) * vibAmp;
        const jy = Math.cos(thermalState.t * 0.28 + c * 2.3 - r * 1.7) * vibAmp;

        ctx.beginPath();
        ctx.arc(bx + jx, by + jy, T < 90 ? 3.2 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ink}, ${T < 90 ? 0.92 : 0.65})`;
        ctx.fill();

        if (T < 90 && c < cols - 1) {
          // Subtle Cooper-pair phase coherence links below Tc
          const nx = padL + 12 + ((c + 1) / (cols - 1)) * (plotW - 24);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${ink}, 0.26)`;
          ctx.moveTo(bx + jx, by + jy);
          ctx.lineTo(nx, by);
          ctx.stroke();
        }
      }
    }

    // R(T) axes
    ctx.strokeStyle = `rgba(${ink}, 0.24)`;
    ctx.beginPath();
    ctx.moveTo(padL, plotTop);
    ctx.lineTo(padL, plotTop + plotH);
    ctx.lineTo(padL + plotW, plotTop + plotH);
    ctx.stroke();

    // R(T) curve from 4K to 450K
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const ti = 4 + (i / 80) * 446;
      const ri = ybcoNormalizedR(ti);
      const x = padL + ((ti - 4) / 446) * plotW;
      const y = plotTop + plotH * (1 - Math.min(1.4, ri) / 1.4);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${ink}, 0.85)`;
    ctx.lineWidth = 1.7;
    ctx.stroke();

    // Current T marker on R(T)
    const curX = padL + ((T - 4) / 446) * plotW;
    const curY = plotTop + plotH * (1 - Math.min(1.4, Rnorm) / 1.4);
    ctx.beginPath();
    ctx.arc(curX, curY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${ink})`;
    ctx.fill();

    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = `rgba(${ink}, 0.65)`;
    ctx.textAlign = 'left';
    ctx.fillText(T < 90 ? 'LATTICE: SUPERCONDUCTING' : 'LATTICE: THERMAL PHONONS', padL, 14);
    ctx.fillText('R(T) · Tc=90K', padL, h - 8);

    // --- RIGHT PANEL: Silicon Photonics Thermo-Optic Resonance Shift (dn/dT) ---
    const rLeft = midX + 14;
    const rW = w - rLeft - 14;
    const rTop = 44;
    const rH = h - rTop - 28;

    // Reference 300K resonance dip (dashed)
    const drawDip = (shiftNm, alpha, dashed) => {
      ctx.beginPath();
      if (dashed) ctx.setLineDash([3, 3]);
      else ctx.setLineDash([]);
      for (let i = 0; i <= 70; i++) {
        const frac = i / 70;
        const lamOffset = -30 + frac * 60; // -30 to +30 nm window
        const lor = 0.85 / (1 + Math.pow((lamOffset - shiftNm) / 3.4, 2));
        const trans = 1 - lor;
        const x = rLeft + frac * rW;
        const y = rTop + rH * (1 - trans);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${ink}, ${alpha})`;
      ctx.lineWidth = dashed ? 1.2 : 1.9;
      ctx.stroke();
      ctx.setLineDash([]);
    };

    ctx.strokeStyle = `rgba(${ink}, 0.2)`;
    ctx.beginPath();
    ctx.moveTo(rLeft, rTop + rH);
    ctx.lineTo(rLeft + rW, rTop + rH);
    ctx.stroke();

    drawDip(0, 0.35, true); // 300 K reference
    drawDip(dLambdaNm, 0.92, false); // Live shifted resonance

    ctx.fillStyle = `rgba(${ink}, 0.65)`;
    ctx.textAlign = 'left';
    ctx.fillText('Si PHOTONIC dn/dT DRIFT', rLeft, 14);
    ctx.fillStyle = `rgba(${ink}, 0.85)`;
    ctx.fillText(`Δλ = ${dLambdaNm >= 0 ? '+' : ''}${dLambdaNm.toFixed(2)} nm`, rLeft, 29);
    ctx.fillStyle = `rgba(${ink}, 0.55)`;
    ctx.fillText('DASHED: 300K REF', rLeft, h - 8);

    // Update live readouts
    let regime = 'Room / Normal';
    if (T < 86) regime = 'Superconducting';
    else if (T <= 96) regime = 'Tc Transition';
    else if (T > 350) regime = 'Thermal Drift';

    if (tempRegimeStat) tempRegimeStat.textContent = regime;
    if (tempResStat) tempResStat.textContent = Rnorm < 0.01 ? '0.00 Ω' : Rnorm.toFixed(2);
    if (tempShiftStat) tempShiftStat.textContent = `${dLambdaNm >= 0 ? '+' : ''}${dLambdaNm.toFixed(2)} nm`;
  }

  function setTempK(val) {
    thermalState.tempK = Math.min(450, Math.max(4, Number(val)));
    if (tempSlider) tempSlider.value = String(Math.round(thermalState.tempK));
    if (tempReadout) tempReadout.textContent = `${Math.round(thermalState.tempK)} K`;
    tempPresetBtns.forEach((b) => {
      b.classList.toggle('is-active', Math.abs(Number(b.getAttribute('data-temp')) - thermalState.tempK) < 3);
    });
    drawTemperatureDependence();
  }

  if (thermalCanvas && tempSlider) {
    tempSlider.addEventListener('input', (e) => {
      thermalState.sweeping = false;
      tempSweepBtn?.classList.remove('is-active');
      if (tempSweepBtn) tempSweepBtn.textContent = '▶ Sweep T';
      setTempK(e.target.value);
    });

    tempPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic(8);
        thermalState.sweeping = false;
        tempSweepBtn?.classList.remove('is-active');
        if (tempSweepBtn) tempSweepBtn.textContent = '▶ Sweep T';
        setTempK(btn.getAttribute('data-temp'));
      });
    });

    tempSweepBtn?.addEventListener('click', () => {
      haptic(8);
      thermalState.sweeping = !thermalState.sweeping;
      tempSweepBtn.classList.toggle('is-active', thermalState.sweeping);
      tempSweepBtn.setAttribute('aria-pressed', String(thermalState.sweeping));
      tempSweepBtn.textContent = thermalState.sweeping ? '⏸ Pause T' : '▶ Sweep T';
    });

    const thCard = document.getElementById('thermalCard');
    if ('IntersectionObserver' in window && thCard) {
      new IntersectionObserver((entries) => {
        thermalState.visible = entries[0].isIntersecting;
      }).observe(thCard);
    }

    function tickThermal() {
      if (thermalState.visible && !prefersReducedMotion) {
        thermalState.t += 1;
        if (thermalState.sweeping) {
          thermalState.tempK += thermalState.sweepDir * 1.4;
          if (thermalState.tempK <= 8) thermalState.sweepDir = 1;
          if (thermalState.tempK >= 445) thermalState.sweepDir = -1;
          setTempK(thermalState.tempK);
        } else {
          drawTemperatureDependence();
        }
      }
      requestAnimationFrame(tickThermal);
    }

    drawTemperatureDependence();
    if (!prefersReducedMotion) requestAnimationFrame(tickThermal);
  }

  /* ------------------------------------------------------------------------
     Interactive Modal Micro-Labs: HOPG STM Split-Curtain & ITO Tauc Explorer
     ------------------------------------------------------------------------ */
  function mountStmMicroLab(container) {
    container.innerHTML = `
      <div class="modal-micro-lab">
        <div class="sim-slider-head">
          <span>Interactive STM Scan · Forward vs. Retrace Split</span>
          <span class="sim-slider-val" id="stmSplitReadout">50%</span>
        </div>
        <canvas id="stmSplitCanvas" aria-label="Interactive HOPG STM forward and retrace atomic scan comparison"></canvas>
        <input class="sim-slider" id="stmSplitSlider" type="range" min="0" max="100" value="50" aria-label="Forward versus retrace split position" />
      </div>`;

    const c = document.getElementById('stmSplitCanvas');
    const s = document.getElementById('stmSplitSlider');
    const r = document.getElementById('stmSplitReadout');

    const drawStm = () => {
      if (!c) return;
      const ctx = c.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth || 360;
      const h = c.clientHeight || 155;
      c.width = Math.max(1, Math.floor(w * dpr));
      c.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isDark = docEl.getAttribute('data-theme') === 'dark';
      const ink = isDark ? '245, 245, 245' : '10, 10, 10';
      const splitX = (Number(s.value) / 100) * w;
      ctx.clearRect(0, 0, w, h);

      // Draw hexagonal HOPG atomic lattice (Forward on left, Retrace with slight realistic drift on right)
      const step = 18;
      for (let row = 0; row * (step * 0.86) < h + step; row++) {
        for (let col = 0; col * step < w + step; col++) {
          const xBase = col * step + (row % 2 === 1 ? step * 0.5 : 0);
          const yBase = row * step * 0.86;
          const isRetrace = xBase > splitX;
          const x = isRetrace ? xBase + 1.5 : xBase;
          const y = isRetrace ? yBase + 0.8 : yBase;

          const grad = ctx.createRadialGradient(x, y, 0.5, x, y, 8.5);
          grad.addColorStop(0, `rgba(${ink}, ${isRetrace ? 0.72 : 0.92})`);
          grad.addColorStop(1, `rgba(${ink}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, 8.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Vertical split curtain
      ctx.strokeStyle = `rgb(${ink})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(splitX, 0);
      ctx.lineTo(splitX, h);
      ctx.stroke();

      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgb(${ink})`;
      ctx.textAlign = 'left';
      ctx.fillText('FORWARD SCAN →', 8, 15);
      ctx.textAlign = 'right';
      ctx.fillText('← RETRACE SCAN', w - 8, 15);
    };

    s?.addEventListener('input', () => {
      if (r) r.textContent = `${s.value}%`;
      drawStm();
    });
    setTimeout(drawStm, 30);
  }

  function mountTaucMicroLab(container) {
    container.innerHTML = `
      <div class="modal-micro-lab">
        <div class="sim-slider-head">
          <span>Interactive ITO Tauc Plot · Drag Tangent</span>
          <span class="sim-slider-val" id="taucEgReadout">Eg ≈ 3.65 eV</span>
        </div>
        <canvas id="taucLabCanvas" aria-label="Interactive Tauc plot bandgap extraction for ITO thin film"></canvas>
        <input class="sim-slider" id="taucSlider" type="range" min="3.45" max="3.85" step="0.01" value="3.65" aria-label="Tauc extrapolation intercept energy in electron volts" />
      </div>`;

    const c = document.getElementById('taucLabCanvas');
    const s = document.getElementById('taucSlider');
    const r = document.getElementById('taucEgReadout');

    const drawTauc = () => {
      if (!c) return;
      const ctx = c.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth || 360;
      const h = c.clientHeight || 155;
      c.width = Math.max(1, Math.floor(w * dpr));
      c.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isDark = docEl.getAttribute('data-theme') === 'dark';
      const ink = isDark ? '245, 245, 245' : '10, 10, 10';
      ctx.clearRect(0, 0, w, h);

      const pad = { top: 18, right: 16, bottom: 26, left: 36 };
      const pw = w - pad.left - pad.right;
      const ph = h - pad.top - pad.bottom;
      const eMin = 3.0;
      const eMax = 4.3;
      const eg = Number(s.value);

      // Axes
      ctx.strokeStyle = `rgba(${ink}, 0.25)`;
      ctx.beginPath();
      ctx.moveTo(pad.left, pad.top);
      ctx.lineTo(pad.left, pad.top + ph);
      ctx.lineTo(pad.left + pw, pad.top + ph);
      ctx.stroke();

      // Synthetic ITO (αhν)² curve with Urbach tail + linear edge near 3.65 eV
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const hv = eMin + (i / 90) * (eMax - eMin);
        const val = hv < 3.62 ? 0.08 * Math.exp((hv - 3.62) * 5.2) : 0.08 + (hv - 3.62) * 1.38;
        const x = pad.left + ((hv - eMin) / (eMax - eMin)) * pw;
        const y = pad.top + ph * (1 - Math.min(1, val));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${ink}, 0.9)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // User draggable linear tangent line intersecting x-axis at eg
      const xInt = pad.left + ((eg - eMin) / (eMax - eMin)) * pw;
      const xTop = pad.left + ((Math.min(eMax, eg + 0.62) - eMin) / (eMax - eMin)) * pw;
      ctx.beginPath();
      ctx.setLineDash([4, 3]);
      ctx.moveTo(xInt, pad.top + ph);
      ctx.lineTo(xTop, pad.top + ph * 0.14);
      ctx.strokeStyle = `rgba(${ink}, 0.75)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(xInt, pad.top + ph, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${ink})`;
      ctx.fill();

      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(${ink}, 0.65)`;
      ctx.textAlign = 'left';
      ctx.fillText('(αhν)²', 6, pad.top + 8);
      ctx.textAlign = 'right';
      ctx.fillText('hν (eV) →', w - 12, h - 8);
    };

    s?.addEventListener('input', () => {
      if (r) r.textContent = `Eg ≈ ${Number(s.value).toFixed(2)} eV`;
      drawTauc();
    });
    setTimeout(drawTauc, 30);
  }

  /* ------------------------------------------------------------------------
     Monochrome Theme Toggle
     ------------------------------------------------------------------------ */
  function toggleTheme() {
    haptic(8);
    const isDark = docEl.getAttribute('data-theme') === 'dark';
    if (isDark) {
      docEl.removeAttribute('data-theme');
      try { localStorage.setItem('sabin-theme', 'light'); } catch {}
      showToast('Light Monochrome Mode');
    } else {
      docEl.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('sabin-theme', 'dark'); } catch {}
      showToast('Dark Monochrome Mode');
    }
    drawStackCrossSection();
    drawReflectanceSimulator();
    drawOpticalInterconnects();
    drawTemperatureDependence();
  }

  themeToggleBtn?.addEventListener('click', toggleTheme);

  /* ------------------------------------------------------------------------
     Cursor-Aware Monochrome Spotlight Sheen & Context Cursor Pill (Desktop)
     ------------------------------------------------------------------------ */
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    if (cursorPill) {
      document.addEventListener(
        'pointermove',
        (e) => {
          const target = e.target.closest?.('[data-cursor]');
          if (target) {
            cursorPill.textContent = target.getAttribute('data-cursor');
            cursorPill.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0) scale(1)`;
            cursorPill.classList.add('is-visible');
          } else {
            cursorPill.classList.remove('is-visible');
          }
        },
        { passive: true }
      );
      document.addEventListener('pointerleave', () => cursorPill.classList.remove('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Animated Metric Counters on Scroll
     ------------------------------------------------------------------------ */
  const counterEls = document.querySelectorAll('[data-count-to]');
  if (counterEls.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute('data-count-to'));
          if (Number.isNaN(target)) return;
          const duration = target > 50 ? 900 : 520;
          const start = performance.now();
          function step(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(step);
            else el.textContent = String(target);
          }
          requestAnimationFrame(step);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline, Nav Scroll-Spy & Chapter Rail Sync
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-drawer__link'));
  const railLinks = Array.from(document.querySelectorAll('.chapter-rail__item'));
  const dockLinks = Array.from(document.querySelectorAll('.mobile-dock__item'));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;

      let currentId = 'top';
      const offset = 155;
      for (const sec of sections) {
        if (scrollTop >= sec.offsetTop - offset) currentId = sec.id;
      }

      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`));
      railLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('data-rail') === currentId));

      const dockMap = {
        top: 'top',
        projects: 'projects',
        frontiers: 'projects',
        labs: 'projects',
        skills: 'skills',
        background: 'skills',
        training: 'skills',
        contact: 'contact',
      };
      const dockTarget = dockMap[currentId] || 'top';
      dockLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('data-dock') === dockTarget));
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      drawStackCrossSection();
      drawReflectanceSimulator();
      drawOpticalInterconnects();
      drawTemperatureDependence();
    },
    { passive: true }
  );
  onScroll();

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer with Swipe-Right-to-Close
     ------------------------------------------------------------------------ */
  function openDrawer() {
    mobileDrawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    drawerOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.style.transform = '';
    mobileDrawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    drawerOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  drawerOpenBtn?.addEventListener('click', openDrawer);
  drawerCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  mobileDrawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));

  if (mobileDrawer) {
    let startX = 0;
    let deltaX = 0;
    let dragging = false;
    mobileDrawer.addEventListener('touchstart', (e) => {
      if (!mobileDrawer.classList.contains('is-open')) return;
      startX = e.touches[0].clientX;
      deltaX = 0;
      dragging = true;
      mobileDrawer.style.transition = 'none';
    }, { passive: true });
    mobileDrawer.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      deltaX = Math.max(0, e.touches[0].clientX - startX);
      if (deltaX > 0) mobileDrawer.style.transform = `translateX(${deltaX}px)`;
    }, { passive: true });
    mobileDrawer.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      mobileDrawer.style.transition = '';
      if (deltaX > 75) closeDrawer();
      else mobileDrawer.style.transform = '';
    });
  }

  /* ------------------------------------------------------------------------
     Detail Bottom-Sheet Modal with Interactive Micro-Labs & Drag-to-Dismiss
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function openDetailModal(key) {
    const item = DOSSIER_ITEMS[key];
    if (!item || !detailBackdrop) return;

    haptic(8);
    lastFocusedEl = document.activeElement;
    sheetKicker.textContent = item.kicker;
    sheetTitle.textContent = item.title;

    const figureSvg = FIGURE_SVGS[key] || '';
    const listHtml = item.highlights.map((h) => `<li>${h}</li>`).join('');
    const chipsHtml = item.tags.map((t) => `<span class="chip">${t}</span>`).join('');
    const reportUrl = PROFILE_LINKS.labReports?.[key];

    const actionButtons = [];
    if (item.link) {
      actionButtons.push(`
        <a class="btn btn--primary btn--sm" href="${item.link.href}" target="_blank" rel="noopener noreferrer">
          <span>${item.link.label}</span>
          <svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>`);
    }
    if (reportUrl) {
      actionButtons.push(`
        <a class="btn btn--outline btn--sm" href="${reportUrl}" target="_blank" rel="noopener noreferrer">
          <span>Open Full Report PDF</span>
          <svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>`);
    }

    const mediaBlock = item.microLab
      ? `<div id="modalMicroLabSlot"></div>`
      : `<figure class="modal-figure">
           <div class="modal-figure__media" id="modalFigureMedia">
             <img class="modal-figure__img" id="modalFigureImg" src="${item.asset || ''}" alt="${item.title}" />
             ${figureSvg}
           </div>
           <figcaption class="modal-figure__caption">
             <span>${item.captionLeft || 'Technical Figure'}</span>
             <span>${item.captionRight || ''}</span>
           </figcaption>
         </figure>`;

    sheetBody.innerHTML = `
      ${mediaBlock}
      <p class="section-lead">${item.summary}</p>
      <ul class="bullet-list">${listHtml}</ul>
      <div class="chip-row">${chipsHtml}</div>
      ${actionButtons.length ? `<div style="display:flex; flex-wrap:wrap; gap:0.6rem; padding-top:0.4rem;">${actionButtons.join('')}</div>` : ''}
    `;

    if (item.microLab === 'stm') {
      mountStmMicroLab(document.getElementById('modalMicroLabSlot'));
    } else if (item.microLab === 'tauc') {
      mountTaucMicroLab(document.getElementById('modalMicroLabSlot'));
    } else {
      const figImg = document.getElementById('modalFigureImg');
      const figMedia = document.getElementById('modalFigureMedia');
      if (figImg && figMedia && item.asset) {
        figImg.addEventListener('load', () => {
          if (figImg.naturalWidth > 0) figMedia.classList.add('has-asset');
        });
        figImg.addEventListener('error', () => figMedia.classList.remove('has-asset'));
      }
    }

    detailSheet.style.transform = '';
    detailBackdrop.classList.add('is-open');
    detailBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    detailCloseBtn?.focus();
  }

  function closeDetailModal() {
    if (!detailBackdrop?.classList.contains('is-open')) return;
    detailSheet.style.transform = '';
    detailBackdrop.classList.remove('is-open');
    detailBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openDetailModal(trigger.getAttribute('data-modal')));
  });

  detailCloseBtn?.addEventListener('click', closeDetailModal);
  detailBackdrop?.addEventListener('click', (e) => {
    if (e.target === detailBackdrop) closeDetailModal();
  });

  if (detailSheet) {
    let startY = 0;
    let deltaY = 0;
    let pulling = false;
    detailSheet.addEventListener('touchstart', (e) => {
      if (detailSheet.scrollTop > 0 || e.target.tagName === 'INPUT') return;
      startY = e.touches[0].clientY;
      deltaY = 0;
      pulling = true;
      detailSheet.style.transition = 'none';
    }, { passive: true });
    detailSheet.addEventListener('touchmove', (e) => {
      if (!pulling) return;
      deltaY = Math.max(0, e.touches[0].clientY - startY);
      if (deltaY > 0) detailSheet.style.transform = `translateY(${deltaY}px)`;
    }, { passive: true });
    detailSheet.addEventListener('touchend', () => {
      if (!pulling) return;
      pulling = false;
      detailSheet.style.transition = '';
      if (deltaY > 90) closeDetailModal();
      else detailSheet.style.transform = '';
    });
  }

  /* ------------------------------------------------------------------------
     Skills Category Filter & Swipeable Labs Deck
     ------------------------------------------------------------------------ */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      haptic(6);
      const filter = pill.getAttribute('data-filter');
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      skillCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  if (labsTrack) {
    const scrollByCard = (dir) => {
      haptic(6);
      const card = labsTrack.querySelector('.lab-card');
      const step = card ? card.getBoundingClientRect().width + 18 : 340;
      labsTrack.scrollBy({ left: dir * step, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };
    deckPrevBtn?.addEventListener('click', () => scrollByCard(-1));
    deckNextBtn?.addEventListener('click', () => scrollByCard(1));
    labsTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') scrollByCard(1);
      if (e.key === 'ArrowLeft') scrollByCard(-1);
    });

    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    labsTrack.addEventListener('mousedown', (e) => {
      if (window.innerWidth >= 1080) return;
      isDown = true;
      startX = e.pageX - labsTrack.offsetLeft;
      scrollStart = labsTrack.scrollLeft;
    });
    window.addEventListener('mouseup', () => { isDown = false; });
    labsTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      labsTrack.scrollLeft = scrollStart - (e.pageX - labsTrack.offsetLeft - startX) * 1.2;
    });
  }

  /* ------------------------------------------------------------------------
     Embedded Quick Direct Contact Form
     ------------------------------------------------------------------------ */
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      if (String(fd.get('_gotcha') || '').trim() !== '') return;

      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const message = String(fd.get('message') || '').trim();
      if (!name || !email || !message) {
        showToast('Please fill in name, email, and message');
        return;
      }

      haptic(10);
      if (PROFILE_LINKS.formEndpoint) {
        contactSubmitBtn.disabled = true;
        if (formStatus) formStatus.textContent = 'Sending message...';
        try {
          const res = await fetch(PROFILE_LINKS.formEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message }),
          });
          if (res.ok) {
            contactForm.reset();
            if (formStatus) formStatus.textContent = 'Message delivered — thank you.';
            showToast('Message sent successfully');
          } else {
            throw new Error('Rejected');
          }
        } catch {
          if (formStatus) formStatus.textContent = 'Endpoint unavailable — opening email draft.';
          openMailtoDraft(name, email, message);
        } finally {
          contactSubmitBtn.disabled = false;
        }
      } else {
        openMailtoDraft(name, email, message);
      }
    });
  }

  function openMailtoDraft(name, email, message) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:sabintmarch@gmail.com?subject=${subject}&body=${body}`;
    if (formStatus) formStatus.textContent = 'Email draft opened for sabintmarch@gmail.com';
    showToast('Opening email draft to Sabin T');
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl/Cmd + K)
     ------------------------------------------------------------------------ */
  const COMMANDS = [
    { label: 'Jump to Overview', tag: 'Section', run: () => jumpTo('#top') },
    { label: 'Jump to Al₂O₃ Reflectance & Application Simulator', tag: 'Live Sim', run: () => jumpTo('#thesisCard') },
    { label: 'Jump to Optical Interconnects Animation', tag: 'Interest', run: () => jumpTo('#interconnectCard') },
    { label: 'Jump to Temperature Dependence (R-T & dn/dT)', tag: 'Interest', run: () => jumpTo('#thermalCard') },
    { label: 'Jump to Advanced Laboratory Experiments', tag: 'Section', run: () => jumpTo('#labs') },
    { label: 'Jump to Technical Skills Matrix', tag: 'Section', run: () => jumpTo('#skills') },
    { label: 'Jump to Education & Experience', tag: 'Section', run: () => jumpTo('#background') },
    { label: 'Jump to Contact Form & Reference', tag: 'Section', run: () => jumpTo('#contact') },
    { label: 'Try HOPG STM Forward/Retrace Split Lab', tag: 'Micro-Lab', run: () => openDetailModal('lab-stm') },
    { label: 'Try ITO Tauc-Plot Bandgap Explorer', tag: 'Micro-Lab', run: () => openDetailModal('lab-ito') },
    { label: 'Open QR Business Card & Download .vcf', tag: 'vCard', run: () => openQrModal() },
    { label: 'Download / Print PDF CV', tag: 'CV', run: () => triggerCvDownload() },
    { label: 'Open GitHub Profile (github.com/SABIN-T)', tag: 'Link', run: () => window.open('https://github.com/SABIN-T', '_blank', 'noopener,noreferrer') },
    { label: 'Copy Email (sabintmarch@gmail.com)', tag: 'Action', run: () => copyText('sabintmarch@gmail.com') },
    { label: 'Toggle Light / Dark Monochrome Mode', tag: 'Theme', run: () => toggleTheme() },
  ];

  let filteredCmds = [...COMMANDS];
  let selectedIdx = 0;

  function jumpTo(hash) {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  function renderCmdList() {
    if (!cmdList) return;
    if (filteredCmds.length === 0) {
      cmdList.innerHTML = `<div style="padding:1rem; text-align:center; font-size:0.85rem; color:var(--ink-muted);">No matching items found.</div>`;
      return;
    }
    cmdList.innerHTML = filteredCmds
      .map(
        (item, idx) => `
          <button type="button" class="cmd-item ${idx === selectedIdx ? 'is-selected' : ''}" role="option" aria-selected="${idx === selectedIdx}" data-cmd-index="${idx}">
            <span class="cmd-item__left">${item.label}</span>
            <span class="cmd-item__tag">${item.tag}</span>
          </button>`
      )
      .join('');
    cmdList.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('click', () => executeCmd(Number(btn.getAttribute('data-cmd-index'))));
    });
  }

  function executeCmd(idx) {
    const item = filteredCmds[idx];
    if (!item) return;
    closeCmd();
    item.run();
  }

  function openCmd() {
    if (!cmdBackdrop) return;
    lastFocusedEl = document.activeElement;
    filteredCmds = [...COMMANDS];
    selectedIdx = 0;
    cmdInput.value = '';
    renderCmdList();
    cmdBackdrop.classList.add('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => cmdInput.focus(), 40);
  }

  function closeCmd() {
    if (!cmdBackdrop?.classList.contains('is-open')) return;
    cmdBackdrop.classList.remove('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  cmdOpenBtn?.addEventListener('click', openCmd);
  cmdCloseBtn?.addEventListener('click', closeCmd);
  cmdBackdrop?.addEventListener('click', (e) => { if (e.target === cmdBackdrop) closeCmd(); });
  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
    selectedIdx = 0;
    renderCmdList();
  });
  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); selectedIdx = (selectedIdx + 1) % Math.max(1, filteredCmds.length); renderCmdList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selectedIdx = (selectedIdx - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length); renderCmdList(); }
    else if (e.key === 'Enter') { e.preventDefault(); executeCmd(selectedIdx); }
  });

  document.addEventListener('keydown', (e) => {
    const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop.classList.contains('is-open')) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === 'Escape') {
      closeCmd();
      closeDetailModal();
      closeDrawer();
      closeQrModal();
      return;
    }
    if (!isInput && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 't') {
      toggleTheme();
    }
  });

  /* ------------------------------------------------------------------------
     Magnetic Buttons, Editorial Reveals & Hero Thin-Film Interference Canvas
     ------------------------------------------------------------------------ */
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * 0.14}px, ${(e.clientY - rect.top - rect.height / 2) * 0.14}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const canvas = document.getElementById('opticalCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let phase = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX / Math.max(1, window.innerWidth);
      pointerY = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isDark = docEl.getAttribute('data-theme') === 'dark';
      const strokeRgb = isDark ? '255, 255, 255' : '10, 10, 10';
      const waveCount = width < 640 ? 5 : 9;
      for (let i = 0; i < waveCount; i++) {
        const norm = i / Math.max(1, waveCount - 1);
        const yBase = height * (0.14 + norm * 0.72);
        const amp = (10 + i * 3.2) * (0.75 + pointerY * 0.45);
        const freq = 0.0045 + i * 0.00055;
        const alpha = 0.045 + (1 - Math.abs(norm - 0.5) * 1.4) * 0.055;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        for (let x = 0; x <= width; x += 14) {
          const y = yBase + Math.sin(x * freq + phase + i * 0.65 + pointerX * 2.2) * amp + Math.cos(x * freq * 0.5 - phase * 0.7) * (amp * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      phase += 0.0075;
      rafId = requestAnimationFrame(draw);
    }

    const heroSection = document.getElementById('top');
    if ('IntersectionObserver' in window && heroSection) {
      new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { if (!rafId) draw(); }
        else if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      }).observe(heroSection);
    } else {
      draw();
    }
  }
})();
