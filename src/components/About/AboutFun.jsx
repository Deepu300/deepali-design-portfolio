"use client";

import { useEffect, useRef } from "react";
import { ABOUT_HTML, initAbout } from "./aboutPage";
import "./about.css";

export default function AboutFun() {
  const ref = useRef(null);
  useEffect(() => (ref.current ? initAbout(ref.current) : undefined), []);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: ABOUT_HTML }} />;
}
