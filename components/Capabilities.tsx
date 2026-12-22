"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/* ---------- animated art, one per capability ---------- */

const ROAD = "M20 140C70 140 80 80 130 80S200 130 240 80S290 34 302 30";
const LOOP = (dur: string) => ({ dur, repeatCount: "indefinite" });

function StrategyArt() {
  const id = "rd" + useId().replace(/:/g, "");
  const marks = [
    { x: 20, y: 140, t: 0 },
    { x: 130, y: 80, t: 0.33 },
    { x: 240, y: 80, t: 0.61 },
    { x: 302, y: 30, t: 0.8 },
  ];
  return (
    <svg className="bx-art" viewBox="0 0 320 176" aria-hidden="true">
      <path id={id} className="bx-s bx-m" strokeDasharray="2 5" d={ROAD} />
      <path
        className="bx-s"
        style={{ strokeWidth: 1.8 }}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1}
        d={ROAD}
      >
        <animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;.8;1" {...LOOP("7s")} />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.03;.93;1" {...LOOP("7s")} />
      </path>
      {marks.map((m) => (
        <circle key={`b${m.x}`} className="bx-n" cx={m.x} cy={m.y} r={5} />
      ))}
      {marks.map((m) => (
        <circle key={`f${m.x}`} className="bx-f" cx={m.x} cy={m.y} r={5} fillOpacity={0}>
          <animate
            attributeName="fill-opacity"
            values={m.t ? "0;0;1;1;0" : "0;1;1;0"}
            keyTimes={m.t ? `0;${m.t};${(m.t + 0.02).toFixed(2)};.93;1` : "0;.02;.93;1"}
            {...LOOP("7s")}
          />
        </circle>
      ))}
      <circle className="bx-f" r={3} opacity={0}>
        <animateMotion {...LOOP("7s")} calcMode="linear" keyPoints="0;1;1" keyTimes="0;.8;1">
          <mpath href={`#${id}`} />
        </animateMotion>
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.03;.93;1" {...LOOP("7s")} />
      </circle>
      <text className="bx-tx" x={14} y={162}>Discover</text>
      <text className="bx-tx" x={130} y={64} textAnchor="middle">Wedge</text>
      <text className="bx-tx" x={240} y={64} textAnchor="middle">Ship</text>
      <text className="bx-tx" x={314} y={16} textAnchor="end">Scale</text>
    </svg>
  );
}

function UxArt() {
  const nodes: [number, number, number, number][] = [
    [90, 10, 60, 22],
    [10, 66, 60, 22], [90, 66, 60, 22], [170, 66, 60, 22],
    [10, 120, 26, 18], [44, 120, 26, 18],
    [90, 120, 26, 18], [124, 120, 26, 18],
    [170, 120, 26, 18], [204, 120, 26, 18],
  ];
  const delay = (s: number) => ({ animationDelay: `${s}s` });
  const hlRect = (k: string, cls: string, n: [number, number, number, number], d: number) => (
    <rect key={k} className={`bx-f bx-hl ${cls}`} style={delay(d)} x={n[0]} y={n[1]} width={n[2]} height={n[3]} rx={3} />
  );
  const hlPath = (k: string, cls: string, d: string, s: number) => (
    <path key={k} className={`bx-s bx-hl ${cls}`} style={delay(s)} d={d} />
  );
  return (
    <svg className="bx-art" viewBox="0 0 240 150" aria-hidden="true">
      <path
        className="bx-s bx-m"
        d="M120 32V49M40 49H200M40 49V66M120 49V66M200 49V66M40 88V104M23 104H57M23 104V120M57 104V120M120 88V104M103 104H137M103 104V120M137 104V120M200 88V104M183 104H217M183 104V120M217 104V120"
      />
      {nodes.map((n, i) => (
        <rect key={i} className="bx-n" x={n[0]} y={n[1]} width={n[2]} height={n[3]} rx={3} />
      ))}
      {/* route A: root → left branch → leaf */}
      {hlRect("a0", "bx-ra", nodes[0], 0)}
      {hlPath("a1", "bx-ra", "M120 32V49H40V66", 0.2)}
      {hlRect("a2", "bx-ra", nodes[1], 0.4)}
      {hlPath("a3", "bx-ra", "M40 88V104H23V120", 0.6)}
      {hlRect("a4", "bx-ra", nodes[4], 0.8)}
      {/* route B: root → right branch → leaf */}
      {hlRect("b0", "bx-rb", nodes[0], 0)}
      {hlPath("b1", "bx-rb", "M120 32V49H200V66", 0.2)}
      {hlRect("b2", "bx-rb", nodes[3], 0.4)}
      {hlPath("b3", "bx-rb", "M200 88V104H217V120", 0.6)}
      {hlRect("b4", "bx-rb", nodes[9], 0.8)}
    </svg>
  );
}

function InterfaceArt() {
  return (
    <svg className="bx-art" viewBox="0 0 240 170" aria-hidden="true">
      <rect className="bx-n" x={40} y={6} width={160} height={158} rx={8} />
      <rect className="bx-fm" x={52} y={18} width={40} height={5} rx={2.5} />
      {[176, 184, 192].map((x) => (
        <circle key={x} className="bx-fm" cx={x} cy={20} r={2} />
      ))}
      <rect className="bx-s" x={52} y={34} width={136} height={50} rx={4} />
      <path className="bx-s bx-m" d="M52 34L188 84M188 34L52 84" />
      <rect className="bx-f bx-wipe" x={52} y={34} width={136} height={50} rx={4} />
      <rect className="bx-fm" x={52} y={96} width={104} height={7} rx={3.5} />
      <rect className="bx-fm" x={52} y={109} width={72} height={5} rx={2.5} />
      <rect className="bx-fm" x={52} y={119} width={88} height={5} rx={2.5} />
      <rect className="bx-s" x={52} y={136} width={52} height={18} rx={9} />
      <rect className="bx-f bx-btn" x={52} y={136} width={52} height={18} rx={9} />
      <g className="bx-cur">
        <path
          className="bx-f"
          style={{ stroke: "var(--bg)", strokeWidth: 1 }}
          d="M0 0L0 13L3.5 10L6 15.5L8 14.5L5.5 9.5L10 9.5Z"
        />
      </g>
    </svg>
  );
}

function SystemsArt() {
  return (
    <svg className="bx-art" viewBox="0 0 240 170" aria-hidden="true">
      {Array.from({ length: 9 }, (_, k) => {
        const r = Math.floor(k / 3);
        const c = k % 3;
        const begin = `${(r + c) * 0.4}s`;
        return (
          <rect
            key={k}
            className="bx-s"
            style={{ fill: "currentColor" }}
            x={51 + c * 48}
            y={14 + r * 48}
            width={38}
            height={38}
            rx={3}
            fillOpacity={0}
          >
            <animate attributeName="rx" values="3;19;19;3;3" keyTimes="0;.25;.6;.85;1" begin={begin} {...LOOP("6s")} />
            <animate attributeName="fill-opacity" values="0;0;.9;.9;0;0" keyTimes="0;.2;.3;.6;.8;1" begin={begin} {...LOOP("6s")} />
          </rect>
        );
      })}
    </svg>
  );
}

function PrototypeArt() {
  const id = "orb" + useId().replace(/:/g, "");
  const nodes = [[20, 88], [120, 22], [220, 88], [120, 154]];
  const edit = (a: string, b: string) => `${a};${a};${b};${b};${a}`;
  const editTimes = "0;.75;.8;.97;1";
  return (
    <svg className="bx-art" viewBox="0 0 240 176" aria-hidden="true">
      <path id={id} className="bx-s bx-m" strokeDasharray="2 5" d="M20 88a100 66 0 1 1 200 0a100 66 0 1 1-200 0" />
      {nodes.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="bx-n" cx={x} cy={y} r={4} />
      ))}
      <text className="bx-tx" x={20} y={76} textAnchor="middle">Build</text>
      <text className="bx-tx" x={120} y={12} textAnchor="middle">Test</text>
      <text className="bx-tx" x={220} y={76} textAnchor="middle">Learn</text>
      <text className="bx-tx" x={120} y={172} textAnchor="middle">Revise</text>
      <rect className="bx-n" x={92} y={48} width={56} height={80} rx={7} />
      <rect className="bx-fm" x={100} y={58} width={30} height={5} rx={2.5}>
        <animate attributeName="width" values={edit("30", "18")} keyTimes={editTimes} {...LOOP("8s")} />
      </rect>
      <rect className="bx-fm" x={100} y={70} width={40} height={4} rx={2}>
        <animate attributeName="width" values={edit("40", "28")} keyTimes={editTimes} {...LOOP("8s")} />
      </rect>
      <rect className="bx-s" x={100} y={82} width={40} height={18} rx={3} strokeDasharray="3 3">
        <animate attributeName="stroke-dasharray" calcMode="discrete" values="3 3;100 0;3 3" keyTimes="0;.78;.97" {...LOOP("8s")} />
      </rect>
      <rect className="bx-s" x={100} y={108} width={24} height={10} rx={5} />
      <circle className="bx-f" r={4}>
        <animateMotion {...LOOP("8s")}>
          <mpath href={`#${id}`} />
        </animateMotion>
      </circle>
    </svg>
  );
}

/* ---------- content ---------- */

type Cap = { t: string; d: string; c: string[]; art: ReactNode; wide?: boolean };

const CAPS: Cap[] = [
  {
    t: "Product Strategy",
    d: "Turning a fuzzy ambition into a sequenced plan. Workshops nobody dreads, a defensible wedge, and a roadmap honest about what it costs.",
    c: ["Discovery sprints", "Opportunity mapping", "Roadmap design", "North-star metrics"],
    art: <StrategyArt />,
    wide: true,
  },
  {
    t: "UX Architecture",
    d: "Structure before pixels. Information architecture and mental models that survive contact with edge cases, because that’s where users live.",
    c: ["IA & navigation", "User flows", "Content models", "Accessibility audits"],
    art: <UxArt />,
  },
  {
    t: "Interface Design",
    d: "High-craft screens with an opinion about hierarchy and restraint. Designed in the browser early, in grayscale until color is earned.",
    c: ["UI design", "Interaction states", "Motion specs", "Design QA"],
    art: <InterfaceArt />,
  },
  {
    t: "Design Systems",
    d: "Tokens, components and the hard part governance. Built to be boring, documented to be used, versioned to be trusted.",
    c: ["Token architecture", "Component libraries", "Guidelines", "Multi-platform sync"],
    art: <SystemsArt />,
  },
  {
    t: "Prototyping & Research",
    d: "Prototypes as arguments: coded or high-fidelity, tested with real users, revised without sentiment. Wrong in week two beats wrong at launch.",
    c: ["Figma", "Coded prototypes", "Usability testing", "MVP"],
    art: <PrototypeArt />,
  },
];

export default function Capabilities() {
  const root = useRef<HTMLDivElement>(null);

  // SMIL ignores prefers-reduced-motion, so freeze it here (CSS handles the rest).
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.current
      ?.querySelectorAll("svg")
      .forEach((svg) => svg.pauseAnimations?.());
  }, []);

  return (
    <section
      id="capabilities"
      style={{ paddingTop: 0 }}
      aria-labelledby="capabilities-heading"
    >
      <div className="wrap">
        <div className="shead io">
          <h2 id="capabilities-heading" className="heading">
            Capabilities
          </h2>
          <span className="subheading">Five disciplines</span>
        </div>
        <div className="bx" ref={root}>
          {CAPS.map((cap) => (
            <article key={cap.t} className={`bx-cell${cap.wide ? " bx-w" : ""}`}>
              {cap.art}
              <div>
                <h3>{cap.t}</h3>
                <p>{cap.d}</p>
                <ul>
                  {cap.c.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}