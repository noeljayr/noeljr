"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, act } from "react";

const PROJECTS = [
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
    highlight: {
      type: "video",
      src: "/projects/timvane/cover-vid.mp4",
    },
    images: [
      "/projects/timvane/1.png",
      "/projects/timvane/2.png",
      "/projects/timvane/3.png",
      "/projects/timvane/4.png",
    ],
    link: "https://timvane.noeljr.com/",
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
    highlight: {
      type: "image",
      src: "/projects/kin/kin-cover.png",
    },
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
    highlight: {
      type: "image",
      src: "/projects/erp/erp-cover.png",
    },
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
    summary:
      "An e-commerce platform connecting Malawian farmers directly to buyers, bridging the gap between local agriculture and household demand through structured logistics.",
    body: [
      "Lehazin addresses distribution friction in Malawi's agricultural supply chain. Farmers lack direct market access; households and restaurants lack reliable sourcing for local produce. The platform intermediates: farmers list inventory, buyers order by category (raw or processed), and fulfillment runs through a hub model that maintains cold chain integrity.",
      "The system handles three buyer segments households, restaurants, and bulk business orders with pricing and delivery SLA differentiated by volume. Built on a transactional model with supplier onboarding, inventory sync, and multi-channel payment integration. Revenue model combines transaction fees and premium supplier placement.",
    ],
    metrics: [
      ["+1K", "Sales"],
      ["MWK 250K", "Revenue"],
      ["+200", "Customers"],
    ],
    category: "mobile",
    highlight: {
      type: "image",
      src: "/projects/lehazin/cover.png",
    },
    images: ["/projects/lehazin/1.png", "/projects/lehazin/2.png"],
    link: "https://www.lehazin.com/",
  },
  {
    id: "goldilocks",
    title: "Goldilocks",
    sector: "Education",
    year: "2025",
    meta: "Website · Design · Accessibility",
    role: "Web Designer",
    period: "2025 · 3 Weeks",
    team: "Solo",
    scope: "Landing page design",
    summary:
      "A youth-led social enterprise building affordable assistive learning technologies for visually impaired students in Malawi where imported solutions cost more than families earn annually.",

    category: "mobile",
    highlight: {
      type: "image",
      src: "/projects/goldilocks/cover.png",
    },
    images: ["/projects/goldilocks/1.png", "/projects/goldilocks/2.png"],
  },
  {
    id: "random",
    title: "Random Screens",
    sector: "All",
    year: "2025",
    meta: "Website · Design · Accessibility",
    role: "Web Designer",
    period: "2025 · 3 Weeks",
    team: "Solo",
    category: "mobile",
    highlight: {
      type: "video",
      src: "/projects/random/cover-vid.mp4",
    },
    images: [
      "/projects/random/1.png",
      "/projects/random/2.png",
      "/projects/random/3.png",
    ],
  },
];

export default function Work() {
  const [active, setActive] = useState(PROJECTS[0]);
  const router = useRouter();
  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="wrap">
        <div className="shead io gap-6">
          <h2 id="work-heading" className="heading">
            Works
          </h2>
          <span className="subheading">Some of my best projects</span>
        </div>
        <div className="flex gap-4 flex-wrap" role="list">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              role="button"
              className={`flex items-center justify-center gap-2 ${project.id === active.id ? "ml-0.5! [color:var(--bg)]!  bg-(--ink) p-2! px-4! rounded-full" : ""} cursor-pointer`}
            >
              <span
                onClick={() => setActive(project)}
                key={project.id}
                className={`${active.id == project.id ? "opacity-100" : "opacity-50"} ease`}
                style={{ transitionDelay: `${i * 0.06}s` }}
                aria-label={`Open case study: ${project.title}`}
              >
                <span>{project.title}</span>
              </span>
              {active.id == project.id && project.link && (
                <a
                  target="_blank"
                  href={project.link}
                  className="pl-2! h-[70%] flex items-center justify-center border-l border-l-(--bg)/50 text-[12px] gap-1"
                >
                  Visit site
                  <i className="ti ti-arrow-up-right"></i>
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="w-full relative">
          <div className="w-full grid grid-flow-col gap-2 relative overflow-x-auto pt-4! rounded-lg no-scrollbar">
            <div
              className={`aspect-square w-150 max-sm:w-[85vw] border border-(--hair) flex relative rounded-lg overflow-hidden  items-center justify-center bg-[#E9E7E8]`}
            >
              {active.highlight.type == "image" ? (
                <img
                  src={active.highlight.src}
                  className={` ${active.id == "erp" ? "w-full scale-[1.7] h-auto" : "w-full h-full"}  absolute object-cover`}
                />
              ) : (
                <video
                  className={`w-auto  ${active.id == "random" ? "h-full" : "h-[90%]"} rounded-3xl absolute object-cover`}
                  src={active.highlight.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                ></video>
              )}
            </div>
            {active.images.map((i) => (
              <div
                key={i}
                className="aspect-square w-150 max-sm:w-[85vw] border border-(--hair) flex relative rounded-lg overflow-hidden  items-center justify-center bg-[#E9E7E8]"
              >
                <img
                  src={i}
                  className="w-full h-full object-cover rounded-lg absolute"
                  alt=""
                />
              </div>
            ))}
          </div>

          {/* Left fade overlay */}
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-(--bg) to-transparent pointer-events-none z-2" />

          {/* Right fade overlay */}
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-(--bg) to-transparent pointer-events-none z-2" />
        </div>

        <div className="work-foot mono">{active.meta}</div>
      </div>
    </section>
  );
}

export { PROJECTS };
