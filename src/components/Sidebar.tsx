import React from 'react';
import { Home, Check, Volume2, VolumeX, Award, RotateCcw, Layout, FileCode, Layers, Cpu } from 'lucide-react';
import { MODULES } from '../data/courseData';
import { CourseProgress } from '../types';
import { playTone } from '../utils/sound';

interface SidebarProps {
  currentView: 'home' | 'module';
  currentModuleNum: number;
  progress: CourseProgress;
  isMobileOpen: boolean;
  onSelectHome: () => void;
  onSelectModule: (num: number) => void;
  onToggleSound: () => void;
  onOpenCertificate: () => void;
  onResetProgress: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  currentModuleNum,
  progress,
  isMobileOpen,
  onSelectHome,
  onSelectModule,
  onToggleSound,
  onOpenCertificate,
  onResetProgress
}) => {
  const completedCount = Object.keys(progress.completed).filter(
    (k) => progress.completed[Number(k)]
  ).length;
  const totalModules = MODULES.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);
  const isAllDone = completedCount === totalModules;

  return (
    <aside
      id="sidebar"
      className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-[rgba(234,230,218,0.09)] bg-[#15171e] transition-transform duration-300 md:static md:h-screen md:translate-x-0 ${
        isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
      }`}
    >
      {/* Brand Header */}
      <div className="border-b border-[rgba(234,230,218,0.09)] p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-display text-base font-bold tracking-[0.14em] uppercase text-[#c9a227]">
              JS do Zero
            </div>
            <div className="text-[11px] text-[#9c988c]">HTML, CSS & JavaScript Moderno</div>
          </div>
          {isAllDone && (
            <button
              id="certificate-btn"
              onClick={onOpenCertificate}
              title="Ver Certificado"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c9a227]/20 text-[#e2c158] transition hover:bg-[#c9a227]/30 hover:scale-105"
            >
              <Award className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Progress bar */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#9c988c]">
            <span>Progresso da Trilha</span>
            <span className="font-semibold text-[#eae6da]">{completedCount}/{totalModules} ({progressPercent}%)</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1c1f28]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c9a227] to-[#e2c158] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Module Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <div className="space-y-1">
          {/* Home Nav Item */}
          <button
            id="nav-home-btn"
            onClick={() => {
              onSelectHome();
              playTone(400, 0.04);
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
              currentView === 'home'
                ? 'bg-[#c9a227]/15 text-[#e2c158] shadow-sm'
                : 'text-[#9c988c] hover:bg-white/[0.04] hover:text-[#eae6da]'
            }`}
          >
            <div
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-display font-semibold transition ${
                currentView === 'home'
                  ? 'border-[#c9a227] text-[#c9a227] bg-[#1c1f28]'
                  : 'border-[rgba(234,230,218,0.12)] bg-[#1c1f28] text-[#5f5d57]'
              }`}
            >
              <Home className="h-3 w-3" />
            </div>
            <span className="font-sans">Visão Geral do Curso</span>
          </button>

          <div className="my-2 border-t border-[rgba(234,230,218,0.06)] px-2 pt-2 text-[10px] font-mono uppercase tracking-wider text-[#5f5d57]">
            Trilha de Aprendizado ({totalModules} Módulos)
          </div>

          {/* Module Links with Category Badges */}
          {MODULES.map((m) => {
            const isDone = !!progress.completed[m.num];
            const isActive = currentView === 'module' && currentModuleNum === m.num;
            const score = progress.scores[m.num];

            return (
              <button
                key={m.num}
                id={`nav-mod-btn-${m.num}`}
                onClick={() => {
                  onSelectModule(m.num);
                  playTone(440 + m.num * 15, 0.04);
                }}
                className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                  isActive
                    ? 'bg-[#c9a227]/15 text-[#e2c158] shadow-sm'
                    : 'text-[#9c988c] hover:bg-white/[0.04] hover:text-[#eae6da]'
                }`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-display font-semibold transition ${
                      isDone
                        ? 'border-[#c9a227] bg-[#c9a227] text-[#0c0d11]'
                        : isActive
                        ? 'border-[#c9a227] bg-[#1c1f28] text-[#c9a227]'
                        : 'border-[rgba(234,230,218,0.12)] bg-[#1c1f28] text-[#5f5d57] group-hover:border-[#c9a227]/40'
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : m.num}
                  </div>
                  <div className="truncate font-sans leading-tight">
                    <span className="block truncate">{m.title}</span>
                  </div>
                </div>

                <div className="ml-2 flex items-center gap-1.5 shrink-0">
                  {m.category && (
                    <span className={`rounded px-1.5 py-0.5 text-[9px] font-mono uppercase ${
                      m.category === 'HTML' ? 'bg-orange-500/20 text-orange-400' :
                      m.category === 'CSS' ? 'bg-blue-500/20 text-blue-400' :
                      m.category === 'DOM' ? 'bg-purple-500/20 text-purple-400' :
                      m.category === 'REACT' ? 'bg-cyan-500/20 text-cyan-400' :
                      'bg-[#c9a227]/15 text-[#c9a227]'
                    }`}>
                      {m.category}
                    </span>
                  )}
                  {score && (
                    <span
                      className={`font-mono text-[10px] ${
                        isDone ? 'text-[#c9a227]' : 'text-[#5f5d57]'
                      }`}
                    >
                      {score}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="border-t border-[rgba(234,230,218,0.09)] p-4">
        <div className="flex items-center justify-between">
          <button
            id="sound-toggle-btn"
            onClick={onToggleSound}
            className="flex items-center gap-2 text-xs font-medium text-[#9c988c] transition hover:text-[#eae6da]"
          >
            {progress.soundOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#c9a227]" />
                <span>Som ligado</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#5f5d57]" />
                <span>Som mudo</span>
              </>
            )}
          </button>

          <button
            id="reset-progress-btn"
            onClick={() => {
              if (window.confirm('Deseja reiniciar todo o progresso do curso?')) {
                onResetProgress();
              }
            }}
            title="Reiniciar progresso"
            className="flex items-center gap-1 text-[11px] text-[#5f5d57] transition hover:text-[#c1544a]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Resetar</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
