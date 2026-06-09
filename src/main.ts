import "./style.css";

// ── Types ─────────────────────────────────────────────────────────────────────

interface EcosystemEntry {
  domain: string;
  note: string;
  impact: string;
  lesson: string;
}

interface CanvasNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  layer: number;
  pulse: number;
  pulseSpeed: number;
}

// ── Data ──────────────────────────────────────────────────────────────────────

const ECOSYSTEM: EcosystemEntry[] = [
  { domain: "Leadership",         note: "9 leadership roles across chapters, clubs, and communities.",             impact: "Coordinated 4,000+ students; built repeatable cadence.",       lesson: "Scale is a clarity problem disguised as a people problem." },
  { domain: "Business Analysis",  note: "Celonis × AICTE × EduSkills — process mining on real event logs.",       impact: "Turned 'things feel slow' into a defensible improvement plan.", lesson: "You can't improve what you've never honestly looked at." },
  { domain: "Community Management", note: "Pawzz (3,600+) and COPE — built engagement as a designed system.",    impact: "+40% engagement, durable contributor base.",                   lesson: "A good community is an environment where people coordinate themselves." },
  { domain: "HR",                 note: "Shine Points India + Coll Edge Connect — recruiting, onboarding, ops.", impact: "Cleaner candidate pipelines and faster cycle times.",           lesson: "Hiring is product design — for trust." },
  { domain: "Marketing",          note: "Internshala Student Partner — outreach, content, growth experiments.",  impact: "+20% registration growth on campaigns I owned.",               lesson: "Distribution is part of the product, not an afterthought." },
  { domain: "Psychology",         note: "YHMFA certified; Psychology Club lead; COPE community.",                impact: "Reshaped how I lead, communicate, and resolve conflict.",       lesson: "Once you understand why people do what they do, you stop trying to convince and start trying to design." },
  { domain: "Operations",         note: "VSSC Co-Champion; cross-functional execution under tight cycles.",      impact: "Operational excellence recognition; shipped under pressure.",  lesson: "When the pace is high, calm is the most useful thing in the room." },
  { domain: "Event Management",   note: "ISTE chapter, AIML club, hackathons, community events.",               impact: "+35% community growth across initiatives.",                    lesson: "Infrastructure built once pays forward indefinitely." },
];

// ── Scroll progress + nav ─────────────────────────────────────────────────────

const progressBar = document.getElementById("scroll-progress");
const nav         = document.getElementById("main-nav");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  const total    = document.body.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = Math.round((scrolled / Math.max(total, 1)) * 100) + "%";
  if (nav) nav.classList.toggle("scrolled", scrolled > 60);

  const orb1 = document.getElementById("orb1");
  const orb2 = document.getElementById("orb2");
  const orb3 = document.getElementById("orb3");
  if (orb1) orb1.style.transform = `translate3d(0, ${scrolled * -0.08}px, 0)`;
  if (orb2) orb2.style.transform = `translate3d(0, ${scrolled *  0.05}px, 0)`;
  if (orb3) orb3.style.transform = `translate3d(0, ${scrolled * -0.03}px, 0)`;
}, { passive: true });

// ── Reveal on scroll ──────────────────────────────────────────────────────────

const reveals  = document.querySelectorAll<Element>(".portfolio .reveal");
const revealOb = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealOb.unobserve(entry.target);
    }
  });
}, { threshold: 0.10, rootMargin: "0px 0px -40px 0px" });
reveals.forEach(el => revealOb.observe(el));

// ── Mobile menu ───────────────────────────────────────────────────────────────

const burger     = document.getElementById("burger-btn");
const mobileMenu = document.getElementById("mobile-menu");
let   menuOpen   = false;

function toggleMenu(v: boolean): void {
  menuOpen = v;
  burger?.classList.toggle("open", v);
  mobileMenu?.classList.toggle("open", v);
  document.body.style.overflow = v ? "hidden" : "";
}

burger?.addEventListener("click", () => toggleMenu(!menuOpen));
mobileMenu?.addEventListener("click", () => toggleMenu(false));
mobileMenu?.querySelector(".mobile-menu-inner")?.addEventListener("click", (e: Event) => e.stopPropagation());
mobileMenu?.querySelectorAll<HTMLAnchorElement>("a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

// ── Contact modal ─────────────────────────────────────────────────────────────

const modal = document.getElementById("contact-modal");

function openContact(): void {
  toggleMenu(false);
  if (modal) modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}
function closeContact(): void {
  if (modal) modal.style.display = "none";
  document.body.style.overflow = "";
}

document.getElementById("nav-connect-btn")?.addEventListener("click",     openContact);
document.getElementById("mobile-connect-btn")?.addEventListener("click",  openContact);
document.getElementById("hero-connect-btn")?.addEventListener("click",    openContact);
document.getElementById("connect-section-btn")?.addEventListener("click", openContact);
document.getElementById("modal-close-btn")?.addEventListener("click",     closeContact);
modal?.addEventListener("click", closeContact);
document.getElementById("modal-inner")?.addEventListener("click", (e: Event) => e.stopPropagation());
document.addEventListener("keydown", (e: KeyboardEvent) => { if (e.key === "Escape") closeContact(); });

// ── Domain Ecosystem — Planetary Orbit Engine ─────────────────────────────────

(function initEcosystem(): void {
  const ring      = document.getElementById("eco2-ring");
  const center    = document.getElementById("eco2-center");
  const orbitPath = document.getElementById("eco2-orbit-path");
  const panel     = document.getElementById("eco2-panel");
  const hint      = document.getElementById("eco2-panel-hint");
  const content   = document.getElementById("eco2-panel-content");
  const domainEl  = document.getElementById("eco2-panel-domain");
  const noteEl    = document.getElementById("eco2-panel-note");
  const impactEl  = document.getElementById("eco2-panel-impact");
  const lessonEl  = document.getElementById("eco2-panel-lesson");

  // Guard: bail out if essential elements are missing
  if (!ring || !center || !orbitPath || !panel || !hint || !content ||
      !domainEl || !noteEl || !impactEl || !lessonEl) return;

  const nodeEls = Array.from(document.querySelectorAll<HTMLElement>(".eco2-node"));
  const N       = nodeEls.length;

  const ORBIT_SPEED    = (2 * Math.PI) / (52 * 1000); // full revolution in 52 s
  const EXPAND_DURATION = 700;

  let isExpanded  = false;
  let isOrbiting  = false;
  let activeIdx:  number | null = null;
  let orbitAngle  = -Math.PI / 2;
  let orbitRafId: number | null = null;
  let lastTime:   number | null = null;
  let leaveTimer: ReturnType<typeof setTimeout> | null = null;

  // ── Geometry ────────────────────────────────────────────────────

  function getOrbitRadius(): number {
    return Math.round(ring!.offsetWidth * 0.415);
  }

  function setOrbitPathSize(r: number): void {
    const d = r * 2;
    orbitPath!.style.width  = d + "px";
    orbitPath!.style.height = d + "px";
  }

  function ringCenter(): { cx: number; cy: number } {
    const rect = ring!.getBoundingClientRect();
    return { cx: rect.width / 2, cy: rect.height / 2 };
  }

  function nodeAngle(i: number, baseAngle: number): number {
    return baseAngle + (i / N) * 2 * Math.PI;
  }

  function placeNode(el: HTMLElement, i: number, baseAngle: number, r: number): void {
    const { cx, cy } = ringCenter();
    const a = nodeAngle(i, baseAngle);
    el.style.left = cx + r * Math.cos(a) + "px";
    el.style.top  = cy + r * Math.sin(a) + "px";
  }

  function collapseNode(el: HTMLElement): void {
    const { cx, cy } = ringCenter();
    el.style.left = cx + "px";
    el.style.top  = cy + "px";
  }

  // ── Panel ───────────────────────────────────────────────────────

  function setActive(idx: number | null): void {
    activeIdx = idx;
    nodeEls.forEach((n, i) => n.classList.toggle("active", i === idx));
    ring!.classList.toggle("has-active", idx !== null);

    if (idx !== null) {
      const d = ECOSYSTEM[idx];
      domainEl!.textContent  = d.domain;
      noteEl!.textContent    = d.note;
      impactEl!.textContent  = d.impact;
      lessonEl!.textContent  = "\u201c" + d.lesson + "\u201d";
      hint!.style.display    = "none";
      content!.style.display = "block";
      content!.style.animation = "none";
      void content!.offsetHeight; // reflow
      content!.style.animation = "";
      panel!.classList.add("active");
    } else {
      hint!.style.display    = "";
      content!.style.display = "none";
      panel!.classList.remove("active");
    }
  }

  // ── Expand / Collapse ───────────────────────────────────────────

  function expand(): void {
    if (isExpanded) return;
    isExpanded = true;
    ring!.classList.add("eco2-expanded");

    const r = getOrbitRadius();
    setOrbitPathSize(r);

    nodeEls.forEach((el, i) => {
      el.style.transition =
        `opacity 0.55s cubic-bezier(0.16,1,0.3,1) ${i * 0.04}s,
         transform 0.55s cubic-bezier(0.16,1,0.3,1) ${i * 0.04}s,
         left 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 0.04}s,
         top  0.65s cubic-bezier(0.16,1,0.3,1) ${i * 0.04}s,
         background 0.3s ease, border-color 0.3s ease,
         color 0.3s ease, box-shadow 0.3s ease`;
      placeNode(el, i, orbitAngle, r);
    });

    setTimeout(startOrbit, EXPAND_DURATION + 100);
  }

  function collapse(): void {
    if (!isExpanded || activeIdx !== null) return;
    stopOrbit();
    isExpanded = false;
    ring!.classList.remove("eco2-expanded");

    nodeEls.forEach((el) => {
      el.style.transition =
        `opacity 0.4s ease,
         transform 0.45s cubic-bezier(0.4,0,1,1),
         left 0.45s cubic-bezier(0.4,0,1,1),
         top  0.45s cubic-bezier(0.4,0,1,1),
         background 0.3s ease, border-color 0.3s ease,
         color 0.3s ease, box-shadow 0.3s ease`;
      collapseNode(el);
    });
    setActive(null);
  }

  // ── Orbit loop ──────────────────────────────────────────────────

  function startOrbit(): void {
    if (isOrbiting) return;
    isOrbiting = true;
    lastTime   = null;
    orbitRafId = requestAnimationFrame(orbitTick);
  }

  function stopOrbit(): void {
    isOrbiting = false;
    if (orbitRafId !== null) {
      cancelAnimationFrame(orbitRafId);
      orbitRafId = null;
    }
  }

  function orbitTick(ts: number): void {
    if (!isOrbiting) return;
    if (lastTime === null) lastTime = ts;
    const dt = ts - lastTime;
    lastTime  = ts;

    if (activeIdx === null) {
      orbitAngle += ORBIT_SPEED * dt;
    }

    const r = getOrbitRadius();
    nodeEls.forEach((el, i) => {
      el.style.transition =
        `opacity 0.4s ease,
         transform 0.3s ease,
         background 0.3s ease, border-color 0.3s ease,
         color 0.3s ease, box-shadow 0.3s ease`;
      placeNode(el, i, orbitAngle, r);
    });

    orbitRafId = requestAnimationFrame(orbitTick);
  }

  // ── Init ────────────────────────────────────────────────────────

  (function init(): void {
    const { cx, cy } = ringCenter();
    nodeEls.forEach(el => {
      el.style.left = cx + "px";
      el.style.top  = cy + "px";
    });

    window.addEventListener("resize", () => {
      if (!isExpanded) {
        const { cx: cx2, cy: cy2 } = ringCenter();
        nodeEls.forEach(el => { el.style.left = cx2 + "px"; el.style.top = cy2 + "px"; });
      } else {
        const r = getOrbitRadius();
        setOrbitPathSize(r);
        nodeEls.forEach((el, i) => placeNode(el, i, orbitAngle, r));
      }
    });
  })();

  // ── Events ──────────────────────────────────────────────────────

  center.addEventListener("mouseenter", () => {
    if (leaveTimer !== null) clearTimeout(leaveTimer);
    expand();
  });
  center.addEventListener("click", () => { if (!isExpanded) expand(); });

  ring.addEventListener("mouseleave", () => {
    if (leaveTimer !== null) clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      if (!ring.matches(":hover")) collapse();
    }, 300);
  });
  ring.addEventListener("mouseenter", () => {
    if (leaveTimer !== null) clearTimeout(leaveTimer);
  });

  nodeEls.forEach((el, i) => {
    el.addEventListener("mouseenter", () => {
      if (leaveTimer !== null) clearTimeout(leaveTimer);
      stopOrbit();
      setActive(i);
    });
    el.addEventListener("mouseleave", () => {
      setActive(null);
      if (isExpanded) startOrbit();
    });
    el.addEventListener("focus", () => { stopOrbit(); setActive(i); });
    el.addEventListener("click", () => {
      if (activeIdx === i) { setActive(null); if (isExpanded) startOrbit(); }
      else { stopOrbit(); setActive(i); }
    });
  });
})();

// ── Living system background canvas ───────────────────────────────────────────

(function initCanvas(): void {
  const canvas = document.getElementById("living-canvas") as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // TypeScript cannot narrow canvas/ctx across closure boundaries, so we
  // capture them as definitely-non-null references for use inside functions.
  const cvs: HTMLCanvasElement    = canvas;
  const c:   CanvasRenderingContext2D = ctx;

  const mouseRef = { x: 0, y: 0, active: false };
  const dpr      = Math.min(window.devicePixelRatio || 1, 2);
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const NODES_COUNT = isMobile ? 32 : 70;
  const MAX_DIST    = isMobile ? 140 : 190;

  let nodes: CanvasNode[] = [];
  let w = 0;
  let h = 0;
  let time = 0;

  const layerSpeed: [number, number, number] = [1.0, 0.6, 0.35];
  const layerScale: [number, number, number] = [1.0, 0.78, 0.55];
  const layerAlpha: [number, number, number] = [1.0, 0.65, 0.40];

  function resize(): void {
    w = cvs.clientWidth;
    h = cvs.clientHeight;
    cvs.width  = Math.floor(w * dpr);
    cvs.height = Math.floor(h * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = Array.from<unknown, CanvasNode>({ length: NODES_COUNT }, () => ({
      x:          Math.random() * w,
      y:          Math.random() * h,
      vx:         (Math.random() - 0.5) * 0.18,
      vy:         (Math.random() - 0.5) * 0.18,
      r:          0.8 + Math.random() * 2.2,
      layer:      Math.floor(Math.random() * 3),
      pulse:      Math.random() * Math.PI * 2,
      pulseSpeed: 0.008 + Math.random() * 0.018,
    }));
  }

  window.addEventListener("mousemove", (e: MouseEvent) => {
    const rect   = cvs.getBoundingClientRect();
    mouseRef.x   = e.clientX - rect.left;
    mouseRef.y   = e.clientY - rect.top;
    mouseRef.active = true;
  });
  window.addEventListener("mouseleave", () => { mouseRef.active = false; });

  function draw(): void {
    time += 0.008;
    c.clearRect(0, 0, w, h);

    const dark  = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const { x: mx, y: my, active: mActive } = mouseRef;
    const scrollFrac = Math.min(
      window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1),
      1
    );

    for (const n of nodes) {
      const ls = layerSpeed[n.layer as 0 | 1 | 2];
      if (mActive) {
        const dx = n.x - mx;
        const dy = n.y - my;
        const d  = Math.hypot(dx, dy);
        if (d < 220 && d > 0.1) { n.vx += (dx / d) * 0.03 * ls; n.vy += (dy / d) * 0.03 * ls; }
      }
      n.vx  += Math.sin(time + n.pulse) * 0.004 * ls;
      n.vy  += Math.cos(time * 0.7 + n.pulse) * 0.003 * ls;
      n.vx  *= 0.982; n.vy *= 0.982;
      n.x   += n.vx;
      n.vy  += (n.layer * 0.5 - 0.5) * scrollFrac * 0.006 * ls;
      n.y   += n.vy;
      if (n.x < -40)    n.x = w + 40;
      if (n.x > w + 40) n.x = -40;
      if (n.y < -60)    n.y = h + 120;
      if (n.y > h + 60) n.y = -h - 120;
      n.pulse += n.pulseSpeed;
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (Math.abs(a.layer - b.layer) > 1) continue;
        const dx  = a.x - b.x;
        const dy  = a.y - b.y;
        const d   = Math.hypot(dx, dy);
        const lyr = Math.min(a.layer, b.layer) as 0 | 1 | 2;
        const effectiveDist = MAX_DIST * layerScale[lyr];
        if (d < effectiveDist) {
          const alpha = (1 - d / effectiveDist) * 0.22 * layerAlpha[lyr];
          c.strokeStyle = (dark ? "rgba(160,160,220," : "rgba(45,45,94,") + alpha + ")";
          c.lineWidth   = 0.5 * layerScale[lyr];
          c.beginPath();
          c.moveTo(a.x, a.y);
          c.lineTo(b.x, b.y);
          c.stroke();
        }
      }
    }

    for (const n of nodes) {
      const lyr   = n.layer as 0 | 1 | 2;
      const pf    = 0.7 + 0.3 * Math.sin(n.pulse * 2);
      const r     = n.r * layerScale[lyr] * pf;
      const alpha = 0.5 * layerAlpha[lyr] * pf;
      const fillBase = dark ? "rgba(160,160,220," : "rgba(45,45,94,";

      if (lyr === 0 && r > 1.5) {
        const grd = c.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 5);
        grd.addColorStop(0, dark ? `rgba(160,160,220,${alpha * 0.6})` : `rgba(79,79,168,${alpha * 0.4})`);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = grd;
        c.beginPath();
        c.arc(n.x, n.y, r * 5, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = fillBase + alpha + ")";
      c.beginPath();
      c.arc(n.x, n.y, r, 0, Math.PI * 2);
      c.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
})();
