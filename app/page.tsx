'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Database,
  Layers,
  CheckCircle2,
  FileText,
  Code2,
  Globe,
  Terminal,
  Play,
  Image as ImageIcon,
  Monitor,
  X,
  ShoppingCart,
  Package,
  Users,
  Key,
  Banknote,
  Sun,
  Moon,
  Phone,
  Workflow,
  Bot,
  Languages,
  BarChart3,
  Award,
  Briefcase,
  MapPin,
  Calendar,
} from 'lucide-react';
import { translations, type Lang } from './translations';

interface VideoDemoState {
  title: string;
  subtitle: string;
  src: string;
  workflow: string;
}

interface DashboardPreviewState {
  title: string;
  src: string;
  description: string;
}

export default function PortfolioPage() {
  const [selectedRolePreview, setSelectedRolePreview] = useState<
    'ADMIN' | 'FINANCE' | 'WAREHOUSE' | 'PURCHASING' | 'SALES'
  >('ADMIN');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [activeMediaModal, setActiveMediaModal] = useState<
    'NONE' | 'SCREENSHOTS' | 'ARCHITECTURE'
  >('NONE');
  const [activeVideoDemo, setActiveVideoDemo] = useState<VideoDemoState | null>(
    null
  );
  const [activeDashboardPreview, setActiveDashboardPreview] =
    useState<DashboardPreviewState | null>(null);
  const [selectedScreenshotIndex, setSelectedScreenshotIndex] = useState(0);
  const [selectedNexoraIndex, setSelectedNexoraIndex] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }

    const savedLang = localStorage.getItem('lang') as Lang | null;
    if (savedLang === 'en' || savedLang === 'ar') {
      setLang(savedLang);
      document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = savedLang;
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  const toggleLang = () => {
    const nextLang: Lang = lang === 'en' ? 'ar' : 'en';
    setLang(nextLang);
    localStorage.setItem('lang', nextLang);
    document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = nextLang;
  };

  const t = translations[lang];
  const isRtl = lang === 'ar';
  const zaadScreenshots = t.zaad.screenshots;

  const skillCategoryIcon = (key: string) => {
    switch (key) {
      case 'frontend':
        return {
          icon: <Monitor className="w-5 h-5" />,
          wrapper:
            'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300',
        };
      case 'databases':
        return {
          icon: <Database className="w-5 h-5" />,
          wrapper:
            'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300',
        };
      case 'enterprise':
        return {
          icon: <Layers className="w-5 h-5" />,
          wrapper:
            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300',
        };
      default:
        return {
          icon: <Code2 className="w-5 h-5" />,
          wrapper:
            'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300',
        };
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 dark:bg-[#0a0f1d] text-slate-900 dark:text-slate-100 font-sans selection:bg-sky-500 selection:text-white transition-colors duration-300"
    >
      {/* 🌟 Modern Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-8 py-3 flex items-center justify-between gap-2 shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-sky-600 via-indigo-600 to-purple-600 flex items-center justify-center font-black text-white text-sm sm:text-base shadow-md shadow-sky-500/20 shrink-0">
            GQ
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs sm:text-sm font-black tracking-tight text-slate-900 dark:text-white truncate">
                {t.brand.name}
              </span>
              <span className="hidden xs:inline-block text-[9px] sm:text-[10px] bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 px-1.5 sm:px-2 py-0.5 rounded-full font-bold border border-sky-200 dark:border-sky-800 whitespace-nowrap">
                {t.brand.badge}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 truncate hidden sm:block">
              {t.brand.subtitle}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-600 dark:text-slate-300">
          <a href="#about" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.about}
          </a>
          <a href="#automation" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.automation}
          </a>
          <a href="#bi" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.bi}
          </a>
          <a href="#zaad" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.zaad}
          </a>
          <a href="#emdad" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.emdad}
          </a>
          <a href="#experience" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.experience}
          </a>
          <a href="#skills" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.skills}
          </a>
          <a href="#contact" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {t.nav.contact}
          </a>
        </nav>

        {/* Status Pill, Language Switcher, Theme Toggle & CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {t.nav.openStatus}
          </span>

          {/* Language Switcher Button (EN / عربي) */}
          <button
            onClick={toggleLang}
            aria-label={t.nav.toggleLangAria}
            className="px-2.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition-all flex items-center gap-1.5 text-xs font-bold shadow-sm whitespace-nowrap"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span>{t.nav.toggleLang}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label={t.nav.toggleThemeAria}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-400 border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center shadow-sm"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <a
            href="#contact"
            aria-label={t.nav.contactAria}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all flex sm:hidden items-center justify-center shadow-sm"
          >
            <Mail className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </a>

          <button
            onClick={() => setIsCvModalOpen(true)}
            className="px-3 sm:px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 dark:text-white" />
            <span>{t.nav.cvButton}</span>
          </button>
        </div>
      </header>

      {/* 🌟 1. HERO SECTION */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Hero Left: Bio & High Impact Headlines (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-xs font-bold shadow-sm">
            <Workflow className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span className="leading-tight">{t.hero.topBadge}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {t.hero.greetingPrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 dark:from-sky-400 dark:via-indigo-400 dark:to-purple-400">
                {t.hero.name}
              </span>
            </h1>
            <p className="text-base sm:text-xl font-bold text-slate-700 dark:text-slate-200 leading-snug">
              {t.hero.roleSubtitle}
            </p>
          </div>

          <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {t.hero.bio}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href="#automation"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 hover:from-sky-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <span>{t.hero.ctaExplore}</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="/Gehad_Qabel_CV.pdf"
              download="Gehad_Qabel_CV.pdf"
              className="px-6 py-3 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <Download className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>{t.hero.ctaCv}</span>
            </a>
          </div>

          {/* Core Highlight Badges Grid (3 items) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="p-3 bg-slate-100/80 dark:bg-slate-800/40 rounded-xl sm:bg-transparent sm:p-0">
              <span className="text-lg sm:text-xl font-black text-indigo-600 dark:text-indigo-400 font-mono block">
                {t.hero.metrics[0].title}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                {t.hero.metrics[0].subtitle}
              </p>
            </div>
            <div className="p-3 bg-slate-100/80 dark:bg-slate-800/40 rounded-xl sm:bg-transparent sm:p-0">
              <span className="text-lg sm:text-xl font-black text-sky-600 dark:text-sky-400 font-mono block">
                {t.hero.metrics[1].title}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                {t.hero.metrics[1].subtitle}
              </p>
            </div>
            <div className="p-3 bg-slate-100/80 dark:bg-slate-800/40 rounded-xl sm:bg-transparent sm:p-0">
              <span className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono block">
                {t.hero.metrics[2].title}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                {t.hero.metrics[2].subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Hero Right: Framed Profile Container with Picture */}
        <div className="lg:col-span-5 relative flex justify-center w-full">
          <div className="relative w-full max-w-sm glass-card rounded-3xl p-5 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-2xl glass-card-hover text-center space-y-4 group">
            {/* Ambient Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 opacity-25 dark:opacity-40 blur-xl -z-10 group-hover:opacity-45 dark:group-hover:opacity-60 transition-opacity duration-500"></div>

            {/* Profile Portrait Circular Frame with Blue-to-Purple Gradient */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full p-[3.5px] bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-500 shadow-xl shadow-indigo-500/25 transition-transform duration-500 ease-out group-hover:scale-105">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gehad_qabel.png"
                  alt="Gehad Qabel"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                {t.hero.name}
              </h3>
              <p className="text-xs sm:text-sm text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 dark:from-sky-400 dark:via-indigo-300 dark:to-purple-400 font-bold">
                {t.hero.profileCard.role}
              </p>
            </div>

            <div className="p-3.5 bg-slate-100/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 text-start text-xs space-y-2 text-slate-700 dark:text-slate-300 font-medium shadow-sm">
              {t.hero.profileCard.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* Directional Indicator */}
            <a
              href="#automation"
              className="pt-1 flex items-center justify-center gap-2 text-xs font-bold text-sky-700 dark:text-sky-400 arrow-animated hover:underline"
            >
              <span>{t.hero.profileCard.bottomPrompt}</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 🌟 2. NEW FLAGSHIP SECTION: AI AUTOMATION & DATA INTELLIGENCE (n8n WORKFLOWS) */}
      <section
        id="automation"
        className="bg-slate-100/70 dark:bg-slate-950/60 py-12 sm:py-20 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/80 px-3.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
              <Bot className="w-3.5 h-3.5" />
              <span>{t.automationSection.badge}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.automationSection.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.automationSection.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {t.automationSection.projects.map((project) => (
              <article
                key={project.id}
                className="glass-card glass-card-hover rounded-3xl p-5 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5">
                      <Workflow className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{project.badgePrimary}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 flex items-center gap-1.5">
                      <Bot className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                      <span>{project.badgeSecondary}</span>
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                      {project.title}
                    </h3>
                    <p
                      dir="ltr"
                      className={`text-xs sm:text-sm text-sky-700 dark:text-sky-400 font-bold mt-1 font-mono ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Compact Pipeline Flow Strip */}
                  <div className="p-3 bg-slate-100/80 dark:bg-slate-900/70 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 block">
                      {t.automationSection.workflowLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-bold">
                      {project.steps.map((step, sIdx) => (
                        <div
                          key={sIdx}
                          className="px-2.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 flex items-center gap-2 shadow-sm"
                        >
                          <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-black flex items-center justify-center shrink-0">
                            {sIdx + 1}
                          </span>
                          <span className="leading-tight">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Embedded Video Preview + Watch Demo Modal Button */}
                <div className="space-y-3 pt-2">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-950 aspect-video shadow-inner">
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="w-full h-full object-contain"
                      src={project.videoSrc}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  <button
                    onClick={() =>
                      setActiveVideoDemo({
                        title: project.title,
                        subtitle: project.subtitle,
                        src: project.videoSrc,
                        workflow: project.videoWorkflowNote,
                      })
                    }
                    className="w-full px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all"
                  >
                    <Play className="w-4 h-4 text-emerald-300" />
                    <span>{t.automationSection.watchDemo}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 🌟 2B. BUSINESS INTELLIGENCE & DATA ANALYTICS (POWER BI) */}
      <section
        id="bi"
        className="bg-slate-50/50 dark:bg-[#0a0f1d] py-12 sm:py-20 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/80 px-3.5 py-1 rounded-full border border-sky-200 dark:border-sky-800">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{t.biSection.badge}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.biSection.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.biSection.subheading}
            </p>
          </div>

          {/* Featured Interactive Web BI Card: NEXORA */}
          <article className="glass-card glass-card-hover rounded-3xl p-5 sm:p-8 border-2 border-sky-300/80 dark:border-sky-800/80 shadow-xl space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Left Info (6 cols) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-900 dark:text-sky-300 text-xs font-bold border border-sky-200 dark:border-sky-800 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                    <span>{t.biSection.nexora.badgePrimary}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{t.biSection.nexora.badgeSecondary}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800">
                    {t.biSection.nexora.badgeDataset}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                    {t.biSection.nexora.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-sky-700 dark:text-sky-400 font-bold mt-1">
                    {t.biSection.nexora.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {t.biSection.nexora.description}
                </p>

                {/* KPI Highlights */}
                <div className="grid grid-cols-3 gap-2.5">
                  {t.biSection.nexora.kpis.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 sm:p-3 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center"
                    >
                      <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white font-mono block">
                        {kpi.value}
                      </span>
                      <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-semibold leading-tight block mt-0.5">
                        {kpi.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                  {t.biSection.nexora.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Demo Account Hint */}
                <div className="p-3 rounded-2xl bg-sky-50/90 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/70 text-[11px] sm:text-xs text-sky-900 dark:text-sky-200 font-medium leading-relaxed">
                  {t.biSection.nexora.demoTip}
                </div>
              </div>

              {/* Right Interactive 5-Screen Preview + Live App CTA (6 cols) */}
              <div className="lg:col-span-6 space-y-3">
                {/* Active Screenshot Frame */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveDashboardPreview({
                      title: t.biSection.nexora.title,
                      src: t.biSection.nexora.screenshots[selectedNexoraIndex]
                        .src,
                      description:
                        t.biSection.nexora.screenshots[selectedNexoraIndex]
                          .caption,
                    })
                  }
                  className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 aspect-[16/9] flex items-center justify-center shadow-lg cursor-zoom-in"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      t.biSection.nexora.screenshots[selectedNexoraIndex].src
                    }
                    alt={
                      t.biSection.nexora.screenshots[selectedNexoraIndex].label
                    }
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-2.5 end-2.5 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[10px] font-bold backdrop-blur-sm opacity-90 group-hover:opacity-100 flex items-center gap-1">
                    <ImageIcon className="w-3 h-3 text-sky-400" />
                    <span>{t.biSection.clickToZoom}</span>
                  </span>
                </button>

                {/* Active Screen Caption */}
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium text-center">
                  {t.biSection.nexora.screenshots[selectedNexoraIndex].caption}
                </p>

                {/* 5-Screen Selector Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {t.biSection.nexora.screenshots.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setSelectedNexoraIndex(sIdx)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all shrink-0 ${
                        selectedNexoraIndex === sIdx
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>

                {/* Launch Live App CTA */}
                <a
                  href={t.biSection.nexora.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all"
                >
                  <Globe className="w-4 h-4 text-sky-200" />
                  <span>{t.biSection.nexora.btnLaunch}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {t.biSection.projects.map((project) => (
              <article
                key={project.id}
                className="glass-card glass-card-hover rounded-3xl p-5 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
                      <BarChart3 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>{project.badgePrimary}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 text-xs font-bold border border-sky-200 dark:border-sky-800">
                      {project.badgeSecondary}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dashboard Screenshot Preview + View LinkedIn Post CTA */}
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDashboardPreview({
                        title: project.title,
                        src: project.imageSrc,
                        description: project.description,
                      })
                    }
                    className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 aspect-[16/9] flex items-center justify-center shadow-inner cursor-zoom-in"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 end-2.5 px-2.5 py-1 rounded-lg bg-slate-900/75 text-white text-[10px] font-bold backdrop-blur-sm opacity-90 group-hover:opacity-100 flex items-center gap-1">
                      <ImageIcon className="w-3 h-3 text-sky-400" />
                      <span>{t.biSection.clickToZoom}</span>
                    </span>
                  </button>

                  <a
                    href={project.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-sky-200" />
                    <span>{t.biSection.viewPost}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 🌟 3. FEATURED ENTERPRISE & DESKTOP SOFTWARE SYSTEMS SECTION */}
      <section
        id="projects"
        className="bg-slate-100/70 dark:bg-slate-950/60 py-12 sm:py-20 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/80 px-3.5 py-1 rounded-full border border-sky-200 dark:border-sky-800">
              {t.systemsSection.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.systemsSection.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {t.systemsSection.subheading}
            </p>
          </div>

          {/* ========================================================
              PROJECT 1: ZAAD POS (DESKTOP FLAGSHIP PROJECT)
          ======================================================== */}
          <div
            id="zaad"
            className="glass-card rounded-3xl p-5 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 sm:space-y-8"
          >
            {/* Header & Commercial Milestone */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5 text-indigo-700 dark:text-indigo-400 shrink-0" />
                    {t.zaad.badgeDesktop}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    {t.zaad.badgeMilestone}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white leading-snug">
                    {t.zaad.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
                    {t.zaad.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {t.zaad.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Electron.js
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    React.js
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    JavaScript
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    SQLite (better-sqlite3)
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Tailwind CSS
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Vite
                  </span>
                </div>
              </div>

              {/* Action Buttons for Media */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto">
                <button
                  onClick={() => {
                    setSelectedScreenshotIndex(0);
                    setActiveMediaModal('SCREENSHOTS');
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>
                    {t.zaad.btnScreenshots} ({zaadScreenshots.length})
                  </span>
                </button>

                <button
                  onClick={() =>
                    setActiveVideoDemo({
                      title: 'ZAAD POS Desktop Demonstration',
                      subtitle:
                        'Inventory purchase intake and batch registration workflow',
                      src: '/assets/zaad/videos/purchase-receiving.mp4',
                      workflow: t.zaad.videoWorkflowNote,
                    })
                  }
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white dark:border-slate-700 text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t.zaad.btnVideo}</span>
                </button>

                <button
                  onClick={() => setActiveMediaModal('ARCHITECTURE')}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>{t.zaad.btnArchitecture}</span>
                </button>
              </div>
            </div>

            {/* Key Features Cards (5 Pillars) */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.zaad.subsystemsHeading}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Pillar 1: POS */}
                <div className="p-5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5 shadow-sm">
                  <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-bold text-sm">
                    <ShoppingCart className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span>{t.zaad.pillars.pos.title}</span>
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc ps-4">
                    {t.zaad.pillars.pos.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Pillar 2: Inventory */}
                <div className="p-5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5 shadow-sm">
                  <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-bold text-sm">
                    <Package className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{t.zaad.pillars.inventory.title}</span>
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc ps-4">
                    {t.zaad.pillars.inventory.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Pillar 3: Purchasing */}
                <div className="p-5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5 shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                    <Banknote className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{t.zaad.pillars.purchasing.title}</span>
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc ps-4">
                    {t.zaad.pillars.purchasing.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Pillar 4: Customers & Finance */}
                <div className="p-5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5 shadow-sm">
                  <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm">
                    <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>{t.zaad.pillars.customers.title}</span>
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc ps-4">
                    {t.zaad.pillars.customers.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Pillar 5: Cashier & Admin */}
                <div className="p-5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5 shadow-sm sm:col-span-2 lg:col-span-2">
                  <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-sm">
                    <Key className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                    <span>{t.zaad.pillars.cashier.title}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <ul className="space-y-1.5 list-disc ps-4">
                      {t.zaad.pillars.cashier.col1.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                    <ul className="space-y-1.5 list-disc ps-4">
                      {t.zaad.pillars.cashier.col2.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Architecture Diagram Visualization */}
            <div className="p-4 sm:p-6 bg-slate-100/90 dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-2xl space-y-4 transition-colors duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  {t.zaad.archHeading}
                </h4>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/20 self-start sm:self-auto">
                  {t.zaad.archBadge}
                </span>
              </div>

              {/* Diagram Flow */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-center">
                {t.zaad.archLayers.map((layer, idx) => (
                  <div
                    key={idx}
                    className="p-3 sm:p-3.5 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs shadow-sm"
                  >
                    <span
                      className={`text-[10px] font-mono block mb-1 ${
                        idx === 3
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-sky-700 dark:text-sky-400'
                      }`}
                    >
                      {layer.label}
                    </span>
                    <strong className="text-slate-900 dark:text-white font-bold block text-xs sm:text-sm">
                      {layer.title}
                    </strong>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {layer.sub}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                {t.zaad.archHighlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ========================================================
              PROJECT 2: EMDAD ERP (SECOND ENTERPRISE FLAGSHIP PROJECT)
          ======================================================== */}
          <div
            id="emdad"
            className="glass-card rounded-3xl p-5 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 sm:space-y-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-900 dark:text-sky-300 text-xs font-bold border border-sky-200 dark:border-sky-800 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
                    {t.emdad.badgePlatform}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                    {t.emdad.badgeLive}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white leading-snug">
                    {t.emdad.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
                    {t.emdad.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {t.emdad.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Next.js 14
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    TypeScript
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Supabase (PostgreSQL RLS)
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Tailwind CSS
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
                    Vercel
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto">
                <a
                  href="https://emdad-erp-pjvy.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 transition-all"
                >
                  <span>{t.emdad.btnLive}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/GehadQabel/emdad-erp"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white dark:border-slate-700 text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>{t.emdad.btnGithub}</span>
                </a>
              </div>
            </div>

            {/* Interactive Role Tabs */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.emdad.rbacHeading}
              </h4>
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {(
                  ['ADMIN', 'FINANCE', 'WAREHOUSE', 'PURCHASING', 'SALES'] as const
                ).map((role) => (
                  <button
                    key={role}
                    onClick={() => setSelectedRolePreview(role)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                      selectedRolePreview === role
                        ? 'bg-sky-600 text-white shadow-md'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {role} {t.emdad.workspaceSuffix}
                  </button>
                ))}
              </div>

              <div className="p-4 bg-slate-100/80 dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.emdad.roles[selectedRolePreview].title}
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {t.emdad.roles[selectedRolePreview].desc}
                </p>
              </div>
            </div>

            {/* Architecture Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {t.emdad.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-1"
                >
                  <strong className="text-slate-900 dark:text-white font-bold block">
                    {pillar.title}
                  </strong>
                  <p className="text-slate-500 dark:text-slate-400">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================
              PROJECT 3: SUPERMARKET PROTOTYPE REFERENCE (SEPARATE PROJECT)
          ======================================================== */}
          <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-bold">
                  {t.prototype.badge}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {t.prototype.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.prototype.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.prototype.description}
              </p>
            </div>
            <div className="lg:col-span-4 p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 space-y-1 font-mono">
              <div className="flex justify-between gap-2">
                <span>{t.prototype.frameworkLabel}</span>
                <strong className="text-slate-900 dark:text-white">Next.js 14</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>{t.prototype.driverLabel}</span>
                <strong className="text-slate-900 dark:text-white">
                  @libsql/client
                </strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>{t.prototype.statusLabel}</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {t.prototype.statusValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 5. EXPERIENCE & INTERNSHIPS SECTION */}
      <section
        id="experience"
        className="bg-slate-50/50 dark:bg-[#0a0f1d] py-12 sm:py-20 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/70 px-3.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{t.experienceSection.badge}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.experienceSection.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.experienceSection.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {t.experienceSection.items.map((exp, idx) => (
              <article
                key={exp.id}
                className={`glass-card glass-card-hover rounded-3xl p-5 sm:p-8 shadow-xl space-y-5 flex flex-col justify-between ${
                  idx === 0
                    ? 'lg:col-span-2 border-2 border-sky-300/80 dark:border-sky-700/70'
                    : 'border border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-4">
                  {/* Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                          idx === 0
                            ? 'bg-gradient-to-tr from-sky-600 via-indigo-600 to-purple-600 text-white shadow-sky-500/20'
                            : 'bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-400">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                          exp.isCurrent
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {exp.isCurrent && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        )}
                        <span>{exp.statusBadge}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        <Calendar className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                        <span>{exp.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        <MapPin className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-semibold leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Bullets */}
                  <ul
                    className={`grid gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 ${
                      idx === 0 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'
                    }`}
                  >
                    {exp.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-1 shadow-sm"
                      >
                        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{b.lead}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {b.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 🌟 6. TECHNICAL SKILLS & SOFTWARE ENGINEERING EXPERTISE */}
      <section
        id="skills"
        className="bg-slate-100/70 dark:bg-slate-950/60 py-12 sm:py-20 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.skills.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {t.skills.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Featured Category 1: Data Analytics & AI Automation */}
            <div className="md:col-span-2 lg:col-span-2 bg-white dark:bg-slate-800/95 p-6 rounded-3xl border-2 border-indigo-200/80 dark:border-indigo-800/70 shadow-md space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="font-black text-slate-900 dark:text-white text-base">
                    {t.skills.dataAiCard.title}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold">
                  {t.skills.dataAiCard.badge}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 dark:text-slate-200 font-semibold">
                {t.skills.dataAiCard.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/70"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other 4 Categories */}
            {t.skills.categories.map((cat) => {
              const style = skillCategoryIcon(cat.key);
              return (
                <div
                  key={cat.key}
                  className="bg-white dark:bg-slate-800/90 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
                >
                  <div
                    className={`w-10 h-10 rounded-2xl border flex items-center justify-center ${style.wrapper}`}
                  >
                    {style.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                    {cat.title}
                  </h3>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 font-medium">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Verified Credentials, Leadership & Recognition */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{t.skills.credentialsHeading}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.skills.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-2"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-bold">
                    {cred.badge}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {cred.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Verified Experience */}
          <div className="p-5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-white">
              <Terminal className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>{t.skills.secondaryLabel}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {t.skills.secondaryItems.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700/80 rounded-lg text-slate-700 dark:text-slate-200 font-semibold"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 9. INTERACTIVE CV MODAL (REAL PDF EMBEDDED) */}
      {isCvModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 max-w-4xl w-full shadow-2xl space-y-4 max-h-[95vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="pe-2">
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
                  {t.modals.cvTitle}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  {t.modals.cvSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/Gehad_Qabel_CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold items-center gap-1.5 border border-slate-200 dark:border-slate-700"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.modals.openNewTab}</span>
                </a>
                <a
                  href="/Gehad_Qabel_CV.pdf"
                  download="Gehad_Qabel_CV.pdf"
                  className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-sky-500/20"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.modals.downloadPdf}</span>
                </a>
                <button
                  onClick={() => setIsCvModalOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="flex-1 min-h-[60vh] sm:min-h-[70vh] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 shadow-inner">
              <iframe
                src="/Gehad_Qabel_CV.pdf#toolbar=1"
                className="w-full h-full min-h-[60vh] sm:min-h-[70vh]"
                title="Gehad Qabel CV"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-500 dark:text-slate-400 shrink-0">
              <span className="text-[11px] sm:text-xs text-center sm:text-start">
                {t.modals.cvFooterNote}
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <a
                  href="/Gehad_Qabel_CV.pdf"
                  download="Gehad_Qabel_CV.pdf"
                  className="text-center px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs"
                >
                  {t.modals.downloadShort}
                </a>
                <button
                  onClick={() => setIsCvModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  {t.modals.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🌟 ZAAD POS MEDIA GALLERIES MODAL */}
      {activeMediaModal === 'SCREENSHOTS' && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-4xl w-full shadow-2xl space-y-3 sm:space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="pe-2">
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  {t.modals.screenshotsTitle}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  {t.modals.screenshotsSubtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveMediaModal('NONE')}
                className="p-1.5 sm:p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Active Screenshot Display */}
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-950 aspect-[16/9] flex items-center justify-center shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={zaadScreenshots[selectedScreenshotIndex].src}
                  alt={zaadScreenshots[selectedScreenshotIndex].title}
                  className="object-contain w-full h-full"
                />
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/80 px-2 py-0.5 rounded me-2">
                    {zaadScreenshots[selectedScreenshotIndex].category}
                  </span>
                  <strong className="text-slate-900 dark:text-white font-bold">
                    {zaadScreenshots[selectedScreenshotIndex].title}
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400 mt-1">
                    {zaadScreenshots[selectedScreenshotIndex].desc}
                  </p>
                </div>
                <span className="text-xs text-slate-400 font-mono font-bold shrink-0">
                  {selectedScreenshotIndex + 1} / {zaadScreenshots.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1">
              {zaadScreenshots.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedScreenshotIndex(idx)}
                  className={`w-20 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedScreenshotIndex === idx
                      ? 'border-sky-600 dark:border-sky-400 scale-105 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 🌟 UNIFIED VIDEO DEMO MODAL (n8n WORKFLOWS & ZAAD POS) */}
      {activeVideoDemo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-4xl w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <Play className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{activeVideoDemo.title}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {activeVideoDemo.subtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveVideoDemo(null)}
                className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-black aspect-video flex items-center justify-center">
              <video
                controls
                autoPlay
                playsInline
                className="w-full h-full"
                src={activeVideoDemo.src}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-xs text-slate-400">
              <span>{activeVideoDemo.workflow}</span>
              <button
                onClick={() => setActiveVideoDemo(null)}
                className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold self-end sm:self-auto"
              >
                {t.modals.closeVideo}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🌟 POWER BI DASHBOARD ZOOM LIGHTBOX MODAL */}
      {activeDashboardPreview && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4"
          onClick={() => setActiveDashboardPreview(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 max-w-5xl w-full shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 gap-2">
              <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <span>{activeDashboardPreview.title}</span>
              </h3>
              <button
                onClick={() => setActiveDashboardPreview(null)}
                className="p-1.5 sm:p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeDashboardPreview.src}
                alt={activeDashboardPreview.title}
                className="w-full h-auto object-contain max-h-[70vh] mx-auto"
              />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeDashboardPreview.description}
            </p>
          </div>
        </div>
      )}

      {/* 🌟 TECHNICAL OVERVIEW MODAL */}
      {activeMediaModal === 'ARCHITECTURE' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="pe-2">
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  {t.modals.archModalTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.modals.archModalSubtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveMediaModal('NONE')}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
              {t.modals.archModalBlocks.map((block, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1.5"
                >
                  <strong className="text-slate-900 dark:text-white font-bold block text-sm">
                    {block.title}
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {block.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setActiveMediaModal('NONE')}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-bold text-xs"
              >
                {t.modals.closeArch}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🌟 10. CONTACT SECTION */}
      <footer
        id="contact"
        className="bg-white dark:bg-[#070b14] text-slate-900 dark:text-white py-12 sm:py-16 px-4 sm:px-8 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg dark:shadow-xl transition-colors duration-300">
            <div className="space-y-2 text-center md:text-start">
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-sky-700 dark:text-sky-400 bg-sky-100 dark:bg-sky-950/80 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800 inline-block">
                {t.footer.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {t.footer.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                {t.footer.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 w-full md:w-auto text-xs font-bold">
              <a
                href="mailto:gehadqabel213@gmail.com"
                dir="ltr"
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>gehadqabel213@gmail.com</span>
              </a>

              <a
                href="tel:01029247516"
                dir="ltr"
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>01029247516</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold pt-2">
            <a
              href="https://github.com/GehadQabel"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors flex items-center gap-2 border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>{t.footer.github}</span>
            </a>
            <a
              href="https://linkedin.com/in/gehad-qabel-aa287b266"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors flex items-center gap-2 border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <Linkedin className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>{t.footer.linkedin}</span>
            </a>
            <a
              href="/Gehad_Qabel_CV.pdf"
              download="Gehad_Qabel_CV.pdf"
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors flex items-center gap-2 border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t.footer.downloadCv}</span>
            </a>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-[11px] text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
