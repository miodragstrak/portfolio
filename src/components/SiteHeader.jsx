import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { actions, navigation, profile } from "../data/profile";

const wideMenu = window.matchMedia("(min-width: 860px)");

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M3 3h10v10" />
    </svg>
  );
}

export function TalkLink({ current }) {
  return (
    <a className="talk-link" href={`#${actions.talk.id}`} aria-current={current}>
      {actions.talk.label}
      <Arrow />
    </a>
  );
}

function useCurrentSection(header) {
  const [current, setCurrent] = useState("top");

  useLayoutEffect(() => {
    const bar = header.current;
    const root = document.documentElement;
    // Native fragments can move keyboard focus as well as scroll position.
    const sections = [...document.querySelectorAll("main section[id]")];
    sections.forEach((section) => { section.tabIndex = -1; });
    let landing;

    function update() {
      const line = bar.offsetHeight + 16;
      const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 1;
      const active = sections.findLast((section) => section.getBoundingClientRect().top <= line);
      // On tall screens multiple fragments can share the last scroll position.
      if (!atEnd) landing = null;
      setCurrent(atEnd ? (landing ?? sections.at(-1)).id : active?.id ?? "top");
    }

    function land() {
      const target = sections.find((section) => section.id === location.hash.slice(1));
      if (!target) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
      landing = target;
      update();
    }

    function reselect(event) {
      // Activating the current fragment again does not fire hashchange.
      if (event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="#"]');
      if (link?.href === location.href) land();
    }

    function revealFocus({ target }) {
      if (!target.matches("main :is(a, button):focus-visible")) return;
      const rect = target.getBoundingClientRect();
      if (rect.top < bar.offsetHeight + 6 || rect.bottom > window.innerHeight - 6) {
        target.scrollIntoView({ block: "center" });
      }
    }

    function measure() {
      root.style.setProperty("--header-height", `${bar.offsetHeight}px`);
      update();
    }

    measure();
    // The browser may try the initial fragment before React mounts the page.
    const initialHash = location.hash;
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted && initialHash === location.hash) land();
    });
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(document.querySelector("main"));
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", land);
    document.addEventListener("click", reselect);
    document.addEventListener("focusin", revealFocus);
    return () => {
      mounted = false;
      observer.disconnect();
      root.style.removeProperty("--header-height");
      sections.forEach((section) => section.removeAttribute("tabindex"));
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", land);
      document.removeEventListener("click", reselect);
      document.removeEventListener("focusin", revealFocus);
    };
  }, [header]);

  return (id) => current === id ? "location" : undefined;
}

export function SiteHeader() {
  const header = useRef(null);
  const trigger = useRef(null);
  const [wide, setWide] = useState(wideMenu.matches);
  const [open, setOpen] = useState(false);
  const marker = useCurrentSection(header);

  function dismissMenu() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    function changeLayout(event) {
      if (header.current.contains(document.activeElement)) {
        header.current.querySelector(".brand").focus({ preventScroll: true });
      }
      setWide(event.matches);
      setOpen(false);
    }

    wideMenu.addEventListener("change", changeLayout);
    return () => wideMenu.removeEventListener("change", changeLayout);
  }, []);

  useEffect(() => {
    if (!open) return;

    function outside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") dismissMenu();
    }

    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const talk = <TalkLink current={marker(actions.talk.id)} />;

  return (
    <header ref={header} className="site-header">
      {open && <div className="menu-backdrop" aria-hidden="true" onClick={dismissMenu} />}
      <nav
        className="header-inner"
        aria-label="Primary"
        onClick={(event) => {
          if (event.target.closest("a")) setOpen(false);
        }}
      >
        <a className="brand" href="#top" aria-current={wide ? marker("top") : undefined}>
          <img src={`${import.meta.env.BASE_URL}ms-zamah.svg`} alt="" width="60" height="37" />
          {profile.name}
        </a>
        {!wide && talk}
        {!wide && (
          <button
            ref={trigger}
            type="button"
            className="menu-toggle"
            aria-controls="navigation-links"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={open ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        )}
        <div id="navigation-links" className="nav-links" hidden={!wide && !open}>
          {!wide && <a href="#top" aria-current={marker("top")}>Home</a>}
          {navigation.map(({ id, label, compactLabel }) => (
            <a key={id} href={`#${id}`} aria-current={marker(id)}>
              {wide ? label : compactLabel ?? label}
              {!wide && <Arrow />}
            </a>
          ))}
        </div>
        {wide && talk}
      </nav>
    </header>
  );
}
