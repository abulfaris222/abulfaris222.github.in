/* ==========================================================================
   ABUL FARIS - PORTFOLIO INTERACTIVE & ANIMATIONS ENGINE
   Features: 3D Gear Renderer, Particle Background, CAD Physics Sandbox,
   Magnetic Cursor, Dynamic Typing, Audio FX Synthesizer, Scroll Observers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Sound FX option disabled
  function playSynthBeep() {}

  // Theme High-Contrast Toggle
  const themeBtn = document.getElementById('theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('glow-mode-active');
      playSynthBeep(440, 'triangle', 0.1);
    });
  }


  /* ------------------------------------------------------------------------
   * 2. MAGNETIC CROSSHAIR CURSOR WITH LERP PHYSICS
   * ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;
  let dotX = mouseX, dotY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    // Lerp follow
    dotX += (mouseX - dotX) * 0.4;
    dotY += (mouseY - dotY) * 0.4;
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;

    if (cursorDot) cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
    if (cursorRing) cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover detection for interactive items
  const hoverables = document.querySelectorAll('a, button, input, select, .project-card, .skill-card, .wb-tab');
  hoverables.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
      playSynthBeep(900, 'sine', 0.04);
    });
    elem.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });


  /* ------------------------------------------------------------------------
   * 3. BACKGROUND CANVAS PARTICLE & BLUEPRINT GRID ENGINE
   * ------------------------------------------------------------------------ */
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');

  function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeBgCanvas);
  resizeBgCanvas();

  const particles = [];
  const particleCount = 60;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? '#00f0ff' : '#00ffaa'
    });
  }

  function drawBgCanvas() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

    // Draw Subtle Blueprint Grid Lines
    bgCtx.strokeStyle = 'rgba(0, 240, 255, 0.03)';
    bgCtx.lineWidth = 1;
    const gridSize = 60;
    for (let x = 0; x < bgCanvas.width; x += gridSize) {
      bgCtx.beginPath();
      bgCtx.moveTo(x, 0);
      bgCtx.lineTo(x, bgCanvas.height);
      bgCtx.stroke();
    }
    for (let y = 0; y < bgCanvas.height; y += gridSize) {
      bgCtx.beginPath();
      bgCtx.moveTo(0, y);
      bgCtx.lineTo(bgCanvas.width, y);
      bgCtx.stroke();
    }

    // Update and Draw Particles
    particles.forEach((p, idx) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > bgCanvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > bgCanvas.height) p.vy *= -1;

      // Mouse Attraction Force
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.x += dx * 0.01;
        p.y += dy * 0.01;
      }

      bgCtx.fillStyle = p.color;
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      bgCtx.fill();

      // Connect near particles
      for (let j = idx + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const distance = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (distance < 130) {
          bgCtx.strokeStyle = `rgba(0, 240, 255, ${0.15 * (1 - distance / 130)})`;
          bgCtx.lineWidth = 0.8;
          bgCtx.beginPath();
          bgCtx.moveTo(p.x, p.y);
          bgCtx.lineTo(p2.x, p2.y);
          bgCtx.stroke();
        }
      }
    });

    requestAnimationFrame(drawBgCanvas);
  }
  drawBgCanvas();


  /* ------------------------------------------------------------------------
   * 4. DYNAMIC TYPING EFFECT FOR HERO SUBTITLE
   * ------------------------------------------------------------------------ */
  const typedElem = document.getElementById('typed-text');
  const phrases = [
    "2nd Year Mechanical Student @ RIT",
    "SolidWorks 3D CAD & Assemblies",
    "Kinematics & Linkage Mechanics",
    "ANSYS FEA Stress Analysis",
    "Thermal CFD & Heat Flow",
    "Mechatronics & Robotics Innovator"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeText() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      typedElem.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typedElem.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentPhrase.length) {
      typeSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeText, typeSpeed);
  }
  if (typedElem) typeText();


  /* ------------------------------------------------------------------------
   * 5. HERO INTERACTIVE 3D WIREFRAME GEAR CANVAS ENGINE
   * ------------------------------------------------------------------------ */
  const gearCanvas = document.getElementById('gear-3d-canvas');
  const gearCtx = gearCanvas.getContext('2d');
  const fpsCounter = document.getElementById('fps-counter');

  function resizeGearCanvas() {
    if (!gearCanvas) return;
    const parent = gearCanvas.parentElement;
    gearCanvas.width = parent.clientWidth;
    gearCanvas.height = parent.clientHeight;
  }
  window.addEventListener('resize', resizeGearCanvas);
  resizeGearCanvas();

  let rotX = 0.4;
  let rotY = 0.6;
  let isExploded = false;
  let isWireframe = true;
  let currentRpm = 1200;
  let gearAngle = 0;

  // Orbit drag interaction (Mouse & Touch for Mobile Phones)
  let isDragging = false;
  let lastMouseX = 0, lastMouseY = 0;

  if (gearCanvas) {
    gearCanvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      rotY += dx * 0.01;
      rotX += dy * 0.01;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => { isDragging = false; });

    // Mobile Touch Drag Listeners
    gearCanvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        isDragging = true;
        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length === 0) return;
      const dx = e.touches[0].clientX - lastMouseX;
      const dy = e.touches[0].clientY - lastMouseY;
      rotY += dx * 0.01;
      rotX += dy * 0.01;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', () => { isDragging = false; });
  }

  // Mobile Navigation Drawer Handler
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('mobile-active'));
    });
  }

  // HUD Control Listeners
  const btnExplode = document.getElementById('btn-explode');
  const btnWireframe = document.getElementById('btn-wireframe');
  const rpmSlider = document.getElementById('hero-rpm-slider');
  const hudRpm = document.getElementById('hud-rpm');

  if (btnExplode) {
    btnExplode.addEventListener('click', () => {
      isExploded = !isExploded;
      btnExplode.classList.toggle('active', isExploded);
      playSynthBeep(700, 'square', 0.1);
    });
  }

  if (btnWireframe) {
    btnWireframe.addEventListener('click', () => {
      isWireframe = !isWireframe;
      btnWireframe.classList.toggle('active', isWireframe);
      playSynthBeep(500, 'sine', 0.1);
    });
  }

  if (rpmSlider) {
    rpmSlider.addEventListener('input', (e) => {
      currentRpm = parseFloat(e.target.value);
      if (hudRpm) hudRpm.textContent = currentRpm;
    });
  }

  // 3D Point Projection Helper
  function project3D(x, y, z, cx, cy) {
    // Rotate Y
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    let x1 = x * cosY + z * sinY;
    let z1 = -x * sinY + z * cosY;

    // Rotate X
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    let y2 = y * cosX - z1 * sinX;
    let z2 = y * sinX + z1 * cosX;

    const fov = 380;
    const distance = 400;
    const scale = fov / (distance + z2);
    return {
      px: cx + x1 * scale,
      py: cy + y2 * scale,
      scale: scale,
      z: z2
    };
  }

  // Render Gear Assembly (Sun gear, 3 Planets, Ring gear)
  function render3DGearAssembly() {
    if (!gearCanvas) return;
    const w = gearCanvas.width;
    const h = gearCanvas.height;
    const cx = w / 2;
    const cy = h / 2;

    gearCtx.clearRect(0, 0, w, h);

    // Auto rotate slightly if not dragging
    if (!isDragging) {
      rotY += 0.003;
    }

    gearAngle += (currentRpm / 60) * 0.05;

    const explodeOffset = isExploded ? 65 : 0;

    // 1. Central Sun Gear
    drawSingle3DGear(gearCtx, cx, cy, 0, 0, -explodeOffset, 45, 12, gearAngle, '#00f0ff', isWireframe);

    // 2. Planet Gears (3 Planets around Sun)
    const planetCount = 3;
    const orbitRadius = 90 + explodeOffset * 0.5;
    for (let i = 0; i < planetCount; i++) {
      const angle = (i * Math.PI * 2) / planetCount + gearAngle * 0.3;
      const px = Math.cos(angle) * orbitRadius;
      const py = Math.sin(angle) * orbitRadius;
      drawSingle3DGear(gearCtx, cx, cy, px, py, 0, 30, 8, -gearAngle * 2.5, '#00ffaa', isWireframe);
    }

    // 3. Outer Ring Gear Frame
    drawSingle3DGear(gearCtx, cx, cy, 0, 0, explodeOffset, 135, 24, -gearAngle * 0.25, '#9d00ff', isWireframe);

    requestAnimationFrame(render3DGearAssembly);
  }

  function drawSingle3DGear(ctx, cx, cy, gx, gy, gz, radius, teeth, angleOffset, color, wireframe) {
    const numPoints = teeth * 2;
    const thickness = 22;

    const pointsTop = [];
    const pointsBot = [];

    for (let i = 0; i < numPoints; i++) {
      const a = (i * Math.PI * 2) / numPoints + angleOffset;
      const r = (i % 2 === 0) ? radius : radius - 10;
      const lx = gx + Math.cos(a) * r;
      const ly = gy + Math.sin(a) * r;

      pointsTop.push(project3D(lx, ly, gz + thickness / 2, cx, cy));
      pointsBot.push(project3D(lx, ly, gz - thickness / 2, cx, cy));
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = wireframe ? 1.2 : 2.5;

    // Top Face Rim
    ctx.beginPath();
    pointsTop.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    });
    ctx.closePath();
    ctx.stroke();
    if (!wireframe) {
      ctx.fillStyle = color + '15';
      ctx.fill();
    }

    // Bottom Face Rim
    ctx.beginPath();
    pointsBot.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    });
    ctx.closePath();
    ctx.stroke();

    // Vertical Tooth Edges
    for (let i = 0; i < numPoints; i += (wireframe ? 1 : 2)) {
      ctx.beginPath();
      ctx.moveTo(pointsTop[i].px, pointsTop[i].py);
      ctx.lineTo(pointsBot[i].px, pointsBot[i].py);
      ctx.stroke();
    }

    // Center Shaft Hole Wire
    const centerProj = project3D(gx, gy, gz, cx, cy);
    ctx.beginPath();
    ctx.arc(centerProj.px, centerProj.py, 6 * centerProj.scale, 0, Math.PI * 2);
    ctx.stroke();
  }

  render3DGearAssembly();


  /* ------------------------------------------------------------------------
   * 6. SCROLL REVEAL OBSERVER & METRIC COUNTERS
   * ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');

        // Animate metric numbers inside revealed element
        const metricValues = entry.target.querySelectorAll('.metric-value');
        metricValues.forEach(m => animateCounter(m));

        // Animate SVG Gauges
        const skillCards = entry.target.querySelectorAll('.skill-card');
        skillCards.forEach(s => s.classList.add('animated'));
        initGaugeCircles();
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  function initGaugeCircles() {
    const gaugeFills = document.querySelectorAll('.gauge-fill');
    gaugeFills.forEach(circle => {
      const pct = parseFloat(circle.getAttribute('data-percent') || circle.style.getPropertyValue('--percent') || 90);
      const offset = 314 - (314 * pct) / 100;
      circle.style.strokeDashoffset = offset;
    });
  }
  initGaugeCircles();

  function animateCounter(elem) {
    if (elem.classList.contains('counted')) return;
    elem.classList.add('counted');

    const target = parseInt(elem.getAttribute('data-count'), 10);
    let current = 0;
    const step = Math.ceil(target / 40);

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        elem.textContent = target;
        clearInterval(timer);
      } else {
        elem.textContent = current;
      }
    }, 30);
  }

  // Navbar Sticky Shadow
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });


  /* ------------------------------------------------------------------------
   * 7. INTERACTIVE CAD WORKBENCH / PHYSICS SIMULATOR
   * ------------------------------------------------------------------------ */
  const inputRatio = document.getElementById('input-ratio');
  const inputRpm = document.getElementById('input-rpm');
  const inputTorque = document.getElementById('input-torque');
  const selectMaterial = document.getElementById('select-material');

  const valRatio = document.getElementById('val-ratio');
  const valRpm = document.getElementById('val-rpm');
  const valTorque = document.getElementById('val-torque');

  const outTorque = document.getElementById('out-torque');
  const outSpeed = document.getElementById('out-speed');
  const outPower = document.getElementById('out-power');
  const outFos = document.getElementById('out-fos');

  const wbCanvas = document.getElementById('wb-canvas');
  const wbCtx = wbCanvas ? wbCanvas.getContext('2d') : null;

  let activeWbTab = 'graph'; // 'graph' or 'anim'

  function calculatePhysics() {
    if (!inputRatio) return;

    const ratio = parseFloat(inputRatio.value);
    const rpm = parseFloat(inputRpm.value);
    const torqueIn = parseFloat(inputTorque.value);
    const material = selectMaterial.value;

    valRatio.textContent = `${ratio.toFixed(1)} : 1`;
    valRpm.textContent = `${rpm} RPM`;
    valTorque.textContent = `${torqueIn} N·m`;

    // Mechanical Equations
    const outputTorqueVal = torqueIn * ratio * 0.96; // 96% Efficiency
    const outputSpeedVal = rpm / ratio;
    const powerKw = (outputTorqueVal * outputSpeedVal) / 9549;

    let yieldStress = 625; // Steel
    if (material === 'alum') yieldStress = 310;
    if (material === 'titanium') yieldStress = 950;

    const activeStress = (outputTorqueVal * 1000 * 16) / (Math.PI * Math.pow(25, 3)); // Shaft Torsion Stress approx
    const fos = yieldStress / Math.max(activeStress, 10);

    outTorque.textContent = `${outputTorqueVal.toFixed(1)} N·m`;
    outSpeed.textContent = `${outputSpeedVal.toFixed(0)} RPM`;
    outPower.textContent = `${powerKw.toFixed(2)} kW`;
    outFos.textContent = `${fos.toFixed(2)} (${fos > 1.5 ? 'SAFE' : 'CRITICAL'})`;
    outFos.className = `val ${fos > 1.5 ? 'purple' : 'rose'}`;

    renderWorkbenchVisualizer(ratio, rpm, outputTorqueVal, powerKw);
  }

  [inputRatio, inputRpm, inputTorque, selectMaterial].forEach(input => {
    if (input) input.addEventListener('input', calculatePhysics);
  });

  // WB Tabs
  const wbTabs = document.querySelectorAll('.wb-tab');
  wbTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      wbTabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      activeWbTab = e.target.getAttribute('data-tab');
      calculatePhysics();
      playSynthBeep(650, 'sine', 0.08);
    });
  });

  let wbAnimAngle = 0;
  function renderWorkbenchVisualizer(ratio, inRpm, outTorqueVal, powerKw) {
    if (!wbCanvas || !wbCtx) return;
    const w = wbCanvas.width = wbCanvas.parentElement.clientWidth;
    const h = wbCanvas.height = wbCanvas.parentElement.clientHeight;

    wbCtx.clearRect(0, 0, w, h);

    if (activeWbTab === 'graph') {
      // Draw Torque & Power Curves
      wbCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      wbCtx.lineWidth = 1;

      // Axes
      wbCtx.beginPath();
      wbCtx.moveTo(50, 20); wbCtx.lineTo(50, h - 40);
      wbCtx.lineTo(w - 20, h - 40);
      wbCtx.stroke();

      wbCtx.font = '10px "Fira Code"';
      wbCtx.fillStyle = '#64748b';
      wbCtx.fillText('Power Curve (kW) vs Motor RPM', 60, 30);
      wbCtx.fillText('0 RPM', 45, h - 22);
      wbCtx.fillText('4000 RPM', w - 70, h - 22);

      // Curve 1: Torque Curve
      wbCtx.beginPath();
      wbCtx.strokeStyle = '#00f0ff';
      wbCtx.lineWidth = 2.5;
      for (let x = 50; x < w - 20; x += 5) {
        const normRpm = ((x - 50) / (w - 70)) * 4000;
        const calcPwr = (outTorqueVal * (normRpm / ratio)) / 9549;
        const y = h - 40 - (calcPwr / 15) * (h - 70);
        if (x === 50) wbCtx.moveTo(x, Math.max(30, y));
        else wbCtx.lineTo(x, Math.max(30, y));
      }
      wbCtx.stroke();

      // Highlight Current Point
      const currentX = 50 + (inRpm / 4000) * (w - 70);
      const currentY = h - 40 - (powerKw / 15) * (h - 70);

      wbCtx.fillStyle = '#00ffaa';
      wbCtx.beginPath();
      wbCtx.arc(currentX, Math.max(30, currentY), 6, 0, Math.PI * 2);
      wbCtx.fill();
      wbCtx.shadowColor = '#00ffaa';
      wbCtx.shadowBlur = 10;
      wbCtx.stroke();
      wbCtx.shadowBlur = 0;

    } else {
      // Live Gear Motion Simulation Canvas
      wbAnimAngle += (inRpm / 60) * 0.05;

      const r1 = 35;
      const r2 = r1 * ratio;

      const c1x = w / 2 - r2;
      const c2x = c1x + r1 + r2;
      const cy = h / 2;

      // Driver Gear
      draw2DGear(wbCtx, c1x, cy, r1, wbAnimAngle, '#00f0ff');
      // Driven Gear
      draw2DGear(wbCtx, c2x, cy, r2, -wbAnimAngle / ratio, '#00ffaa');
    }
  }

  function draw2DGear(ctx, x, y, r, angle, color) {
    const teeth = Math.floor(r / 3);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let i = 0; i < teeth * 2; i++) {
      const a = (i * Math.PI) / teeth + angle;
      const rad = (i % 2 === 0) ? r + 6 : r - 4;
      const gx = x + Math.cos(a) * rad;
      const gy = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, r * 0.3, 0, Math.PI * 2);
    ctx.stroke();
  }

  calculatePhysics();


  /* ------------------------------------------------------------------------
   * 8. PROJECT SHOWCASE FILTERING & MODALS
   * ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
      playSynthBeep(700, 'sine', 0.08);
    });
  });

  // Modal Handling
  const modalOverlay = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const projectDetails = {
    'project-1': {
      title: 'Planetary Gearbox Transmission System',
      category: '3D CAD & KINEMATIC SIMULATION',
      specs: [
        { label: 'Reduction Ratio', val: '4 : 1' },
        { label: 'Max Input RPM', val: '1200 RPM' },
        { label: 'Material Alloy', val: 'AISI 4340 Steel' },
        { label: 'Backlash Tolerance', val: '&lt; 3 Arc-min' }
      ],
      desc: 'Designed an industrial multi-stage planetary gearbox assembly in SolidWorks featuring custom tooth profile spur gears. Performed motion kinematics analysis to calculate speed output and efficiency across planet carrier bearings.'
    },
    'project-2': {
      title: 'Quadcopter Drone Chassis FEA Optimization',
      category: 'FINITE ELEMENT ANALYSIS (ANSYS)',
      specs: [
        { label: 'Chassis Weight', val: '420 grams' },
        { label: 'Max Impact Load', val: '15 G Force' },
        { label: 'Safety Factor', val: '2.8 FoS' },
        { label: 'Material', val: 'Carbon Fiber Weave' }
      ],
      desc: 'Conducted topological stress optimization on an aerodynamic quadcopter frame using ANSYS Mechanical. Reduced structural weight by 22% while retaining high stiffness against torsional bending.'
    },
    'project-3': {
      title: 'Shell & Tube Thermal Exchanger CFD',
      category: 'COMPUTATIONAL FLUID DYNAMICS',
      specs: [
        { label: 'Heat Dissipation', val: '+34% Efficiency' },
        { label: 'CFD Solver', val: 'ANSYS Fluent' },
        { label: 'Fluid Medium', val: 'Water-Glycol Mix' },
        { label: 'Tube Matrix', val: 'Copper Micro-Fin' }
      ],
      desc: 'Engineered a high-performance shell and tube heat exchanger for automotive cooling systems. Analyzed turbulent fluid flow velocity patterns, pressure loss, and temperature distribution gradients.'
    },
    'project-4': {
      title: 'Autonomous Obstacle Rover with PID Steering',
      category: 'MECHATRONICS & ROBOTICS',
      specs: [
        { label: 'Controller', val: 'Arduino Uno R3' },
        { label: 'Steering Loop', val: 'PID Speed Feedback' },
        { label: 'Chassis Manufacturing', val: 'PETG 3D Printed' },
        { label: 'Sensors', val: 'HC-SR04 Ultrasonic' }
      ],
      desc: 'Built an autonomous 4-wheel mobile robot chassis designed in SolidWorks and 3D printed. Programmed obstacle-avoidance algorithms and PID motor control loops in C++.'
    }
  };

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const data = projectDetails[projKey];
      if (!data) return;

      modalBody.innerHTML = `
        <div class="modal-badge">${data.category}</div>
        <h2 style="font-family:var(--font-heading); font-size:1.8rem; margin:10px 0;">${data.title}</h2>
        <p style="color:var(--text-muted); margin-bottom:24px;">${data.desc}</p>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:24px;">
          ${data.specs.map(s => `
            <div style="background:rgba(255,255,255,0.04); border:1px solid var(--border-color); padding:12px; border-radius:8px;">
              <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--text-muted); display:block;">${s.label}</span>
              <strong style="color:var(--primary-cyan); font-size:1.1rem;">${s.val}</strong>
            </div>
          `).join('')}
        </div>

        <div style="background:rgba(0,240,255,0.08); border:1px dashed var(--primary-cyan); padding:16px; border-radius:10px; text-align:center;">
          <i class="fa-solid fa-cube" style="font-size:2rem; color:var(--primary-cyan); margin-bottom:8px;"></i>
          <p style="font-size:0.85rem; color:var(--text-main);">Interactive CAD Model inspection loaded into memory.</p>
        </div>
      `;

      modalOverlay.classList.add('active');
      playSynthBeep(800, 'triangle', 0.12);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      playSynthBeep(400, 'sine', 0.08);
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });
  }


  /* ------------------------------------------------------------------------
   * 9. CONTACT FORM TRANSMISSION HANDLER
   * ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML =
      `<span><i class="fa-solid fa-spinner fa-spin"></i> TRANSMITTING...</span>`;

    emailjs.send(
      "SERVICE_yn3z9ca",
      "template_nixb5l5",
      {
        from_name: document.getElementById("form-name").value,
        reply_to: document.getElementById("form-email").value,
        subject: document.getElementById("form-subject").value,
        message: document.getElementById("form-message").value,
      }
    )
    .then(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        `<span><i class="fa-solid fa-paper-plane"></i> TRANSMIT MESSAGE</span>`;

      formStatus.className = "form-status-box success";
      formStatus.innerHTML =
        `<i class="fa-solid fa-circle-check"></i> MESSAGE SENT SUCCESSFULLY!`;

      formStatus.classList.remove("hidden");
      contactForm.reset();
    })
    .catch((error) => {
      console.error(error);

      submitBtn.disabled = false;
      submitBtn.innerHTML =
        `<span><i class="fa-solid fa-paper-plane"></i> TRANSMIT MESSAGE</span>`;

      formStatus.className = "form-status-box error";
      formStatus.innerHTML =
        `<i class="fa-solid fa-circle-xmark"></i> FAILED TO SEND MESSAGE.`;

      formStatus.classList.remove("hidden");
    });
  });
}

});
