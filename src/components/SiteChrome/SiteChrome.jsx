"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import "./chrome.css";
import { FOOTER_HTML, initFunFooter } from "../FunFooter/funFooter";
import "../FunFooter/fun-footer.css";
import { bindNavFx, resumeWipe } from "../NavFx/navFx";

export const RESUME_URL = "https://drive.google.com/file/d/1HYdBx19D3dtI-s927BtNuoEf9ACDUmiX/view";

// The little blue character from the home page; its eyes follow the cursor.
function Blob() {
  const ref = useRef(null);
  useEffect(() => {
    const pupils = ref.current ? [...ref.current.querySelectorAll(".pu")] : [];
    const move = (e) => pupils.forEach((p) => {
      const b = p.ownerSVGElement.getBoundingClientRect();
      const a = Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2));
      p.setAttribute("transform", `translate(${(Math.cos(a) * 2.4).toFixed(2)} ${(Math.sin(a) * 2.4).toFixed(2)})`);
    });
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <span className="v18-blob" aria-hidden="true">
      <svg ref={ref} viewBox="0 0 40 40">
        <path d="M20 4c9 0 15 6 15 14 0 6-4 10-8 12v5a3.5 3.5 0 0 1-7 0v-3h-1v3a3.5 3.5 0 0 1-7 0v-5c-4-2-8-6-8-12C4 10 11 4 20 4Z" fill="#6F8FE0" />
        <circle cx="14.5" cy="16" r="5" fill="#fff" /><circle cx="25.5" cy="16" r="5" fill="#fff" />
        <circle className="pu" cx="14.5" cy="16" r="2.3" fill="#111" /><circle className="pu" cx="25.5" cy="16" r="2.3" fill="#111" />
      </svg>
    </span>
  );
}

const NAV = [
  { href: "/#work", label: "Work", fx: "#6F8FE0", match: "/work" },
  { href: "/play", label: "Play", fx: "#F6B8E8", match: "/play", hideSm: true },
  { href: "/about", label: "About", fx: "#C5CEF8", match: "/about" },
];

export function SiteNav() {
  const pathname = usePathname() || "";
  const router = useRouter();
  const ref = useRef(null);
  const cur = (p) => (pathname.startsWith(p) ? "page" : undefined);
  useEffect(() => bindNavFx(ref.current, {
    navigate: (href) => router.push(href),
    blob: () => ref.current && ref.current.querySelector(".v18-blob svg"),
    onSamePage: (href) => href === window.location.pathname,
  }), [router]);
  useEffect(() => { resumeWipe(); }, [pathname]);
  return (
    <header className="v18-nav" ref={ref}>
      <div className="v18-nav__in">
        <Link className="v18-brand" href="/" onClick={() => { try { sessionStorage.setItem("nh-skip", "1"); } catch (e) {} }}>
          <span className="v18-logo">Dee</span>
          <Blob />
          <span className="v18-role">Product + Interaction Designer</span>
        </Link>
        <ul className="v18-links">
          {NAV.map((n) => (
            <li key={n.href} className={n.hideSm ? "v18-hide-sm" : undefined}>
              <Link href={n.href} data-fx={n.fx} aria-current={cur(n.match)} aria-label={n.label}>
                {[...n.label].map((ch, i) => (
                  <span key={i} className="nfx-l" aria-hidden="true" style={{ transitionDelay: `${i * 25}ms` }}>{ch}</span>
                ))}
              </Link>
            </li>
          ))}
          <li><a className="v18-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a></li>
        </ul>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const ref = useRef(null);
  const pathname = usePathname() || "";
  useEffect(() => (ref.current ? initFunFooter(ref.current) : undefined), []);
  // The About page gets the dark navy footer.
  return <div ref={ref} className={pathname.startsWith("/about") ? "ff-dark" : undefined} dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />;
}
