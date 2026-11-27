"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import "./chrome.css";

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

export function SiteNav() {
  const pathname = usePathname() || "";
  const cur = (p) => (pathname.startsWith(p) ? "page" : undefined);
  return (
    <header className="v18-nav">
      <div className="v18-nav__in">
        <Link className="v18-brand" href="/">
          <span className="v18-logo">Dee</span>
          <Blob />
          <span className="v18-role">Product + Interaction Designer</span>
        </Link>
        <ul className="v18-links">
          <li><Link href="/#work" aria-current={cur("/work")}>Work</Link></li>
          <li className="v18-hide-sm"><Link href="/play" aria-current={cur("/play")}>Play</Link></li>
          <li><Link href="/about" aria-current={cur("/about")}>About</Link></li>
          <li><a className="v18-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a></li>
        </ul>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="footer" className="v18-foot">
      <div className="v18-foot__in">
        <span>Designed &amp; built by Deepali Babuta</span>
        <nav aria-label="Social">
          <a href="https://www.linkedin.com/in/deepali-babuta-33165920a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:deepalibabuta@gmail.com">deepalibabuta@gmail.com</a>
          <a href="https://github.com/Deepu300" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.behance.net/deepalibabuta" target="_blank" rel="noopener noreferrer">Behance</a>
        </nav>
      </div>
    </footer>
  );
}
