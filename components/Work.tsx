"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/* ---------------------------------- data ---------------------------------- */

type Project = {
  id: string;
  title: string;
  sector: string;
  year: string;
  meta: string;
  role: string;
  period: string;
  team: string;
  scope?: string;
  metrics?: [string, string][];
  category: string;
  highlight: { type: "image" | "video"; src: string };
  images: string[];
  link?: string;
};

const PROJECTS: Project[] = [
  {
    id: "timvane",
    title: "Timvane Capital",
    sector: "Fintech",
    year: "2026",
    meta: "Finance · Systems · Loans",
    role: "Product Designer & Dev",
    period: "2026 — Present · 2 months",
    team: "Solo + 1 Compliance officer",
    scope: "System + Marketing",
    category: "mobile",
    highlight: { type: "video", src: "/projects/timvane/cover-vid.mp4" },
    images: [
      "/projects/timvane/1.png",
      "/projects/timvane/2.png",
      "/projects/timvane/3.png",
      "/projects/timvane/4.png",
    ],
    link: "https://timvane.noeljr.com/",
  },
  {
    id: "random",
    title: "Random Picks",
    sector: "All",
    year: "2025",
    meta: "Interactions · Website · Mobile",
    role: "Product Designer",
    period: "∞ · ∞",
    team: "Solo",
    category: "mobile",
    highlight: { type: "video", src: "/projects/random/cover-vid.mp4" },
    images: [
      "/projects/random/1.png",
      "/projects/random/2.png",
      "/projects/random/3.png",
    ],
  },
  {
    id: "kin",
    title: "Kin",
    sector: "Fintech",
    year: "2026",
    meta: "Research · Design · Development",
    role: "Founding Designer",
    period: "2026 — Present",
    team: "Solo",
    scope: "Mobile app + landing page",
    category: "mobile",
    highlight: { type: "image", src: "/projects/kin/kin-cover.png" },
    images: [
      "/projects/kin/1.png",
      "/projects/kin/2.png",
      "/projects/kin/3.png",
      "/projects/kin/4.png",
    ],
    link: "https://kin.noeljr.com/",
  },
  {
    id: "erp",
    title: "Bintel ERP",
    sector: "software",
    year: "2026",
    meta: "Automation · CI/CD · Design",
    role: "Product Designer",
    period: "2026 · 2 month",
    team: "1 designer · Teacher",
    scope: "Concept to design",
    category: "web",
    highlight: { type: "image", src: "/projects/erp/erp-cover.png" },
    images: ["/projects/erp/1.png", "/projects/erp/2.png"],
  },
  {
    id: "lehazin",
    title: "Lehazin",
    sector: "E-commerce",
    year: "2026",
    meta: "Store · Payments · Agri-tech",
    role: "Product Designer & Dev",
    period: "2026 · 2 Months",
    team: "Solo",
    scope: "System + landing page",
    metrics: [
      ["+1K", "Sales"],
      ["MWK 250K", "Revenue"],
      ["+200", "Customers"],
    ],
    category: "mobile",
    highlight: { type: "image", src: "/projects/lehazin/cover.png" },
    images: ["/projects/lehazin/1.png", "/projects/lehazin/2.png"],
    link: "https://www.lehazin.com/",
  },
  {
    id: "mzunipay",
    title: "MzuniPay",
    sector: "Fintech",
    year: "2025",
    meta: "Fintech · Payments · Education",
    role: "Web Designer",
    period: "2024 · 10 Months",
    team: "Solo",
    scope: "Systems",
    category: "web",
    highlight: { type: "image", src: "/projects/mzunipay/cover.png" },
    images: [
      "/projects/mzunipay/1.png",
      "/projects/mzunipay/2.png",
      "/projects/mzunipay/3.png",
    ],
    link: "https://mzunipay.noeljr.com",
  },
];

/* --------------------------------- helpers -------------------------------- */

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const pad = (n: number) => String(n).padStart(2, "0");

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------- scoped styles (no deps) ------------------------ */

const CSS = `
#work [data-reveal]{opacity:0;transform:translateY(18px);
  transition:opacity .7s ease,transform .7s cubic-bezier(.22,1,.36,1)}
#work [data-reveal][data-in="true"]{opacity:1;transform:none}

#work .wk-pill{position:absolute;background:var(--ink);border-radius:9999px;
  transition:left .45s cubic-bezier(.22,1,.36,1),width .45s cubic-bezier(.22,1,.36,1),
  top .3s ease,height .3s ease,opacity .3s ease;will-change:left,width}

@keyframes wk-tile-in{from{opacity:0;transform:translateY(18px) scale(.985)}
  to{opacity:1;transform:none}}
#work .wk-tile{animation:wk-tile-in .6s cubic-bezier(.22,1,.36,1) both}

@keyframes wk-fade-up{from{opacity:0;transform:translateY(10px)}
  to{opacity:1;transform:none}}
#work .wk-fade-up{animation:wk-fade-up .5s cubic-bezier(.22,1,.36,1) both}

@keyframes wk-pop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#work .wk-pop{animation:wk-pop .22s ease both;display:inline-block}

@keyframes wk-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
#work .wk-pulse{animation:wk-pulse 1.4s ease-in-out infinite}

@keyframes wk-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
#work .wk-nudge{animation:wk-nudge 1.6s ease-in-out infinite;display:inline-block}

#work .wk-gallery{cursor:grab}
#work .wk-dragging{scroll-snap-type:none!important;cursor:grabbing!important}
#work .wk-dragging *{pointer-events:none}

@media (prefers-reduced-motion: reduce){
  #work .wk-tile,#work .wk-fade-up,#work .wk-pop,
  #work .wk-pulse,#work .wk-nudge{animation:none!important}
  #work [data-reveal]{opacity:1!important;transform:none!important;transition:none!important}
  #work .wk-pill{transition:none!important}
}
`;

/* ------------------------------ sub-components ----------------------------- */

function LiveVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
  );
}

function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*)([\d.,]+)(.*)$/);
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m || reduceMotion()) {
      setN(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <>{value}</>;
  const decimals = (m[2].split(".")[1] || "").length;
  return (
    <>
      {m[1]}
      {n.toFixed(decimals)}
      {m[3]}
    </>
  );
}

/* ---------------------------------- page ---------------------------------- */

export default function Work() {
  const [active, setActive] = useState<Project>(PROJECTS[0]);
  const activeIndex = PROJECTS.findIndex((p) => p.id === active.id);
  const tilesCount = active.images.length + 1;

  const rootRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0 });

  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });
  const [view, setView] = useState({ idx: 0, frac: 0, canL: false, canR: true });
  const [dragging, setDragging] = useState(false);

  /* ---- scroll reveal ---- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            (en.target as HTMLElement).dataset.in = "true";
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ---- sliding pill (FLIP-style measure) ---- */
  const measure = useCallback(() => {
    const btn = btnRefs.current[activeIndex];
    if (!btn) return;
    setPill({
      left: btn.offsetLeft,
      top: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
      ready: true,
    });
  }, [activeIndex]);

  useIsoLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (tabsRef.current) ro.observe(tabsRef.current);
    const btn = btnRefs.current[activeIndex];
    if (btn) ro.observe(btn); // pill grows when "Visit site" appears
    return () => ro.disconnect();
  }, [measure, activeIndex]);

  /* ---- gallery scroll state ---- */
  const step = () => {
    const el = scrollRef.current;
    if (!el || el.children.length < 2) return el?.clientWidth ?? 1;
    return (
      (el.children[1] as HTMLElement).offsetLeft -
      (el.children[0] as HTMLElement).offsetLeft
    );
  };

  const updateScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setView({
      idx: Math.min(tilesCount - 1, Math.round(el.scrollLeft / step())),
      frac: el.scrollWidth ? (el.scrollLeft + el.clientWidth) / el.scrollWidth : 1,
      canL: el.scrollLeft > 4,
      canR: el.scrollLeft < max - 4,
    });
  }, [tilesCount]);

  useIsoLayoutEffect(() => {
    updateScroll();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateScroll);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active.id, updateScroll]);

  const scrollByStep = (dir: 1 | -1) =>
    scrollRef.current?.scrollBy({
      left: dir * step(),
      behavior: reduceMotion() ? "auto" : "smooth",
    });

  /* ---- drag to scroll (mouse only; touch keeps native momentum) ---- */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("video, a, button")) return;
    const el = scrollRef.current!;
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
    setDragging(true);
    e.preventDefault();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.down) return;
    scrollRef.current!.scrollLeft =
      drag.current.startLeft - (e.clientX - drag.current.startX);
  };
  const endDrag = () => {
    drag.current.down = false;
    setDragging(false);
  };

  /* ---- keyboard tabs ---- */
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = PROJECTS.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(PROJECTS[next]);
      btnRefs.current[next]?.focus();
    }
  };

  /* ---- warm the cache for current + next project ---- */
  useEffect(() => {
    const next = PROJECTS[(activeIndex + 1) % PROJECTS.length];
    const srcs = [...active.images];
    if (next.highlight.type === "image") srcs.push(next.highlight.src);
    srcs.forEach((src) => {
      const im = new Image();
      im.src = src;
    });
  }, [active, activeIndex]);

  const mask = `linear-gradient(90deg, ${
    view.canL ? "transparent 0px, #000 40px" : "#000 0px"
  }, ${view.canR ? "#000 calc(100% - 40px), transparent 100%" : "#000 100%"})`;

  const chip =
    "absolute z-10 mono text-[10px] px-2 py-0.5 rounded-full bg-black/45 text-white backdrop-blur-sm";

  return (
    <section id="work" ref={rootRef} aria-labelledby="work-heading">
      <style>{CSS}</style>
      <div className="wrap">
        {/* heading */}
        <div className="shead io gap-6" data-reveal>
          <h2 id="work-heading" className="heading">
            Works{" "}
            
          </h2>
          <span className="subheading">Some of my best projects</span>
        </div>

        {/* tabs with sliding pill */}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Projects"
          className="relative flex gap-2 flex-wrap"
          data-reveal
          style={{ transitionDelay: "0.08s" }}
        >
          <div
            aria-hidden
            className="wk-pill"
            style={{
              left: pill.left,
              top: pill.top,
              width: pill.width,
              height: pill.height,
              opacity: pill.ready ? 1 : 0,
            }}
          />
          {PROJECTS.map((project, i) => {
            const isActive = project.id === active.id;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                role="tab"
                aria-selected={isActive}
                aria-controls="work-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(project)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`relative z-10 flex items-center gap-2! py-2! px-4! rounded-full cursor-pointer select-none outline-none transition-[color,opacity] duration-300 focus-visible:ring-2 ring-(--ink)/40 ${
                  isActive ? "opacity-100" : "opacity-50 hover:opacity-100"
                }`}
                style={{ color: isActive ? "var(--bg)" : undefined }}
              >
                <span>{project.title}</span>
                {isActive && project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="wk-fade-up pl-2! ml-1! h-[70%] flex items-center gap-1 border-l border-l-(--bg)/40 text-[12px] hover:opacity-70 transition-opacity"
                    aria-label={`Visit ${project.title} site`}
                  >
                    Visit site
                    <i className="ti ti-arrow-up-right" />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* live brief line */}
      
        {/* gallery */}
        <div
          className="w-full relative group/gal"
          data-reveal
          style={{ transitionDelay: "0.16s" }}
          role="tabpanel"
          id="work-panel"
          aria-label={`${active.title} gallery`}
        >
          <div
            key={active.id} /* remount = scroll reset + staggered entrance */
            ref={scrollRef}
            onScroll={updateScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); scrollByStep(1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); scrollByStep(-1); }
            }}
            className={`wk-gallery w-full grid grid-flow-col gap-2 relative overflow-x-auto pt-4! rounded-lg no-scrollbar snap-x snap-mandatory overscroll-x-contain outline-none ${
              dragging ? "wk-dragging" : ""
            }`}
            style={{ maskImage: mask, WebkitMaskImage: mask }}
          >
            {/* cover tile */}
            <div className="wk-tile group snap-start aspect-square w-150 max-sm:w-[80vw] border border-(--hair) flex relative rounded-lg overflow-hidden items-center justify-center bg-[#E9E7E8]">
              
             
              
              {active.highlight.type === "image" ? (
                <img
                  src={active.highlight.src}
                  alt={`${active.title} — cover`}
                  draggable={false}
                  fetchPriority="high"
                  className={`absolute object-cover transition-transform duration-700 ease-out ${
                    active.id === "erp"
                      ? "w-full h-auto scale-[1.7] group-hover:scale-[1.75]"
                      : "w-full h-full group-hover:scale-[1.03]"
                  }`}
                />
              ) : (
                <LiveVideo
                  src={active.highlight.src}
                  className={`w-auto ${
                    active.id === "random" ? "h-full" : "h-[90%]"
                  } rounded-3xl absolute object-cover`}
                />
              )}
            </div>

            {/* screen tiles */}
            {active.images.map((src, i) => (
              <div
                key={src}
                className="wk-tile group snap-start aspect-square w-150 max-sm:w-[80vw] border border-(--hair) flex relative rounded-lg overflow-hidden items-center justify-center bg-[#E9E7E8]"
                style={{ animationDelay: `${(i + 1) * 70}ms` }}
              >
               
                <img
                  src={src}
                  alt={`${active.title} — screen ${i + 1}`}
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-full object-cover rounded-lg absolute transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>

          {/* arrows */}
          {(["left", "right"] as const).map((side) => {
            const enabled = side === "left" ? view.canL : view.canR;
            return (
              <button
                key={side}
                type="button"
                aria-label={`Scroll ${side}`}
                disabled={!enabled}
                onClick={() => scrollByStep(side === "left" ? -1 : 1)}
                className={`absolute top-1/2 -translate-y-1/2 z-20 size-9 grid place-items-center rounded-full bg-(--ink) text-(--bg) shadow-lg transition-all duration-300 opacity-0 group-hover/gal:opacity-100 focus-visible:opacity-100 disabled:opacity-0! disabled:pointer-events-none ${
                  side === "left" ? "left-3" : "right-3"
                }`}
              >
                <i className={`ti ti-chevron-${side}`} />
              </button>
            );
          })}
        </div>

        {/* progress row */}
        <div
          className="flex items-center gap-4 pt-3! mono text-[11px]"
          data-reveal
          style={{ transitionDelay: "0.22s" }}
        >
          <span className="tabular-nums">
            <span key={view.idx} className="wk-pop">{pad(view.idx + 1)}</span>
            <span className="opacity-50"> / {pad(tilesCount)}</span>
          </span>
          <div className="h-[2px] flex-1 rounded-full bg-(--hair) overflow-hidden">
            <div
              className="h-full rounded-full bg-(--ink)"
              style={{ width: `${view.frac * 100}%` }}
            />
          </div>
          <span className="max-sm:hidden flex items-center gap-1 opacity-60">
            Drag <i className="ti ti-arrow-right wk-nudge" />
          </span>
        </div>

        {/* metrics (was in your data but never rendered) */}
        {active.metrics && (
          <div key={`metrics-${active.id}`} className="flex flex-wrap gap-2 pt-4">
            {active.metrics.map(([value, label], i) => (
              <div
                key={label}
                className="wk-fade-up flex items-baseline gap-2 border border-(--hair) rounded-full px-4 py-2 mono"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="text-[14px] font-semibold">
                  <CountUp value={value} />
                </span>
                <span className="text-[11px] uppercase opacity-60">{label}</span>
              </div>
            ))}
          </div>
        )}

        {/* footer meta */}
        <div key={`foot-${active.id}`} className="work-foot mono">
          <span className="wk-fade-up">{active.meta}</span>
          <span className="wk-fade-up" style={{ animationDelay: "0.08s" }}>
            {active.period}
          </span>
        </div>
      </div>
    </section>
  );
}

export { PROJECTS };