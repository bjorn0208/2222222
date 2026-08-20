import React from 'react';
import { Menu, X, Award, CheckCircle2, Volume2, VolumeX, Sparkles, Compass } from 'lucide-react';
import { CourseProgress } from '../types';
import { MODULES } from '../data/courseData';
import { playTone } from '../utils/sound';

interface HeaderProps {
  isMobileOpen: boolean;
  onToggleMobile: () => void;
  progress: CourseProgress;
  onOpenCertificate: () => void;
  currentView?: 'home' | 'module';
  currentModuleNum?: number;
  onToggleSound?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMobileOpen,
  onToggleMobile,
  progress,
  onOpenCertificate,
  currentView = 'home',
  currentModuleNum = 1,
  onToggleSound
}) => {
  const completedCount = Object.keys(progress.completed).filter(
    (k) => progress.completed[Number(k)]
  ).length;
  const totalModules = MODULES.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);
  const isAllDone = completedCount === totalModules;

  const currentModule = MODULES.find(m => m.num === currentModuleNum);

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(234,230,218,0.09)] bg-[#15171e]/95 px-4 py-2.5 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button & Breadcrumb Info */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-toggle"
            onClick={onToggleMobile}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(234,230,218,0.1)] bg-[#1c1f28] text-[#c9a227] transition hover:border-[#c9a227]/40 md:hidden"
            aria-label="Abrir menu de navegação"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden font-display text-sm font-bold tracking-wider text-[#c9a227] sm:inline">
              JS do Zero
            </span>
            <span className="hidden text-xs text-[#5f5d57] sm:inline">•</span>
            <div className="flex items-center gap-1.5 font-mono text-xs text-[#eae6da]">
              {currentView === 'home' ? (
                <span className="flex items-center gap-1 text-[#9c988c]">
                  <Compass className="h-3.5 w-3.5 text-[#c9a227]" />
                  Visão Geral da Trilha
                </span>
              ) : (
                <span className="truncate max-w-[200px] sm:max-w-xs text-[#e2c158]">
                  Módulo {currentModuleNum}: {currentModule?.title}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Center/Right: Global Course Progress Bar & Percentage */}
        <div className="flex flex-1 items-center justify-end gap-3 sm:max-w-md">
          <div className="flex flex-1 flex-col items-end sm:items-stretch">
            {/* Progress Label & Counters */}
            <div className="flex items-center justify-between gap-3 text-[11px] font-mono">
              <span className="hidden text-[#9c988c] sm:inline">
                Progresso Global:
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[#c9a227]">{progressPercent}%</span>
                <span className="text-[#5f5d57]">
                  ({completedCount}/{totalModules} módulos)
                </span>
              </div>
            </div>

            {/* Glowing Golden Global Progress Bar */}
            <div className="mt-1 h-2 w-24 sm:w-full overflow-hidden rounded-full bg-[#1c1f28] border border-[rgba(234,230,218,0.06)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#c9a227] via-[#e2c158] to-[#f4d97b] transition-all duration-500 shadow-[0_0_8px_rgba(201,162,39,0.5)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Quick Sound Toggle if provided */}
          {onToggleSound && (
            <button
              id="header-sound-toggle"
              onClick={onToggleSound}
              title={progress.soundOn ? "Desativar efeitos sonoros" : "Ativar efeitos sonoros"}
              className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(234,230,218,0.08)] bg-[#1c1f28] text-[#9c988c] transition hover:border-[#c9a227]/40 hover:text-[#eae6da]"
            >
              {progress.soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#c9a227]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#5f5d57]" />
              )}
            </button>
          )}

          {/* Certificate Award Button */}
          {isAllDone ? (
            <button
              id="header-cert-btn"
              onClick={() => {
                onOpenCertificate();
                playTone(600, 0.08);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-[#c9a227]/50 bg-gradient-to-r from-[#c9a227]/20 to-[#e2c158]/30 px-3 py-1.5 text-xs font-semibold text-[#e2c158] shadow-md transition hover:scale-105 hover:border-[#c9a227]"
            >
              <Award className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Certificado</span>
            </button>
          ) : (
            <button
              onClick={() => {
                onOpenCertificate();
                playTone(450, 0.05);
              }}
              title={`Complete todos os ${totalModules} módulos para emitir o certificado`}
              className="hidden md:flex items-center gap-1 rounded-lg border border-[rgba(234,230,218,0.06)] bg-[#1c1f28] px-2.5 py-1 text-[11px] text-[#5f5d57] transition hover:border-[rgba(234,230,218,0.15)] hover:text-[#9c988c]"
            >
              <Award className="h-3 w-3" />
              <span>Certificado</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
