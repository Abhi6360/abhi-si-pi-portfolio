"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Check, Copy, Download,
  ExternalLink, FileDown, Github, Linkedin, Mail, Menu, Search, Volume2, VolumeX,
  SlidersHorizontal, X, Moon, Sun, Monitor,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile, toolGroups } from "@/data/profile";
import { motionTokens } from "@/lib/motion-tokens";
import { MotionOrchestrator, ScrollProgressIndicator } from "./MotionSystem";
import EngineeringCalculatorLab from "./labs/EngineeringCalculatorLab";
import ExpertiseSection from "./sections/ExpertiseSection";
import SignalLabSection from "./sections/SignalLabSection";
import ExperienceSection from "./sections/ExperienceSection";
import SelectedWorkSection from "./sections/SelectedWorkSection";
import ApproachSection from "./sections/ApproachSection";
import CredentialsSection from "./sections/CredentialsSection";

const navItems = [
  { label: "Profile", href: "#profile" },
  { label: "Expertise", href: "#expertise" },
  { label: "Signal Lab", href: "#signal-lab" },
  { label: "Engineering Lab", href: "#engineering-lab" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#selected-work" },
];


type ThemeMode = "dark" | "light" | "system";
type ResolvedTheme = "dark" | "light";

/**
 * One photographic master is used by the intro and homepage in every theme.
 * Theme changes affect the surrounding stage and CSS drop shadow only; the
 * portrait pixels, crop and colour treatment never switch between modes.
 */
const PORTRAIT_SRC = "/portrait/abhijith-portrait-master-v1-9-1.png";

function PortfolioPortrait({
  alt,
  sizes,
  className,
}: {
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      className={className}
      src={PORTRAIT_SRC}
      alt={alt}
      fill
      priority
      sizes={sizes}
    />
  );
}

const themeOptions: { value: ThemeMode; label: string; Icon: typeof Moon }[] = [
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "light", label: "Light", Icon: Sun },
  { value: "system", label: "System", Icon: Monitor },
];

function ThemeControl({
  mode,
  onChange,
  variant = "desktop",
}: {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  variant?: "desktop" | "mobile" | "intro";
}) {
  return (
    <div className={`theme-control theme-control--${variant}`} role="group" aria-label="Colour theme">
      {themeOptions.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          className={`theme-option${mode === value ? " is-active" : ""}`}
          aria-label={`Use ${label.toLowerCase()} theme`}
          aria-pressed={mode === value}
          title={`${label} theme`}
          onClick={() => onChange(value)}
        >
          <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function ContactDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const copyResetRef = useRef<number | null>(null);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>(".contact-drawer");
    const focusable = dialog ? Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')) : [];
    focusable[0]?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key === "Tab" && focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previousFocus?.focus(); };
  }, [open, onClose]);

  useEffect(() => () => {
    if (copyResetRef.current !== null) window.clearTimeout(copyResetRef.current);
  }, []);

  const copyEmail = async () => {
    if (copyResetRef.current !== null) window.clearTimeout(copyResetRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      // Do not launch a mail client from a copy action. Report the failure accessibly.
      setCopyStatus("error");
    }
    copyResetRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
      copyResetRef.current = null;
    }, 2600);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button className="drawer-backdrop" aria-label="Close contact panel" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="contact-drawer" role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={motionTokens.spring.drawer}>
            <div className="drawer-topline"><span className="eyebrow-mono">QUICK CONNECT / 01</span><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div>
            <div className="drawer-orb"><Mail size={25} /></div>
            <span className="section-kicker">LET'S START A CONVERSATION</span>
            <h2 id="contact-title">Have an engineering challenge?</h2>
            <p className="drawer-copy">For SI / PI analysis discussions, high-speed hardware opportunities or technical collaboration, reach out directly.</p>
            <div className="contact-address"><span className="eyebrow-mono">EMAIL ADDRESS</span><strong>{profile.email}</strong><button onClick={copyEmail} className="copy-button" aria-label="Copy email address">{copyStatus === "copied" ? <Check size={15} /> : <Copy size={15} />}{copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy unavailable" : "Copy email"}</button><span className="sr-only" role="status" aria-live="polite">{copyStatus === "copied" ? "Email address copied to clipboard." : copyStatus === "error" ? "Could not access the clipboard. Select the email address to copy it manually." : ""}</span></div>
            <a className="button button-primary drawer-action" href={`mailto:${profile.email}?subject=Engineering%20Portfolio%20Enquiry`}>Send an email <ArrowUpRight size={16} /></a>
            <a className="drawer-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn profile <ExternalLink size={14} /></a>
            <div className="drawer-foot"><span className="status-dot" />{profile.availability}</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function ToolsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const filters = ["All", ...toolGroups.map((group) => group.category)];
  const visibleGroups = useMemo(() => {
    const search = query.trim().toLowerCase();
    return toolGroups
      .filter((group) => filter === "All" || group.category === filter)
      .map((group) => {
        const categoryMatches = search.length > 0 && group.category.toLowerCase().includes(search);
        const items = group.items.filter((item) => categoryMatches || !search || `${item.name} ${item.kind} ${item.detail}`.toLowerCase().includes(search));
        return { ...group, items };
      })
      .filter((group) => group.items.length > 0);
  }, [filter, query]);
  const visibleCount = visibleGroups.reduce((count, group) => count + group.items.length, 0);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>(".tools-drawer");
    const focusable = dialog ? Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')) : [];
    focusable[0]?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key === "Tab" && focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previousFocus?.focus(); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button className="drawer-backdrop" aria-label="Close tools panel" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="tools-drawer" role="dialog" aria-modal="true" aria-labelledby="tools-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={motionTokens.spring.drawer}>
            <div className="drawer-topline"><span className="eyebrow-mono">TECHNICAL INDEX / 02</span><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div>
            <span className="section-kicker">TOOLS & WORKFLOWS</span>
            <h2 id="tools-title">Engineering toolkit</h2>
            <p className="drawer-copy">Browse the software, model formats, analysis methods, interfaces and specifications referenced across this portfolio.</p>
            <label className="tool-search"><Search size={16} /><input type="search" aria-label="Search engineering toolkit" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search software, models, methods…" /></label>
            <div className="filter-row" aria-label="Filter toolkit categories">
              {filters.map((item) => <button key={item} type="button" className={`filter-chip ${filter === item ? "active" : ""}`} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
            </div>
            <div className="tool-results-summary" aria-live="polite">{visibleCount} {visibleCount === 1 ? "entry" : "entries"} in {visibleGroups.length} {visibleGroups.length === 1 ? "category" : "categories"}</div>
            <div className="tool-results">
              {visibleGroups.map((group) => (
                <section className="tool-group" key={group.category} aria-label={group.category}>
                  <div className="tool-group-heading"><span className="eyebrow-mono">{group.category.toUpperCase()}</span><span>{group.items.length.toString().padStart(2, "0")}</span></div>
                  <div className="tool-entry-grid">
                    {group.items.map((item) => (
                      <article className="tool-entry" key={item.name}>
                        <div className="tool-entry-top"><strong>{item.name}</strong><span>{item.kind}</span></div>
                        <p>{item.detail}</p>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
              {visibleGroups.length === 0 && <p className="empty-state">No matching entries. Try a broader search or select All categories.</p>}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function IntroSequence({
  onFinish,
  onVoiceStart,
  themeMode,
  onThemeChange,
}: {
  onFinish: () => void;
  onVoiceStart: () => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}) {
  const reduceMotion = useReducedMotion();
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const introActionsRef = useRef<HTMLDivElement>(null);
  const [voiceAvailable, setVoiceAvailable] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const voiceScript = "I'm Abhijith G Mogaveer, a Signal Integrity and Power Integrity Engineer. I work with high-speed SERDES and PCB channels, power delivery networks, and board-level thermal analysis.";

  useEffect(() => {
    setVoiceAvailable(typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const playVoiceIntro = () => {
    if (!voiceAvailable || !("speechSynthesis" in window)) return;
    if (voicePlaying) {
      window.speechSynthesis.cancel();
      setVoicePlaying(false);
      onFinish();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(voiceScript);
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) => voice.lang.toLowerCase() === "en-in")
      ?? voices.find((voice) => voice.lang.toLowerCase().startsWith("en-gb"))
      ?? voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us"));
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.lang = preferredVoice?.lang ?? "en-IN";
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.onend = () => { setVoicePlaying(false); utteranceRef.current = null; onFinish(); };
    utterance.onerror = () => { setVoicePlaying(false); utteranceRef.current = null; onFinish(); };
    utteranceRef.current = utterance;
    setVoicePlaying(true);
    onVoiceStart();
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    skipButtonRef.current?.focus({ preventScroll: true });
    const keepFocusInIntro = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skipButtonRef.current?.click();
      } else if (event.key === "Tab") {
        const controls = introActionsRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
        if (!controls?.length) return;
        const currentIndex = Array.from(controls).indexOf(document.activeElement as HTMLButtonElement);
        const direction = event.shiftKey ? -1 : 1;
        const nextIndex = currentIndex < 0 ? controls.length - 1 : (currentIndex + direction + controls.length) % controls.length;
        event.preventDefault();
        controls[nextIndex]?.focus();
      }
    };
    window.addEventListener("keydown", keepFocusInIntro);
    return () => {
      window.removeEventListener("keydown", keepFocusInIntro);
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-name"
      aria-describedby="intro-description"
      initial={false}
      exit={{
        y: "-102%",
        transition: { duration: reduceMotion ? 0.12 : 0.88, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      <div className="intro-atmosphere" aria-hidden="true" />
      <div className="intro-grain" aria-hidden="true" />
      <div className="intro-topline">
        <div className="intro-brand">
          <span className="intro-brand-mark">AG</span>
          <span><strong>ABHIJITH G MOGAVEER</strong><small>ENGINEERING PORTFOLIO / 2026</small></span>
        </div>
        <div className="intro-actions" ref={introActionsRef}>
          <ThemeControl mode={themeMode} onChange={onThemeChange} variant="intro" />
          {voiceAvailable && <button type="button" className="intro-voice" onClick={playVoiceIntro} aria-pressed={voicePlaying}>{voicePlaying ? <VolumeX size={13} /> : <Volume2 size={13} />}{voicePlaying ? "STOP VOICE" : "PLAY VOICE"}</button>}
          <button ref={skipButtonRef} className="intro-skip" onClick={() => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); onFinish(); }}>SKIP INTRO <ArrowUpRight size={13} /></button>
        </div>
      </div>

      <div className="intro-stage">
        <svg className="intro-backdrop-word" viewBox="0 0 1600 360" preserveAspectRatio="none" aria-hidden="true">
          <text className="portfolio-backdrop-glyph" x="0" y="336" textLength="1560" lengthAdjust="spacingAndGlyphs">PORTFOLIO<tspan className="portfolio-backdrop-period">.</tspan></text>
        </svg>
        <div className="intro-portrait">
          <PortfolioPortrait alt="Abhijith G Mogaveer" sizes="(max-width: 700px) 88vw, 58vw" />
        </div>

        <div className="intro-copy">
          <span className="intro-overline">HELLO, I&apos;M</span>
          <div className="intro-wordmark" id="intro-name">
            <span className="intro-name-first"><span>ABHIJITH G</span></span>
            <span className="intro-wordmark-blue intro-name-second"><span>MOGAVEER.</span></span>
          </div>
          <div className="intro-rule" />
          <p className="intro-domain-line" id="intro-description">SIGNAL INTEGRITY <i>/</i> POWER INTEGRITY <i>/</i> THERMAL ANALYSIS</p>
          <small className="intro-tagline">SERDES · PCIe · USB · ETHERNET · DDR / PDN / PCB THERMAL</small>
        </div>

        <div className="intro-data-tag intro-data-tag--serdes" aria-hidden="true"><i /> <span><b>SERDES</b><small>HIGH-SPEED CHANNELS</small></span></div>
        <div className="intro-data-tag intro-data-tag--sparams" aria-hidden="true"><i /> <span><b>S-PARAMETERS</b><small>FREQUENCY DOMAIN</small></span></div>
        <div className="intro-data-tag intro-data-tag--thermal" aria-hidden="true"><i /> <span><b>POWER / THERMAL</b><small>RELIABILITY STUDIES</small></span></div>
        <div className="intro-portrait-label">BENGALURU / INDIA <i /> AVAILABLE FOR ENGINEERING CONVERSATIONS</div>
        <div className="intro-scene-index" aria-hidden="true">01 <span>IDENTITY</span> — 02 <span>ENGINEERING</span></div>
      </div>

      <div className="intro-bottomline">
        <div className="intro-steps"><span className="intro-step-signal">01 / SIGNAL</span><i /><span className="intro-step-power">02 / POWER</span><i /><span className="intro-step-thermal">03 / THERMAL</span></div>
        <div className="intro-load"><span>INTRO SEQUENCE / 05.4 SEC</span><div><i /></div></div>
        <span className="intro-index">SYSTEM READY / <b>AGM—01</b></span>
      </div>
      <div className="intro-scanline" aria-hidden="true" />
      <div className="intro-transition-flare" aria-hidden="true" />
    </motion.div>
  );
}

function Header({
  onContact,
  onTools,
  themeMode,
  onThemeChange,
}: {
  onContact: () => void;
  onTools: () => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const [isScrolled, setIsScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let frame = 0;
    const updateNavigation = () => {
      frame = 0;
      const activationLine = window.scrollY + Math.min(window.innerHeight * 0.34, 240);
      let nextSection = navItems[0].href.slice(1);

      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top + window.scrollY <= activationLine) {
          nextSection = item.href.slice(1);
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        nextSection = navItems[navItems.length - 1].href.slice(1);
      }

      setActiveSection((current) => current === nextSection ? current : nextSection);
      setIsScrolled(window.scrollY > 8);
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateNavigation);
    };

    updateNavigation();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#profile" onClick={closeMenu} aria-label="Abhijith G Mogaveer — home">
        <span className="brand-symbol"><Activity size={19} strokeWidth={1.8} /></span>
        <span><strong>ABHIJITH G MOGAVEER</strong><small>SI / PI / THERMAL ENGINEERING</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => {
          const sectionId = item.href.slice(1);
          const active = activeSection === sectionId;
          return <a key={item.href} href={item.href} className={active ? "active" : undefined} aria-current={active ? "location" : undefined}>{item.label}{active && <motion.span className="nav-active-indicator" layoutId="primary-navigation-indicator" transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.editorial }} />}</a>;
        })}
        <button className="nav-tool-button" onClick={onTools} aria-haspopup="dialog">Tools <SlidersHorizontal size={13} /></button>
      </nav>
      <div className="header-actions">
        <ThemeControl mode={themeMode} onChange={onThemeChange} />
        <button className="button button-outline header-connect" onClick={onContact} aria-haspopup="dialog">Let&apos;s connect <ArrowUpRight size={14} /></button>
        <button className="icon-button mobile-menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-primary-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-primary-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.editorial }}
          >
            {navItems.map((item) => {
              const sectionId = item.href.slice(1);
              const active = activeSection === sectionId;
              return <a key={item.href} href={item.href} onClick={closeMenu} className={active ? "active" : undefined} aria-current={active ? "location" : undefined}>{item.label}<ArrowUpRight size={14} /></a>;
            })}
            <button onClick={() => { closeMenu(); onTools(); }} aria-haspopup="dialog">Tools & workflows <SlidersHorizontal size={14} /></button>
            <button onClick={() => { closeMenu(); onContact(); }} aria-haspopup="dialog">Let&apos;s connect <ArrowUpRight size={14} /></button>
            <div className="mobile-theme-row">
              <span className="eyebrow-mono">APPEARANCE</span>
              <ThemeControl mode={themeMode} onChange={onThemeChange} variant="mobile" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section page-shell" id="profile" aria-labelledby="hero-title">
      <svg className="hero-backdrop-type" viewBox="0 0 1600 360" preserveAspectRatio="none" aria-hidden="true">
        <text className="portfolio-backdrop-glyph" x="0" y="336" textLength="1560" lengthAdjust="spacingAndGlyphs">PORTFOLIO<tspan className="portfolio-backdrop-period">.</tspan></text>
      </svg>
      <div className="hero-background-mark" aria-hidden="true">AGM / ENGINEERING PROFILE / 001</div>
      <div className="hero-copy" data-motion-reveal="hero-copy">
        <div className="hero-kicker"><span className="status-dot" /> BENGALURU, INDIA <span className="kicker-divider">/</span> OPEN TO CONNECT</div>
        <p className="hero-intro">HELLO, I&apos;M</p>
        <h1 id="hero-title"><span className="hero-name-white">ABHIJITH G</span><span className="hero-name-blue">MOGAVEER<span className="hero-name-period">.</span></span></h1>
        <div className="hero-role"><span /> SIGNAL INTEGRITY / POWER INTEGRITY / THERMAL ANALYSIS</div>
        <p className="hero-description">I analyse high-speed electronic systems across SERDES signal behaviour, power delivery and thermal performance — turning complex electrical behaviour into clear engineering decisions.</p>
        <div className="hero-actions" data-motion-stagger>
          <a data-motion-item className="button button-primary" href="#selected-work">Explore case studies <ArrowUpRight size={15} /></a>
          <a data-motion-item className="button button-quiet" href="#signal-lab"><Activity size={15} /> Enter Signal Lab</a>
          <a data-motion-item className="button button-quiet resume-button" href={profile.resumeUrl} download><Download size={15} /> Download resume</a>
        </div>
        <div className="hero-stats" data-motion-stagger aria-label="Professional overview">
          <div data-motion-item><strong>~3 <span>YRS</span></strong><span>ENGINEERING EXPERIENCE</span></div>
          <div data-motion-item><strong>03</strong><span>CORE DOMAINS</span></div>
          <div data-motion-item><strong>SI / PI / TA</strong><span>ANALYSIS FOCUS</span></div>
        </div>
      </div>
      <div className="hero-visual" data-motion-reveal="hero-visual" aria-label="Portrait and engineering identity visual">
        <svg className="hero-signal-overlay" viewBox="0 0 800 620" preserveAspectRatio="none" aria-hidden="true">
          <path className="hero-signal-trace" d="M18 172 H164 C190 172 194 146 220 146 H310 C338 146 338 202 366 202 H475 C505 202 507 126 538 126 H782" />
          <path className="hero-signal-trace hero-signal-trace--secondary" d="M0 414 H126 C151 414 157 438 183 438 H286 C317 438 322 386 352 386 H478 C508 386 516 458 547 458 H800" />
          <circle className="hero-signal-node" cx="366" cy="202" r="4" />
          <circle className="hero-signal-node hero-signal-node--secondary" cx="478" cy="386" r="3.5" />
        </svg>
        <div className="hero-portrait-index"><span>FIG. 01</span><i /> ENGINEERING PROFILE</div>
        <div className="hero-side-note">DESIGN WITH INTENT / ANALYSE WITH EVIDENCE</div>
        <div className="portrait-frame">
          <PortfolioPortrait className="portrait-image" alt="Portrait of Abhijith G Mogaveer" sizes="(max-width: 900px) 90vw, 58vw" />
        </div>
        <div className="hero-float-tag hero-float-tag--one"><span className="float-dot float-dot-cyan" /><span><b>SERDES</b><small>HIGH-SPEED CHANNELS</small></span></div>
        <div className="hero-float-tag hero-float-tag--two"><span className="float-dot float-dot-accent" /><span><b>S-PARAMETERS</b><small>FREQUENCY DOMAIN</small></span></div>
        <div className="hero-float-tag hero-float-tag--three"><span className="float-dot float-dot-muted" /><span><b>POWER / THERMAL</b><small>RELIABILITY STUDIES</small></span></div>
        <div className="portrait-caption"><span className="portrait-caption-line" /><span><strong>ABHIJITH G MOGAVEER</strong><small>SI / PI / THERMAL ENGINEERING</small></span></div>
      </div>
      <div className="hero-bottom-note"><span>01 — 05 / PROFESSIONAL PROFILE</span><span>HIGH-SPEED HARDWARE / SYSTEM-LEVEL THINKING</span><a href="#expertise">SCROLL TO EXPLORE <ArrowDownRight size={12} /></a></div>
    </section>
  );
}

function Footer({ onContact, onTools }: { onContact: () => void; onTools: () => void }) {
  return (
    <footer className="site-footer page-shell" id="contact" data-motion-reveal>
      <div className="footer-main"><div><span className="section-kicker">LET&apos;S CONNECT</span><h2>Engineering clarity.<br /><span>One conversation at a time.</span></h2><p>For signal integrity, power integrity, thermal analysis discussions and high-speed hardware opportunities, get in touch.</p><button className="button button-primary" onClick={onContact}>Start a conversation <ArrowUpRight size={15} /></button></div>
        <div className="footer-links"><a href={`mailto:${profile.email}`}><Mail size={15} /> Email <ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ExternalLink size={13} /></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ExternalLink size={13} /></a><button onClick={onTools}><SlidersHorizontal size={15} /> Technical toolkit <ArrowUpRight size={13} /></button><a href={profile.resumeUrl} download><FileDown size={15} /> Download resume <Download size={13} /></a></div>
      </div>
      <div className="footer-bottom"><a className="footer-brand" href="#profile"><span className="brand-symbol"><Activity size={16} /></span><span><strong>ABHIJITH G MOGAVEER</strong><small>SI / PI / THERMAL ENGINEERING</small></span></a><span>DESIGNED WITH INTENT / BUILT ON EVIDENCE</span><a href="#profile">BACK TO TOP ↑</a></div>
    </footer>
  );
}

export default function PortfolioExperience() {
  const [contactOpen, setContactOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [introExitComplete, setIntroExitComplete] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("dark");
  const [themeReady, setThemeReady] = useState(false);
  const introTimerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("agm-portfolio-theme");
      if (stored === "dark" || stored === "light" || stored === "system") {
        setThemeMode(stored);
      }
    } catch {
      // Use default if localStorage is unavailable
    }
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;

    const root = document.documentElement;
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const resolvedTheme = themeMode === "system"
        ? (systemPreference.matches ? "dark" : "light")
        : themeMode;
      setResolvedTheme(resolvedTheme);
      root.dataset.theme = resolvedTheme;
      root.dataset.themeMode = themeMode;
      root.style.colorScheme = resolvedTheme;
      const themeColour = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      themeColour?.setAttribute("content", resolvedTheme === "dark" ? "#070708" : "#f5f3ef");
    };

    applyTheme();
    if (themeMode !== "system") return;

    systemPreference.addEventListener("change", applyTheme);
    return () => systemPreference.removeEventListener("change", applyTheme);
  }, [themeMode, themeReady]);

  const changeTheme = (nextMode: ThemeMode) => {
    setThemeMode(nextMode);
    try {
      window.localStorage.setItem("agm-portfolio-theme", nextMode);
    } catch {
      // Theme changes still apply for the current page when storage is blocked.
    }
  };

  useEffect(() => {
    // A full page load always starts the intro. Finishing or skipping only
    // dismisses this mounted instance; no session/local storage suppresses
    // the next browser refresh.
    if (reduceMotion) {
      setIntroVisible(false);
      setIntroExitComplete(true);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    introTimerRef.current = window.setTimeout(() => {
      introTimerRef.current = null;
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      setIntroVisible(false);
      setIntroExitComplete(true);
      const cleanUrl = new URL(window.location.href);
      if (cleanUrl.searchParams.has("intro")) {
        cleanUrl.searchParams.delete("intro");
        window.history.replaceState({}, "", cleanUrl.toString());
      }
    }, 5400);

    return () => {
      if (introTimerRef.current !== null) window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
      document.body.style.overflow = "";
    };
  }, [reduceMotion]);

  const pauseIntroForVoice = () => {
    if (introTimerRef.current !== null) window.clearTimeout(introTimerRef.current);
    introTimerRef.current = null;
  };

  const finishIntro = () => {
    if (introTimerRef.current !== null) window.clearTimeout(introTimerRef.current);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    introTimerRef.current = null;
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    setIntroVisible(false);
    setIntroExitComplete(true);
    const cleanUrl = new URL(window.location.href);
    if (cleanUrl.searchParams.has("intro")) {
      cleanUrl.searchParams.delete("intro");
      window.history.replaceState({}, "", cleanUrl.toString());
    }
  };

  return (
    <>
      <MotionOrchestrator enabled={!introVisible && introExitComplete} />
      <ScrollProgressIndicator />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header onContact={() => setContactOpen(true)} onTools={() => setToolsOpen(true)} themeMode={themeMode} onThemeChange={changeTheme} />
      <main id="main-content" tabIndex={-1} aria-label="Engineering portfolio content">
        <Hero />
        <div className="hero-transition" />
        <ExpertiseSection />
        <SignalLabSection />
        <EngineeringCalculatorLab />
        <ExperienceSection />
        <SelectedWorkSection />
        <ApproachSection />
        <CredentialsSection />
      </main>
      <Footer onContact={() => setContactOpen(true)} onTools={() => setToolsOpen(true)} />
      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
      <ToolsDrawer open={toolsOpen} onClose={() => setToolsOpen(false)} />
      <AnimatePresence onExitComplete={() => setIntroExitComplete(true)}>{introVisible && <IntroSequence key="portfolio-intro" onFinish={finishIntro} onVoiceStart={pauseIntroForVoice} themeMode={themeMode} onThemeChange={changeTheme} />}</AnimatePresence>
    </>
  );
}
