"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import MARKUP from "./markup";
import { initNewHome } from "./initNewHome";
import { FOOTER_HTML, initFunFooter } from "../FunFooter/funFooter";
import "../FunFooter/fun-footer.css";
import { soraFont, interTightFont, plexMonoFont } from "@/utils/fonts";
import "./new-home.css";
import { bindNavFx, resumeWipe } from "../NavFx/navFx";

// The new home page: opener → intro → work. Markup is static; behaviour lives in initNewHome.
export default function NewHome() {
  const ref = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    document.documentElement.classList.add("nh-active");
    const navigate = (href) => {
      if (href.endsWith(".html") || href.startsWith("http")) window.location.href = href;
      else router.push(href);
    };
    const cleanup = initNewHome({ root, navigate });
    const cleanupFooter = initFunFooter(root);
    const cleanupNav = bindNavFx(root.querySelector("header.nav"), {
      navigate,
      blob: () => root.querySelector("#navBlobInner svg"),
      onSamePage: (href) => {
        if (!href.startsWith("#")) return false;
        const t = root.querySelector(href);
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
        return true;
      },
    });
    resumeWipe();
    return () => {
      cleanupNav?.();
      cleanup?.();
      cleanupFooter?.();
      document.documentElement.classList.remove("nh-active");
      document.documentElement.style.overflow = "";
    };
  }, [router]);

  return (
    <div
      ref={ref}
      className={`nh ${soraFont.variable} ${interTightFont.variable} ${plexMonoFont.variable}`}
      dangerouslySetInnerHTML={{ __html: MARKUP.replace("<!--FOOTER-->", FOOTER_HTML) }}
    />
  );
}
