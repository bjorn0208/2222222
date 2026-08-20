import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, BookOpen, Code, Compass, Layers, Globe, Palette } from 'lucide-react';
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
  const progressPercent = Math.round((completedCount / totalModules) * 100);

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
    <div id="home-view-container" className="mx-auto max-w-[760px] py-6 sm:py-10">
      {/* Hero Section */}
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c9a227]">
          <Compass className="h-3.5 w-3.5" />
          <span>Trilha Fullstack Frontend — HTML5, CSS3 & JavaScript</span>
        </div>

        <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#eae6da] sm:text-4xl">
          Você não precisa mais depender de ninguém para ler, entender e criar seu próprio código web.
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#9c988c]">
          Este curso te conduz desde a base estrutural com <strong>HTML5 Semântico</strong> e estilização moderna com <strong>CSS3 (Flexbox & Grid)</strong> até o domínio do <strong>DOM</strong> e do <strong>JavaScript Moderno (ES6+)</strong> por trás de aplicações reais em <strong>React</strong>, <strong>Next.js</strong> e <strong>Supabase</strong>. Teoria direta, prática interativa no navegador, dicas inteligentes de auxílio e provas de validação.
        </p>

        {/* Global Progress Metric Box */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(234,230,218,0.1)] bg-[#15171e] p-4 sm:p-5">
          <div>
            <div className="text-xs font-medium text-[#9c988c]">Seu Avanço Atual</div>
            <div className="mt-1 flex items-baseline gap-2 font-display text-2xl font-bold text-[#eae6da]">
              <span className="text-[#c9a227]">{progressPercent}%</span>
              <span className="text-xs font-mono font-normal text-[#5f5d57]">
                ({completedCount} de {totalModules} módulos finalizados)
              </span>
            </div>
          </div>

          <div className="w-full sm:w-auto">
            <button
              id="hero-continue-btn"
              onClick={() => {
                onStartCourse(nextNum);
                playTone(550, 0.08);
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#c9a227] px-5 py-2.5 text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158] active:scale-95 shadow-lg shadow-[#c9a227]/20"
            >
              <span>{completedCount > 0 ? `Continuar Módulo ${nextNum}` : 'Iniciar Módulo 1 (HTML5)'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Specimen Interactive Code Box */}
      <div className="relative mb-12 rounded-2xl border border-[rgba(234,230,218,0.12)] bg-[#15171e] p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-[rgba(234,230,218,0.08)] pb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f5d57]">
            O Código Real que você vai dominar (HTML + CSS + JS + React)
          </span>
          <span className="rounded-md bg-[#c9a227]/10 px-2 py-0.5 font-mono text-[10px] text-[#e2c158]">
            Stack Completa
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
                  Função e Módulos — Módulos 7 e 10
                </span>
              )}
            </span>
            {'PainelLeads({ projetos '}
            <span
              className="relative inline-flex cursor-pointer items-center rounded-full bg-[#c9a227] px-1.5 py-0.5 text-[10px] font-bold text-[#0c0d11] transition hover:bg-[#e2c158]"
              onClick={() => setActiveTooltip(activeTooltip === 2 ? null : 2)}
              onMouseEnter={() => setActiveTooltip(2)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              ②
              {activeTooltip === 2 && (
                <span className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#c9a227]/40 bg-[#1c1f28] px-2.5 py-1 text-[11px] text-[#eae6da] shadow-xl">
                  Destructuring de Objetos — Módulo 8
                </span>
              )}
            </span>
            {` }) {
  // 1. Filtragem com método funcional (Módulo 6)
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
                  Array.filter — Módulo 6
                </span>
              )}
            </span>
            {`.filter(p => p.ativo);

  // 2. Renderização HTML5 Semântica com CSS Flexbox (Módulos 1 e 2)
  return (
    <section className="flex flex-col gap-4 p-6 bg-[#15171e]">
      <header className="flex justify-between items-center">
        <h2>Projetos Ativos ({ativos.length})</h2>
      </header>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                  Array.map dentro do JSX & DOM — Módulos 3, 6 e 10
                </span>
              )}
            </span>
            {`.map(p => (
          <li key={p.id} className="p-3 rounded-lg border border-[#c9a227]">
            <article>
              <h3>{p.nome}</h3>
              <p>{p.leads} leads cadastrados</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}`}
          </code>
        </pre>
        <p className="mt-3 text-[11px] text-[#5f5d57]">
          Passe o mouse ou clique nos círculos dourados para ver os módulos correspondentes.
        </p>
      </div>

      {/* Curriculum Track Grid */}
      <div className="mb-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#eae6da]">
              Grade Curricular Completa
            </h2>
            <p className="text-xs text-[#9c988c]">
              {totalModules} módulos com teoria objetiva, playground com dicas e quizzes
            </p>
          </div>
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
                  playTone(480 + m.num * 20, 0.06);
                }}
                className={`group cursor-pointer rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-xl ${
                  isDone
                    ? 'border-[#c9a227]/40 bg-gradient-to-br from-[#c9a227]/10 to-[#15171e]'
                    : 'border-[rgba(234,230,218,0.09)] bg-[#15171e] hover:border-[#c9a227]/40 hover:bg-[#1c1f28]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-lg font-bold text-[#c9a227]">
                      {String(m.num).padStart(2, '0')}
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-[#eae6da] group-hover:text-[#e2c158]">
                      {m.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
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
