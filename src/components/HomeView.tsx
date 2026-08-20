import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, BookOpen, Code, Compass } from 'lucide-react';
import { MODULES } from '../data/courseData';
import { CourseProgress } from '../types';
import { playTone } from '../utils/sound';

interface HomeViewProps {
  progress: CourseProgress;
  onStartCourse: (modNum: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ progress, onStartCourse }) => {
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  const completedCount = Object.keys(progress.completed).filter(
    (k) => progress.completed[Number(k)]
  ).length;
  const totalModules = MODULES.length;

  const nextModuleToStudy = () => {
    for (const m of MODULES) {
      if (!progress.completed[m.num]) {
        return m.num;
      }
    }
    return 1;
  };

  const nextNum = nextModuleToStudy();

  return (
    <div id="home-view-container" className="mx-auto max-w-[720px] py-6 sm:py-10">
      {/* Hero Section */}
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c9a227]">
          <Compass className="h-3.5 w-3.5" />
          <span>Módulo 0 — Introdução & Destino</span>
        </div>

        <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#eae6da] sm:text-4xl">
          Você não precisa mais depender de ninguém para ler e entender seu próprio código.
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#9c988c]">
          Este curso te leva do absoluto zero até conseguir ler e interpretar com total clareza o
          JavaScript moderno por trás de aplicações reais em <strong>React</strong>,{' '}
          <strong>Next.js</strong> e <strong>Supabase</strong>. Teoria direta, prática interativa no
          navegador e provas de validação no final de cada módulo.
        </p>
      </div>

      {/* Specimen Interactive Code Box */}
      <div className="relative mb-12 rounded-2xl border border-[rgba(234,230,218,0.12)] bg-[#15171e] p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-[rgba(234,230,218,0.08)] pb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f5d57]">
            Meta de Compreensão — O que você vai ler com facilidade
          </span>
          <span className="rounded-md bg-[#c9a227]/10 px-2 py-0.5 font-mono text-[10px] text-[#e2c158]">
            React + ES6
          </span>
        </div>

        <pre className="overflow-x-auto font-mono text-xs leading-[2.2] text-[#eae6da]">
          <code>
            {'function '}
            <span
              className="relative inline-flex cursor-pointer items-center rounded-full bg-[#c9a227] px-1.5 py-0.5 text-[10px] font-bold text-[#0c0d11] transition hover:bg-[#e2c158]"
              onClick={() => setActiveTooltip(activeTooltip === 1 ? null : 1)}
              onMouseEnter={() => setActiveTooltip(1)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              ①
              {activeTooltip === 1 && (
                <span className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#c9a227]/40 bg-[#1c1f28] px-2.5 py-1 text-[11px] text-[#eae6da] shadow-xl">
                  Função componente — Módulo 4
                </span>
              )}
            </span>
            {'ListaDeProjetos({ projetos '}
            <span
              className="relative inline-flex cursor-pointer items-center rounded-full bg-[#c9a227] px-1.5 py-0.5 text-[10px] font-bold text-[#0c0d11] transition hover:bg-[#e2c158]"
              onClick={() => setActiveTooltip(activeTooltip === 2 ? null : 2)}
              onMouseEnter={() => setActiveTooltip(2)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              ②
              {activeTooltip === 2 && (
                <span className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#c9a227]/40 bg-[#1c1f28] px-2.5 py-1 text-[11px] text-[#eae6da] shadow-xl">
                  Destructuring de props — Módulo 5
                </span>
              )}
            </span>
            {` }) {
  const ativos = projetos`}
            <span
              className="relative inline-flex cursor-pointer items-center rounded-full bg-[#c9a227] px-1.5 py-0.5 text-[10px] font-bold text-[#0c0d11] transition hover:bg-[#e2c158]"
              onClick={() => setActiveTooltip(activeTooltip === 3 ? null : 3)}
              onMouseEnter={() => setActiveTooltip(3)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              ③
              {activeTooltip === 3 && (
                <span className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#c9a227]/40 bg-[#1c1f28] px-2.5 py-1 text-[11px] text-[#eae6da] shadow-xl">
                  Array.filter — Módulo 3
                </span>
              )}
            </span>
            {`.filter(p => p.ativo);

  return (
    <ul>
      {ativos`}
            <span
              className="relative inline-flex cursor-pointer items-center rounded-full bg-[#c9a227] px-1.5 py-0.5 text-[10px] font-bold text-[#0c0d11] transition hover:bg-[#e2c158]"
              onClick={() => setActiveTooltip(activeTooltip === 4 ? null : 4)}
              onMouseEnter={() => setActiveTooltip(4)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              ④
              {activeTooltip === 4 && (
                <span className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#c9a227]/40 bg-[#1c1f28] px-2.5 py-1 text-[11px] text-[#eae6da] shadow-xl">
                  Array.map dentro do JSX — Módulo 7
                </span>
              )}
            </span>
            {`.map(p => (
        <li key={p.id}>{p.nome}</li>
      ))}
    </ul>
  );
}`}
          </code>
        </pre>
        <p className="mt-3 text-[11px] text-[#5f5d57]">
          Passe o mouse ou toque nos números dourados para ver o módulo correspondente.
        </p>
      </div>

      {/* Track Modules Grid */}
      <div className="mb-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#eae6da]">
              A Trilha de Conhecimento
            </h2>
            <p className="text-xs text-[#9c988c]">
              {completedCount} de {totalModules} módulos concluídos
            </p>
          </div>

          <button
            id="start-course-cta-btn"
            onClick={() => {
              onStartCourse(nextNum);
              playTone(550, 0.08);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#c9a227] px-4 py-2.5 text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158] active:scale-95"
          >
            <span>{completedCount > 0 ? 'Continuar Curso' : 'Começar Módulo 1'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {MODULES.map((m) => {
            const isDone = !!progress.completed[m.num];
            const score = progress.scores[m.num];

            return (
              <div
                key={m.num}
                id={`module-card-${m.num}`}
                onClick={() => {
                  onStartCourse(m.num);
                  playTone(500 + m.num * 25, 0.06);
                }}
                className={`group cursor-pointer rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-xl ${
                  isDone
                    ? 'border-[#c9a227]/40 bg-gradient-to-br from-[#c9a227]/10 to-[#15171e]'
                    : 'border-[rgba(234,230,218,0.09)] bg-[#15171e] hover:border-[#c9a227]/40 hover:bg-[#1c1f28]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-lg font-bold text-[#c9a227]">
                      {String(m.num).padStart(2, '0')}
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-[#eae6da] group-hover:text-[#e2c158]">
                      {m.title}
                    </h3>
                  </div>

                  {isDone ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c9a227] text-[#0c0d11]">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#5f5d57] group-hover:text-[#9c988c]">
                      Pendente
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs text-[#9c988c]">{m.subtitle}</p>

                {score && (
                  <div className="mt-3 inline-block rounded-md bg-[#1c1f28] px-2 py-0.5 font-mono text-[10px] text-[#c9a227]">
                    Nota na prova: {score}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
