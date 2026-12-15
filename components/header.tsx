"use client";

import { useEffect, useRef, useState } from "react";
import { brand, navigation } from "../data/brand";

export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  return (
    <header className="site-header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <a className="wordmark" href="#top" lang="en" onClick={() => setOpen(false)}>{brand.name}<span aria-hidden="true">.</span></a>
        <button ref={button} className="nav-toggle md:hidden" type="button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setOpen((previous) => !previous)}>
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <nav id="site-nav" aria-label="주 메뉴" className={open ? "site-nav is-open" : "site-nav"}>
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} lang="en" onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

