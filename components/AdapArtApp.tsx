'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Home,
  Mail,
  Moon,
  Palette,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ActivityPdf,
  ADAPART_CONTACTS,
  ADAPART_INFO,
  ADAPTED_ACTIVITIES,
  AI_DECLARATION_PDF,
  AI_USAGE_DECLARATION,
  DEFAULT_ABNT_REFERENCES,
  LEGAL_FRAMEWORKS,
  ScreenId,
  VIDEOS_LIST,
  VISUAL_CARDS_PDFS,
  VISUAL_CARDS_RESOURCE,
} from '@/lib/adapart-data';

const SCREEN_HASHES: Record<ScreenId, string> = {
  home: '#inicio',
  menu: '#menu',
  laws: '#arcaboucos-legais',
  videos: '#videos',
  activities: '#atividades-adaptadas',
  'history-activities': '#historia-da-arte',
  'culture-activities': '#manifestacoes-culturais',
  'music-activities': '#musica',
  cards: '#cartoes-visuais',
  references: '#referencias',
  about: '#sobre-o-app',
};

const HASH_TO_SCREEN: Record<string, ScreenId> = {
  '#inicio': 'home',
  '#menu': 'menu',
  '#arcaboucos-legais': 'laws',
  '#videos': 'videos',
  '#atividades-adaptadas': 'activities',
  '#historia-da-arte': 'history-activities',
  '#manifestacoes-culturais': 'culture-activities',
  '#musica': 'music-activities',
  '#cartoes-visuais': 'cards',
  '#referencias': 'references',
  '#sobre-o-app': 'about',
};

const SCREEN_LABELS: Record<ScreenId, string> = {
  home: 'Início',
  menu: 'Menu Principal',
  laws: 'Arcabouços Legais',
  videos: 'Vídeos',
  activities: 'Atividades Adaptadas',
  'history-activities': 'História da Arte',
  'culture-activities': 'Manifestações Culturais',
  'music-activities': 'Música',
  cards: 'Cartões de Comunicação Visual',
  references: 'Referências',
  about: 'Sobre o App & Fale Conosco',
};

const THEME_EVENT = 'adapart-theme-change';

function subscribeToTheme(callback: () => void) {
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  mql.addEventListener('change', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
    mql.removeEventListener('change', callback);
  };
}

function getThemeSnapshot(): boolean {
  try {
    const savedTheme = window.localStorage.getItem('adapart-theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function getThemeServerSnapshot(): boolean {
  return false;
}

export default function AdapArtApp() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [copiedContactId, setCopiedContactId] = useState<string | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<ActivityPdf | null>(null);
  const [pdfZoom, setPdfZoom] = useState(1);

  const openPdfViewer = (pdf: ActivityPdf) => {
    setPdfZoom(1);
    setSelectedPdf(pdf);
  };

  const closePdfViewer = () => {
    setSelectedPdf(null);
    setPdfZoom(1);
  };
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  // Mantém a classe .dark sincronizada no elemento <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Bloqueia rolagem e permite fechar o visualizador com Escape
  useEffect(() => {
    if (!selectedPdf) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePdfViewer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPdf]);

  // Sincroniza navegação com hash da URL
  useEffect(() => {
    const applyHash = () => {
      const currentHash = window.location.hash;
      if (currentHash && HASH_TO_SCREEN[currentHash]) {
        setScreen(HASH_TO_SCREEN[currentHash]);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    try {
      window.localStorage.setItem('adapart-theme', next ? 'dark' : 'light');
    } catch {
      // Ignora erro de armazenamento
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const navigateTo = (target: ScreenId) => {
    setScreen(target);
    if (typeof window !== 'undefined') {
      const nextHash = SCREEN_HASHES[target];
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  };

  const handleBack = () => {
    if (screen === 'menu') {
      navigateTo('home');
    } else if (
      screen === 'history-activities' ||
      screen === 'culture-activities' ||
      screen === 'music-activities'
    ) {
      navigateTo('activities');
    } else {
      navigateTo('menu');
    }
  };

  const activePdfCategory = ADAPTED_ACTIVITIES.find(
    (category) => category.screenTarget === screen
  );

  const handleCopyContact = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContactId(id);
      window.setTimeout(() => {
        setCopiedContactId((current) => (current === id ? null : current));
      }, 2500);
    } catch {
      // Ignora caso área de transferência esteja indisponível
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col text-[#0F1E2E] dark:text-[#F1F6FA] ${
          screen === 'home'
            ? 'bg-[#1C9DE8] dark:bg-[#0B1520]'
            : 'bg-[#F1F7FC] dark:bg-[#0B1520]'
        }`}
      >
        {/* Link de salto para navegação por teclado */}
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#0773B3] focus:px-4 focus:py-3 focus:text-white focus:font-semibold"
        >
          Ir para o conteúdo principal
        </a>

        {/* Cabeçalho azul moderno em todas as telas, exceto na Tela Inicial */}
        {screen !== 'home' ? (
          <header className="sticky top-0 z-30 bg-[#1C9DE8] text-[#FFFFFF] shadow-sm dark:bg-[#10263C] dark:border-b dark:border-[#243B53]">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex min-h-[28px] items-center justify-center gap-1 rounded-lg bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#065280] transition-colors hover:bg-[#EBF6FD] dark:bg-[#183450] dark:text-[#F1F6FA] dark:border dark:border-[#2E4F70] dark:hover:bg-[#1F4266] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Voltar</span>
                </button>

                {screen !== 'menu' && (
                  <button
                    type="button"
                    onClick={() => navigateTo('menu')}
                    className="inline-flex min-h-[28px] items-center justify-center gap-1 rounded-lg bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#065280] transition-colors hover:bg-[#EBF6FD] dark:bg-[#183450] dark:text-[#F1F6FA] dark:border dark:border-[#2E4F70] dark:hover:bg-[#1F4266] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Home className="h-3 w-3" aria-hidden="true" />
                    <span>Menu</span>
                  </button>
                )}
              </div>

              <div className="hidden md:flex items-center gap-2 min-w-0">
                <Palette className="h-4 w-4 shrink-0 text-[#FFFFFF]" aria-hidden="true" />
                <span className="font-display text-sm font-bold tracking-tight text-[#FFFFFF] truncate">
                  {SCREEN_LABELS[screen]}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={isDark}
                className="inline-flex min-h-[28px] items-center justify-center gap-1 rounded-lg bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#065280] transition-colors hover:bg-[#EBF6FD] dark:bg-[#183450] dark:text-[#F1F6FA] dark:border dark:border-[#2E4F70] dark:hover:bg-[#1F4266] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3 w-3 text-[#5EC4FB]" aria-hidden="true" />
                    <span>Modo claro</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3 w-3 text-[#065280]" aria-hidden="true" />
                    <span>Modo escuro</span>
                  </>
                )}
              </button>
            </div>
          </header>
        ) : (
          /* Barra superior leve na Tela Inicial apenas para alternar modo claro/escuro */
          <div className="bg-[#1C9DE8] dark:bg-[#10263C]">
            <div className="mx-auto flex w-full max-w-5xl items-center justify-end px-4 pt-3 pb-1 sm:px-6">
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={isDark}
                className="inline-flex min-h-[28px] items-center justify-center gap-1 rounded-lg bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#065280] transition-colors hover:bg-[#EBF6FD] dark:bg-[#183450] dark:text-[#F1F6FA] dark:border dark:border-[#2E4F70] dark:hover:bg-[#1F4266] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3 w-3 text-[#5EC4FB]" aria-hidden="true" />
                    <span>Modo claro</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3 w-3 text-[#065280]" aria-hidden="true" />
                    <span>Modo escuro</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Área principal de conteúdo */}
        <main id="conteudo-principal" className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* 1. TELA INICIAL (inspirada nas páginas 1 e 2 do PDF) */}
              {screen === 'home' && (
                <div>
                  {/* Faixa superior azul com o logotipo oficial do AdapArt */}
                  <div className="bg-[#1C9DE8] pb-16 pt-2 sm:pt-4 dark:bg-[#10263C]">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6">
                      <h1
                        id="titulo-tela-inicial"
                        ref={headingRef}
                        tabIndex={-1}
                        className="sr-only focus:outline-none"
                      >
                        {ADAPART_INFO.appName}
                      </h1>
                      <div className="mx-auto flex justify-center">
                        <Image
                          src="/assets/aistudio/PNG_Longo_sem_fundo_92a2c120.png"
                          alt="Logotipo do AdapArt — Arte & Acessibilidade, com o mascote onça-pintada usando óculos, segurando um pincel e crachá de conscientização do autismo"
                          width={904}
                          height={960}
                          priority
                          referrerPolicy="no-referrer"
                          className="h-auto w-full max-w-[270px] sm:max-w-[320px]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cartão claro arredondado de boas-vindas sobreposto (página 2 do PDF) */}
                  <div className="mx-auto -mt-12 max-w-5xl px-4 pb-12 sm:px-6">
                    <section
                      aria-label="Apresentação do aplicativo"
                      className="rounded-3xl border border-[#DCE6F0] bg-[#FAF9F6] p-6 shadow-md sm:p-10 dark:border-[#243B53] dark:bg-[#132233]"
                    >
                      <div className="mx-auto max-w-3xl space-y-6">
                        <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#1B2C3E] text-justify dark:text-[#E2ECF5]">
                          <p className="font-medium text-[#0F1E2E] dark:text-[#F1F6FA]">
                            {ADAPART_INFO.welcomeText}
                          </p>
                          <p>{ADAPART_INFO.purposeText}</p>
                          <p className="text-base text-[#425466] dark:text-[#B8C9D9]">
                            {ADAPART_INFO.authorText}
                          </p>
                        </div>

                        <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                          <button
                            type="button"
                            onClick={() => navigateTo('menu')}
                            className="inline-flex w-full sm:w-auto min-h-[54px] min-w-[220px] items-center justify-center gap-3 rounded-2xl bg-[#0773B3] px-8 py-4 text-lg font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] cursor-pointer"
                          >
                            <span>Entrar</span>
                            <ArrowRight className="h-5 w-5" aria-hidden="true" />
                          </button>

                          <span className="text-sm text-[#425466] dark:text-[#B8C9D9]">
                            Anos Finais do Ensino Fundamental · 6º ao 9º ano
                          </span>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              )}

              {/* 2. MENU PRINCIPAL (inspirado na página 3 do PDF) */}
              {screen === 'menu' && (
                <section
                  aria-labelledby="titulo-menu-principal"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <h1
                    id="titulo-menu-principal"
                    ref={headingRef}
                    tabIndex={-1}
                    className="sr-only focus:outline-none"
                  >
                    Menu Principal
                  </h1>

                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:py-7 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-25 dark:opacity-20"
                    />
                    <div className="relative z-10 flex justify-center">
                      <div className="rounded-2xl bg-[#FFFFFF]/85 px-5 py-2 backdrop-blur-[2px] dark:bg-[#132233]/85">
                        <Image
                          src="/assets/aistudio/nome_e425ecec.png"
                          alt="AdapArt — Arte & Acessibilidade"
                          width={1200}
                          height={359}
                          priority
                          referrerPolicy="no-referrer"
                          className="h-auto w-full max-w-[240px] sm:max-w-[300px] dark:brightness-125"
                        />
                      </div>
                    </div>
                  </div>

                  <nav aria-label="Navegação principal do AdapArt">
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <li>
                        <button
                          type="button"
                          onClick={() => navigateTo('laws')}
                          className="flex h-full w-full min-h-[120px] flex-col items-start justify-between gap-4 rounded-3xl border border-[#C8E4F8] bg-[#EBF6FD] p-6 text-left transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#243B53] dark:bg-[#132233] dark:hover:border-[#5EC4FB] dark:hover:bg-[#182D44] cursor-pointer"
                        >
                          <Image
                            src="/assets/aistudio/AdapArt_ARTE___ACESSIBILIDADE__1__26353520.png"
                            alt=""
                            width={512}
                            height={492}
                            referrerPolicy="no-referrer"
                            className="h-[88px] w-[92px] self-start object-contain object-left"
                          />
                          <span className="space-y-1">
                            <span className="block font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              Arcabouços legais
                            </span>
                            <span className="block text-sm text-[#3A4D61] dark:text-[#B8C9D9]">
                              Leis e normas sobre inclusão e adaptação escolar.
                            </span>
                          </span>
                        </button>
                      </li>

                      <li>
                        <button
                          type="button"
                          onClick={() => navigateTo('videos')}
                          className="flex h-full w-full min-h-[120px] flex-col items-start justify-between gap-4 rounded-3xl border border-[#C8E4F8] bg-[#EBF6FD] p-6 text-left transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#243B53] dark:bg-[#132233] dark:hover:border-[#5EC4FB] dark:hover:bg-[#182D44] cursor-pointer"
                        >
                          <Image
                            src="/assets/aistudio/video_2280eb7f.png"
                            alt=""
                            width={512}
                            height={511}
                            referrerPolicy="no-referrer"
                            className="h-[88px] w-[88px] self-start object-contain object-left"
                          />
                          <span className="space-y-1">
                            <span className="block font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              Vídeos
                            </span>
                            <span className="block text-sm text-[#3A4D61] dark:text-[#B8C9D9]">
                              Tutoriais em vídeo de como adaptar na prática.
                            </span>
                          </span>
                        </button>
                      </li>

                      <li>
                        <button
                          type="button"
                          onClick={() => navigateTo('activities')}
                          className="flex h-full w-full min-h-[120px] flex-col items-start justify-between gap-4 rounded-3xl border border-[#C8E4F8] bg-[#EBF6FD] p-6 text-left transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#243B53] dark:bg-[#132233] dark:hover:border-[#5EC4FB] dark:hover:bg-[#182D44] cursor-pointer"
                        >
                          <Image
                            src="/assets/aistudio/atividade_51093508.png"
                            alt=""
                            width={512}
                            height={420}
                            referrerPolicy="no-referrer"
                            className="h-[88px] w-[107px] self-start object-contain object-left"
                          />
                          <span className="space-y-1">
                            <span className="block font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              Atividades adaptadas
                            </span>
                            <span className="block text-sm text-[#3A4D61] dark:text-[#B8C9D9]">
                              História da Arte, Manifestações Culturais e Música (6º ao 9º ano).
                            </span>
                          </span>
                        </button>
                      </li>

                      <li>
                        <button
                          type="button"
                          onClick={() => navigateTo('cards')}
                          className="flex h-full w-full min-h-[120px] flex-col items-start justify-between gap-4 rounded-3xl border border-[#C8E4F8] bg-[#EBF6FD] p-6 text-left transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#243B53] dark:bg-[#132233] dark:hover:border-[#5EC4FB] dark:hover:bg-[#182D44] cursor-pointer"
                        >
                          <Image
                            src="/assets/aistudio/cart_es_a25c384b.png"
                            alt=""
                            width={512}
                            height={482}
                            referrerPolicy="no-referrer"
                            className="h-[88px] w-[93px] self-start object-contain object-left"
                          />
                          <span className="space-y-1">
                            <span className="block font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              Cartões de comunicação visual
                            </span>
                            <span className="block text-sm text-[#3A4D61] dark:text-[#B8C9D9]">
                              Apoio visual para rotinas e combinados de aula.
                            </span>
                          </span>
                        </button>
                      </li>

                      <li>
                        <button
                          type="button"
                          onClick={() => navigateTo('references')}
                          className="flex h-full w-full min-h-[120px] flex-col items-start justify-between gap-4 rounded-3xl border border-[#C8E4F8] bg-[#EBF6FD] p-6 text-left transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#243B53] dark:bg-[#132233] dark:hover:border-[#5EC4FB] dark:hover:bg-[#182D44] cursor-pointer"
                        >
                          <Image
                            src="/assets/aistudio/AdapArt_ARTE___ACESSIBILIDADE__2__36d471a8.png"
                            alt=""
                            width={424}
                            height={512}
                            referrerPolicy="no-referrer"
                            className="h-[88px] w-[73px] self-start object-contain object-left"
                          />
                          <span className="space-y-1">
                            <span className="block font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              Referências
                            </span>
                            <span className="block text-sm text-[#3A4D61] dark:text-[#B8C9D9]">
                              Referências bibliográficas em formato ABNT.
                            </span>
                          </span>
                        </button>
                      </li>

                      <li>
                        <button
                          type="button"
                          onClick={() => navigateTo('about')}
                          className="flex h-full w-full min-h-[120px] flex-col items-start justify-between gap-4 rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 text-left transition-colors hover:border-[#0991DE] hover:bg-[#EBF6FD] dark:border-[#243B53] dark:bg-[#132233] dark:hover:border-[#5EC4FB] dark:hover:bg-[#182D44] cursor-pointer"
                        >
                          <Image
                            src="/assets/aistudio/nos_0ad8b9fc.png"
                            alt=""
                            width={481}
                            height={512}
                            referrerPolicy="no-referrer"
                            className="h-[88px] w-[83px] self-start object-contain object-left"
                          />
                          <span className="space-y-1">
                            <span className="block font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              Sobre o App e Fale Conosco
                            </span>
                            <span className="block text-sm text-[#3A4D61] dark:text-[#B8C9D9]">
                              Objetivo do projeto, dúvidas e sugestões.
                            </span>
                          </span>
                        </button>
                      </li>
                    </ul>
                  </nav>

                  {/* Ação inferior do menu */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE6F0] pt-6 dark:border-[#243B53]">
                    <button
                      type="button"
                      onClick={() => navigateTo('home')}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C9D8E8] bg-[#FFFFFF] px-5 py-2.5 text-base font-medium text-[#0F1E2E] transition-colors hover:bg-[#EBF6FD] hover:border-[#0991DE] dark:border-[#2E4863] dark:bg-[#132233] dark:text-[#F1F6FA] dark:hover:bg-[#1F3752] cursor-pointer"
                    >
                      <ArrowLeft className="h-5 w-5 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                      <span>Voltar para a tela inicial</span>
                    </button>
                  </div>
                </section>
              )}

              {/* 3. ARCABOUÇOS LEGAIS */}
              {screen === 'laws' && (
                <section
                  aria-labelledby="titulo-arcaboucos"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10 space-y-2">
                      <h1
                        id="titulo-arcaboucos"
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        Arcabouços Legais
                      </h1>
                      <p className="text-base sm:text-lg text-[#425466] dark:text-[#B8C9D9]">
                        Legislação brasileira que fundamenta o direito à educação inclusiva e ao atendimento de estudantes com TEA.
                      </p>
                    </div>
                  </div>

                  <ol className="space-y-4">
                    {LEGAL_FRAMEWORKS.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE6F0] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:p-6 dark:border-[#243B53] dark:bg-[#132233]"
                      >
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold tracking-wide text-[#066CA8] dark:text-[#5EC4FB]">
                            {item.category}
                          </p>
                          <h2 className="font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                            <span className="tabular-nums text-[#066CA8] dark:text-[#5EC4FB]">
                              {item.number}){' '}
                            </span>
                            {item.title}
                          </h2>
                          <p className="text-base text-[#425466] dark:text-[#B8C9D9]">
                            {item.summary}
                          </p>
                        </div>

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Consultar ${item.title} (abre em nova aba)`}
                          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-5 py-2.5 text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                        >
                          <span>Consultar</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* 4. VÍDEOS */}
              {screen === 'videos' && (
                <section
                  aria-labelledby="titulo-videos"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10 space-y-2 text-center">
                      <h1
                        id="titulo-videos"
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        Vídeos Tutoriais
                      </h1>
                      <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#425466] dark:text-[#B8C9D9]">
                        Conteúdos audiovisuais de apoio para professores de Arte. Você pode assistir aqui ou abrir diretamente no YouTube.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {VIDEOS_LIST.map((video) => (
                      <article
                        key={video.id}
                        className="flex flex-col justify-between gap-5 rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#243B53] dark:bg-[#132233]"
                      >
                        <div className="space-y-4">
                          <h2 className="font-display text-lg font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                            {video.title}
                          </h2>

                          <div className="overflow-hidden rounded-2xl border border-[#DCE6F0] bg-[#0B1520] aspect-video dark:border-[#243B53]">
                            <iframe
                              src={video.embedUrl}
                              title={video.title}
                              loading="lazy"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                              className="h-full w-full"
                            />
                          </div>

                          <p className="text-base text-[#425466] dark:text-[#B8C9D9]">
                            {video.description}
                          </p>
                        </div>

                        <div>
                          <a
                            href={video.watchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Assistir ${video.title} no YouTube (abre em nova aba)`}
                            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-5 py-2.5 text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            <span>Assistir no YouTube</span>
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* 5. ATIVIDADES ADAPTADAS (com filtro por ano do Ensino Fundamental II inspirado na página 4 do PDF) */}
              {screen === 'activities' && (
                <section
                  aria-labelledby="titulo-atividades"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10 space-y-2">
                      <h1
                        id="titulo-atividades"
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        Atividades Adaptadas
                      </h1>
                      <p className="text-base sm:text-lg text-[#425466] dark:text-[#B8C9D9]">
                        Acesse as pastas temáticas no Google Drive com propostas e templates editáveis para os Anos Finais do Ensino Fundamental.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {ADAPTED_ACTIVITIES.map((category) => (
                      <article
                        key={category.id}
                        className="flex flex-col justify-between gap-6 rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 dark:border-[#243B53] dark:bg-[#132233]"
                      >
                        <div className="space-y-4">
                          <div className="flex justify-center">
                            <Image
                              src={
                                category.id === 'historia-da-arte'
                                  ? '/assets/aistudio/historia_a76bdf94.png'
                                  : category.id === 'manifestacoes-culturais'
                                  ? '/assets/aistudio/Design_sem_nome__1__fd73b2ce.png'
                                  : '/assets/aistudio/Design_sem_nome__2__4a917482.png'
                              }
                              alt={`Exemplos de atividades adaptadas de ${category.title}`}
                              width={category.id === 'manifestacoes-culturais' ? 1287 : 1280}
                              height={529}
                              referrerPolicy="no-referrer"
                              className="mx-auto h-auto w-full max-w-[320px] object-contain"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <h2 className="font-display text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              {category.title}
                            </h2>
                          </div>
                          <p className="text-base text-[#425466] dark:text-[#B8C9D9]">
                            {category.description}
                          </p>
                        </div>

                        {category.screenTarget ? (
                          <button
                            type="button"
                            onClick={() => navigateTo(category.screenTarget!)}
                            aria-label={`Acessar atividades em PDF de ${category.title}`}
                            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-5 py-3 text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap cursor-pointer"
                          >
                            <span>Acessar atividades</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        ) : (
                          <a
                            href={category.driveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Acessar atividades de ${category.title} no Google Drive (abre em nova aba)`}
                            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-5 py-3 text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                          >
                            <span>Acessar atividades</span>
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* 5B. ATIVIDADES EM PDF (HISTÓRIA DA ARTE / MANIFESTAÇÕES CULTURAIS) */}
              {activePdfCategory && (
                <section
                  aria-labelledby={`titulo-pdf-${activePdfCategory.id}`}
                  className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10 space-y-2 text-center">
                      <h1
                        id={`titulo-pdf-${activePdfCategory.id}`}
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        {activePdfCategory.title}
                      </h1>
                      <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#425466] dark:text-[#B8C9D9]">
                        Baixe ou visualize as atividades adaptadas em PDF diretamente no seu celular ou computador.
                      </p>
                    </div>
                  </div>

                  <ol className="space-y-4">
                    {(activePdfCategory.files ?? []).map((pdf) => (
                      <li
                        key={pdf.id}
                        className="flex flex-col gap-4 rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-[#243B53] dark:bg-[#132233]"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#BEE3FA] bg-[#EBF6FD] font-display text-lg font-bold text-[#066CA8] dark:border-[#285B88] dark:bg-[#143452] dark:text-[#5EC4FB]">
                            {pdf.number}
                          </div>
                          <div className="min-w-0 space-y-1">
                            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                              {pdf.title}
                            </h2>
                            <p className="flex items-center gap-1.5 text-sm text-[#425466] dark:text-[#B8C9D9]">
                              <FileText className="h-4 w-4 shrink-0 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                              <span>
                                PDF · {pdf.pagesLabel} · {pdf.sizeLabel}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => openPdfViewer(pdf)}
                            aria-label={`Visualizar atividade de ${pdf.title} dentro do aplicativo`}
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#C8E4F8] bg-[#EBF6FD] px-5 py-3 text-sm sm:text-base font-semibold text-[#065280] transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#2E4F70] dark:bg-[#183450] dark:text-[#F1F6FA] dark:hover:bg-[#1F4266] whitespace-nowrap cursor-pointer"
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            <span>Visualizar</span>
                          </button>
                          <a
                            href={pdf.url}
                            download={pdf.fileName}
                            aria-label={`Baixar PDF de ${pdf.title}`}
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-5 py-3 text-sm sm:text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                          >
                            <Download className="h-4 w-4" aria-hidden="true" />
                            <span>Baixar PDF</span>
                          </a>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('activities')}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#0F1E2E] transition-colors hover:border-[#0991DE] hover:text-[#066CA8] dark:border-[#243B53] dark:bg-[#132233] dark:text-[#F1F6FA] dark:hover:border-[#5EC4FB] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Voltar para Atividades Adaptadas</span>
                    </button>
                  </div>
                </section>
              )}

              {/* 6. CARTÕES DE COMUNICAÇÃO VISUAL */}
              {screen === 'cards' && (
                <section
                  aria-labelledby="titulo-cartoes"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10 space-y-2">
                      <h1
                        id="titulo-cartoes"
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        Cartões de Comunicação Visual
                      </h1>
                      <p className="text-base sm:text-lg text-[#425466] dark:text-[#B8C9D9]">
                        Recursos gráficos para facilitar a comunicação, a autonomia e a organização da rotina nas aulas de Arte.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-6 dark:border-[#243B53] dark:bg-[#132233]">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                      <Image
                        src="/assets/aistudio/Design_sem_nome__3__21a9ea9e.png"
                        alt="Pranchas de comunicação visual ilustradas"
                        width={512}
                        height={448}
                        referrerPolicy="no-referrer"
                        className="h-auto w-28 sm:w-36 shrink-0 self-start sm:self-center object-contain"
                      />
                      <div className="space-y-1">
                        <h2 className="font-display text-xl font-bold text-[#0F1E2E] sm:text-2xl dark:text-[#F1F6FA]">
                          {VISUAL_CARDS_RESOURCE.title}
                        </h2>
                        <p className="text-base text-[#425466] dark:text-[#B8C9D9]">
                          {VISUAL_CARDS_RESOURCE.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {VISUAL_CARDS_PDFS.map((pdf) => (
                        <article
                          key={pdf.id}
                          className="flex flex-col justify-between gap-5 rounded-3xl border border-[#C8E4F8] bg-[#F7FBFE] p-5 dark:border-[#285B88] dark:bg-[#0F1E2E]"
                        >
                          <div className="space-y-4">
                            <button
                              type="button"
                              onClick={() => openPdfViewer(pdf)}
                              aria-label={`Abrir visualização de ${pdf.title}`}
                              className="group block w-full overflow-hidden rounded-2xl border border-[#DCE6F0] bg-[#FFFFFF] transition-colors hover:border-[#0991DE] dark:border-[#243B53] cursor-pointer"
                            >
                              <Image
                                src={pdf.previewImages[0].src}
                                alt={pdf.previewImages[0].alt}
                                width={pdf.previewImages[0].width}
                                height={pdf.previewImages[0].height}
                                referrerPolicy="no-referrer"
                                className="mx-auto h-auto max-h-[360px] w-full object-contain bg-[#FFFFFF]"
                              />
                            </button>

                            <div className="space-y-1.5">
                              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                                {pdf.title}
                              </h3>
                              <p className="flex items-center gap-1.5 text-sm text-[#425466] dark:text-[#B8C9D9]">
                                <FileText className="h-4 w-4 shrink-0 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                                <span>
                                  PDF · {pdf.pagesLabel} · {pdf.sizeLabel}
                                </span>
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => openPdfViewer(pdf)}
                              aria-label={`Visualizar ${pdf.title} dentro do aplicativo`}
                              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#C8E4F8] bg-[#EBF6FD] px-4 py-3 text-sm sm:text-base font-semibold text-[#065280] transition-colors hover:border-[#0991DE] hover:bg-[#FFFFFF] dark:border-[#2E4F70] dark:bg-[#183450] dark:text-[#F1F6FA] dark:hover:bg-[#1F4266] whitespace-nowrap cursor-pointer"
                            >
                              <Eye className="h-4 w-4" aria-hidden="true" />
                              <span>Visualizar</span>
                            </button>
                            <a
                              href={pdf.url}
                              download={pdf.fileName}
                              aria-label={`Baixar PDF de ${pdf.title}`}
                              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-4 py-3 text-sm sm:text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                              <span>Baixar PDF</span>
                            </a>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* 7. REFERÊNCIAS */}
              {screen === 'references' && (
                <section
                  aria-labelledby="titulo-referencias"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10">
                      <h1
                        id="titulo-referencias"
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        Referências
                      </h1>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <ul className="space-y-5 text-base leading-relaxed text-[#1E2F40] dark:text-[#D5E1EC]">
                      {DEFAULT_ABNT_REFERENCES.map((reference, index) => (
                        <li
                          key={index}
                          className="border-b border-[#EAF1F8] pb-4 last:border-b-0 last:pb-0 dark:border-[#20364C]"
                        >
                          {reference}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              {/* 8. SOBRE O APP E FALE CONOSCO (da página 3 do PDF) */}
              {screen === 'about' && (
                <section
                  aria-labelledby="titulo-sobre"
                  className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-6 sm:px-8 dark:border-[#243B53] dark:bg-[#132233]">
                    <Image
                      src="/assets/aistudio/sdsdsd_4a6fe1f8.png"
                      alt=""
                      fill
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none object-cover object-center opacity-20 dark:opacity-15"
                    />
                    <div className="relative z-10 space-y-2">
                      <h1
                        id="titulo-sobre"
                        ref={headingRef}
                        tabIndex={-1}
                        className="font-display text-2xl font-bold tracking-tight text-[#0F1E2E] sm:text-3xl dark:text-[#F1F6FA] focus:outline-none"
                      >
                        Sobre o App e Fale Conosco
                      </h1>
                      <p className="text-base sm:text-lg text-[#425466] dark:text-[#B8C9D9]">
                        Conheça o propósito do AdapArt e entre em contato para enviar dúvidas ou sugestões.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <article className="rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-4 dark:border-[#243B53] dark:bg-[#132233]">
                      <div className="flex items-center gap-4">
                        <Image
                          src="/assets/aistudio/AdapArt_ARTE___ACESSIBILIDADE__5__030288fd.png"
                          alt="Visualização do aplicativo AdapArt em um smartphone"
                          width={1414}
                          height={2000}
                          referrerPolicy="no-referrer"
                          className="h-auto w-20 sm:w-24 shrink-0 object-contain"
                        />
                        <h2 className="font-display text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                          Sobre o aplicativo
                        </h2>
                      </div>
                      <p className="text-base leading-relaxed text-[#253647] dark:text-[#D5E1EC]">
                        {ADAPART_INFO.purposeText}
                      </p>
                      <p className="text-base leading-relaxed text-[#425466] dark:text-[#B8C9D9]">
                        {ADAPART_INFO.authorText}
                      </p>
                    </article>

                    <article className="rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col gap-5 dark:border-[#243B53] dark:bg-[#132233]">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Image
                            src="/assets/aistudio/fale_bc77cfa5.png"
                            alt="Ilustração de atendimento com fone de ouvido e balão de mensagem"
                            width={1414}
                            height={2000}
                            referrerPolicy="no-referrer"
                            className="-my-3 h-auto w-24 sm:w-28 shrink-0 object-contain"
                          />
                          <h2 className="font-display text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                            Fale conosco
                          </h2>
                        </div>
                        <p className="text-base leading-relaxed text-[#425466] dark:text-[#B8C9D9]">
                          Tem dúvidas, sugestões de adaptação ou comentários sobre o uso do AdapArt em sala de aula? Entre em contato pelos canais abaixo.
                        </p>
                      </div>

                      <div className="space-y-3">
                        {ADAPART_CONTACTS.map((contact) => (
                          <div
                            key={contact.id}
                            className="rounded-2xl border border-[#DCE6F0] bg-[#F7FBFE] p-4 space-y-3 dark:border-[#243B53] dark:bg-[#0F1E2E]"
                          >
                            <div className="space-y-0.5 min-w-0">
                              <p className="text-xs font-semibold uppercase tracking-wide text-[#066CA8] dark:text-[#5EC4FB]">
                                {contact.label}
                              </p>
                              <p className="text-sm sm:text-base font-medium text-[#0F1E2E] break-all dark:text-[#F1F6FA]">
                                {contact.value}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={contact.href}
                                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                              >
                                {contact.type === 'phone' ? (
                                  <Phone className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                  <Mail className="h-4 w-4" aria-hidden="true" />
                                )}
                                <span>{contact.actionLabel}</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopyContact(contact.id, contact.value)}
                                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#C9D8E8] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0F1E2E] transition-colors hover:bg-[#EBF6FD] hover:border-[#0991DE] dark:border-[#2E4863] dark:bg-[#182B40] dark:text-[#F1F6FA] dark:hover:bg-[#1F3752] whitespace-nowrap cursor-pointer"
                              >
                                {copiedContactId === contact.id ? (
                                  <>
                                    <Check className="h-4 w-4 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                                    <span>Copiado</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-4 w-4 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                                    <span>Copiar</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  </div>

                  {/* Declaração de Uso de Inteligência Artificial — somente visualização */}
                  <article
                    aria-labelledby="titulo-declaracao-ia"
                    className="rounded-3xl border border-[#DCE6F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-5 dark:border-[#243B53] dark:bg-[#132233]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EBF6FD] border border-[#C8E4F8] dark:bg-[#143452] dark:border-[#285B88]">
                        <ShieldCheck className="h-6 w-6 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                      </span>
                      <div className="space-y-0.5">
                        <h2
                          id="titulo-declaracao-ia"
                          className="font-display text-lg sm:text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]"
                        >
                          {AI_USAGE_DECLARATION.title}
                        </h2>
                        <p className="text-sm text-[#425466] dark:text-[#B8C9D9]">
                          {AI_USAGE_DECLARATION.note}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-5 rounded-3xl border border-[#C8E4F8] bg-[#F7FBFE] p-4 sm:p-5 md:flex-row md:items-center dark:border-[#285B88] dark:bg-[#0F1E2E]">
                      <button
                        type="button"
                        onClick={() => openPdfViewer(AI_DECLARATION_PDF)}
                        aria-label={`Ampliar visualização de ${AI_DECLARATION_PDF.title}`}
                        className="group block w-full md:max-w-[280px] shrink-0 overflow-hidden rounded-2xl border border-[#DCE6F0] bg-[#FFFFFF] transition-colors hover:border-[#0991DE] dark:border-[#243B53] cursor-pointer"
                      >
                        <Image
                          src={AI_DECLARATION_PDF.previewImages[0].src}
                          alt={AI_DECLARATION_PDF.previewImages[0].alt}
                          width={AI_DECLARATION_PDF.previewImages[0].width}
                          height={AI_DECLARATION_PDF.previewImages[0].height}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          className="mx-auto h-auto max-h-[380px] w-full object-contain bg-[#FFFFFF] select-none"
                        />
                      </button>

                      <div className="flex flex-1 flex-col gap-4">
                        <div className="space-y-1.5">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F1E2E] dark:text-[#F1F6FA]">
                            {AI_DECLARATION_PDF.title}
                          </h3>
                          <p className="flex items-center gap-1.5 text-sm text-[#425466] dark:text-[#B8C9D9]">
                            <FileText className="h-4 w-4 shrink-0 text-[#066CA8] dark:text-[#5EC4FB]" aria-hidden="true" />
                            <span>
                              Documento oficial · {AI_DECLARATION_PDF.pagesLabel} · {AI_DECLARATION_PDF.sizeLabel}
                            </span>
                          </p>
                          <p className="text-sm sm:text-base leading-relaxed text-[#425466] dark:text-[#B8C9D9]">
                            Clique na imagem ou no botão abaixo para visualizar o documento assinado em tela maior dentro do aplicativo.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => openPdfViewer(AI_DECLARATION_PDF)}
                            aria-label={`Visualizar ${AI_DECLARATION_PDF.title} dentro do aplicativo`}
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-5 py-3 text-sm sm:text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap cursor-pointer"
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            <span>Visualizar documento</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Rodapé discreto */}
        <footer className="border-t border-[#DCE6F0] bg-[#FFFFFF] py-5 dark:border-[#243B53] dark:bg-[#132233]">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-4 text-sm text-[#425466] sm:flex-row sm:items-center sm:px-6 dark:text-[#B8C9D9]">
            <p className="font-semibold text-[#0F1E2E] dark:text-[#F1F6FA]">
              {ADAPART_INFO.appName}
            </p>
            <p>{ADAPART_INFO.identityPhrase}</p>
          </div>
        </footer>

        {/* Visualizador interno das páginas da atividade em PDF */}
        <AnimatePresence>
          {selectedPdf && (
            <motion.div
              key="pdf-viewer-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-visualizador-pdf"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={closePdfViewer}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#071522]/80 p-3 sm:p-6 backdrop-blur-[2px]"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#DCE6F0] bg-[#F1F7FC] shadow-2xl dark:border-[#243B53] dark:bg-[#0B1520]"
              >
                {/* Cabeçalho fixo do visualizador */}
                <div className="flex items-center justify-between gap-3 border-b border-[#DCE6F0] bg-[#FFFFFF] px-4 py-3 sm:px-6 dark:border-[#243B53] dark:bg-[#132233]">
                  <div className="min-w-0 flex-1">
                    <h2
                      id="titulo-visualizador-pdf"
                      className="font-display text-base sm:text-xl font-bold text-[#0F1E2E] truncate dark:text-[#F1F6FA]"
                    >
                      {selectedPdf.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#425466] dark:text-[#B8C9D9]">
                      {selectedPdf.allowDownload === false
                        ? `Documento oficial · ${selectedPdf.pagesLabel} · ${selectedPdf.sizeLabel}`
                        : `PDF · ${selectedPdf.pagesLabel} · ${selectedPdf.sizeLabel}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {selectedPdf.allowDownload !== false && selectedPdf.url && (
                      <a
                        href={selectedPdf.url}
                        download={selectedPdf.fileName}
                        aria-label={`Baixar PDF de ${selectedPdf.title}`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#0773B3] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Baixar PDF</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={closePdfViewer}
                      aria-label="Fechar visualização"
                      className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-xl border border-[#DCE6F0] bg-[#FFFFFF] text-[#0F1E2E] transition-colors hover:border-[#0991DE] hover:bg-[#EBF6FD] dark:border-[#2E4F70] dark:bg-[#183450] dark:text-[#F1F6FA] dark:hover:bg-[#1F4266] cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Barra de zoom do visualizador (atividades, cartões e declaração) */}
                <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#DCE6F0] bg-[#F7FBFE] px-4 py-2.5 dark:border-[#243B53] dark:bg-[#0F1E2E]">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-[#425466] dark:text-[#B8C9D9]">
                    Zoom
                  </span>
                  <button
                    type="button"
                    onClick={() => setPdfZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    disabled={pdfZoom <= 1}
                    aria-label="Diminuir zoom"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9D8E8] bg-[#FFFFFF] text-[#0F1E2E] transition-colors hover:border-[#0991DE] hover:bg-[#EBF6FD] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2E4F70] dark:bg-[#183450] dark:text-[#F1F6FA] dark:hover:bg-[#1F4266] cursor-pointer"
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-[54px] text-center text-sm font-semibold tabular-nums text-[#0F1E2E] dark:text-[#F1F6FA]"
                  >
                    {Math.round(pdfZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setPdfZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                    disabled={pdfZoom >= 2.5}
                    aria-label="Aumentar zoom"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9D8E8] bg-[#FFFFFF] text-[#0F1E2E] transition-colors hover:border-[#0991DE] hover:bg-[#EBF6FD] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2E4F70] dark:bg-[#183450] dark:text-[#F1F6FA] dark:hover:bg-[#1F4266] cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfZoom(1)}
                    disabled={pdfZoom === 1}
                    aria-label="Restaurar zoom para 100%"
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border border-[#C9D8E8] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F1E2E] transition-colors hover:border-[#0991DE] hover:bg-[#EBF6FD] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2E4F70] dark:bg-[#183450] dark:text-[#F1F6FA] dark:hover:bg-[#1F4266] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>100%</span>
                  </button>
                </div>

                {/* Conteúdo rolável com as páginas do documento */}
                <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6 space-y-5">
                  {selectedPdf.previewImages.map((page, index) => (
                    <figure
                      key={page.src}
                      className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#DCE6F0] bg-[#FFFFFF] shadow-sm dark:border-[#243B53]"
                    >
                      <figcaption className="border-b border-[#DCE6F0] bg-[#F7FAFC] px-4 py-2 text-xs font-semibold text-[#425466] dark:border-[#243B53] dark:bg-[#132233] dark:text-[#B8C9D9]">
                        Página {index + 1} de {selectedPdf.previewImages.length}
                      </figcaption>
                      <div className="overflow-auto bg-[#FFFFFF]">
                        <div style={{ width: `${pdfZoom * 100}%`, maxWidth: 'none' }}>
                          <Image
                            src={page.src}
                            alt={page.alt}
                            width={page.width}
                            height={page.height}
                            referrerPolicy="no-referrer"
                            draggable={selectedPdf.allowDownload !== false}
                            onContextMenu={
                              selectedPdf.allowDownload === false ? (e) => e.preventDefault() : undefined
                            }
                            className={`block h-auto w-full object-contain bg-[#FFFFFF]${
                              selectedPdf.allowDownload === false ? ' select-none' : ''
                            }`}
                          />
                        </div>
                      </div>
                    </figure>
                  ))}

                  <div className="mx-auto flex max-w-3xl flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1 pb-2">
                    {selectedPdf.allowDownload !== false && selectedPdf.url && (
                      <a
                        href={selectedPdf.url}
                        download={selectedPdf.fileName}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0773B3] px-6 py-3 text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#055C91] dark:bg-[#38B2F6] dark:text-[#071522] dark:hover:bg-[#5EC4FB] whitespace-nowrap"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Baixar PDF ({selectedPdf.sizeLabel})</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={closePdfViewer}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DCE6F0] bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#0F1E2E] transition-colors hover:border-[#0991DE] dark:border-[#243B53] dark:bg-[#132233] dark:text-[#F1F6FA] cursor-pointer"
                    >
                      <span>Fechar visualização</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
