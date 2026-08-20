import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, Sparkles, Code2, BookOpen, Lightbulb, PlayCircle } from 'lucide-react';
import { ModuleData, CourseProgress, Section } from '../types';
import { MODULES } from '../data/courseData';
import { Playground } from './Playground';
import { QuizEngine } from './QuizEngine';
import { CodeExplainer } from './CodeExplainer';
import { playTone } from '../utils/sound';

interface ModuleViewProps {
  module: ModuleData;
  progress: CourseProgress;
  onNavigateModule: (num: number) => void;
  onCompleteQuiz: (moduleNum: number, score: string) => void;
  onGoHome: () => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  progress,
  onNavigateModule,
  onCompleteQuiz,
  onGoHome
}) => {
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});
  const [playgroundCode, setPlaygroundCode] = useState<string>(
    module.practice && module.practice[0]?.starterCode
      ? module.practice[0].starterCode
      : "// Teste seu código aqui e clique em Rodar:\nconsole.log('Testando JS do Zero!');"
  );

  const currentIndex = MODULES.findIndex((m) => m.num === module.num);
  const prevModule = currentIndex > 0 ? MODULES[currentIndex - 1] : null;
  const nextModule = currentIndex < MODULES.length - 1 ? MODULES[currentIndex + 1] : null;

  const toggleSolution = (index: number) => {
    setOpenSolutions((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
    playTone(450, 0.04);
  };

  const handleLoadPracticeIntoPlayground = (starterCode?: string) => {
    if (starterCode) {
      setPlaygroundCode(starterCode);
      playTone(520, 0.05);
      const el = document.getElementById('js-playground-root');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  // Collect all practice hints for the playground
  const aggregatedHints = module.practice
    ? module.practice.flatMap((p) => p.hints || []).filter(Boolean)
    : [];

  const renderSection = (section: Section, idx: number) => {
    if (section.type === 'h2') {
      return (
        <h2 key={idx} className="font-display text-xl font-semibold text-[#eae6da] mt-8 mb-3">
          {section.text}
        </h2>
      );
    }

    if (section.type === 'code') {
      return (
        <div key={idx} className="my-4 overflow-hidden rounded-xl border border-[rgba(234,230,218,0.09)] border-l-2 border-l-[#c9a227] bg-[#15171e] p-4 shadow-sm">
          <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-[#eae6da]">
            <code>
              {section.text.split('\n').map((line, lineIdx) => {
                const commentIdx = line.indexOf('//');
                if (commentIdx === -1) {
                  return <div key={lineIdx}>{line}</div>;
                }
                const codePart = line.slice(0, commentIdx);
                const commentPart = line.slice(commentIdx);
                return (
                  <div key={lineIdx}>
                    <span>{codePart}</span>
                    <span className="text-[#5f5d57] italic">{commentPart}</span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>
      );
    }

    if (section.type === 'note') {
      return (
        <div key={idx} className="relative my-5 rounded-xl border border-[#c9a227]/20 bg-[#c9a227]/10 p-4 pl-10 text-xs leading-relaxed text-[#eae6da]">
          <span className="absolute left-3.5 top-3.5 text-base text-[#c9a227]">※</span>
          <div>{section.text}</div>
        </div>
      );
    }

    return (
      <p key={idx} className="my-3.5 text-sm leading-relaxed text-[#eae6da]/90">
        {section.text}
      </p>
    );
  };

  return (
    <div id={`module-page-${module.num}`} className="mx-auto max-w-[760px] py-4 sm:py-8">
      {/* Chapter Head */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em]">
          <span className="text-[#c9a227]">Módulo {module.num} de {MODULES.length}</span>
          {module.category && (
            <span className="rounded bg-[#c9a227]/20 px-2 py-0.5 text-[10px] text-[#e2c158]">
              {module.category}
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-4">
          <div className="font-display text-5xl font-bold tracking-tight text-[#c9a227]/20 sm:text-6xl select-none">
            {String(module.num).padStart(2, '0')}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold leading-tight text-[#eae6da] sm:text-3xl">
              {module.title}
            </h1>
            <p className="mt-1 text-sm text-[#9c988c]">{module.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Prose Content */}
      <div className="prose prose-invert max-w-none text-[#eae6da]">
        {module.sections.map(renderSection)}
      </div>

      {/* Practice Section */}
      {module.practice && module.practice.length > 0 && (
        <div id={`practice-section-${module.num}`} className="mt-10 border-t border-[rgba(234,230,218,0.09)] pt-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#c9a227]" />
              <h2 className="font-display text-xl font-semibold text-[#eae6da]">
                Exercícios Práticos
              </h2>
            </div>
            <span className="text-xs text-[#9c988c]">
              {module.practice.length} desafios
            </span>
          </div>

          <div className="space-y-3.5">
            {module.practice.map((item, idx) => {
              const isOpen = !!openSolutions[idx];

              return (
                <div
                  key={idx}
                  id={`practice-item-${module.num}-${idx}`}
                  className="rounded-xl border border-[rgba(234,230,218,0.09)] bg-[#15171e] p-4 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs leading-relaxed text-[#eae6da] flex-1">
                      <span className="mr-2 font-display text-sm font-semibold text-[#c9a227]">
                        {idx + 1}.
                      </span>
                      {item.task}
                    </p>

                    {item.starterCode && (
                      <button
                        onClick={() => handleLoadPracticeIntoPlayground(item.starterCode)}
                        title="Carregar no editor do playground"
                        className="inline-flex items-center gap-1 shrink-0 rounded-lg bg-[#1c1f28] px-2 py-1 text-[11px] font-medium text-[#c9a227] hover:bg-[#c9a227]/20 transition"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Testar no Playground</span>
                      </button>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      id={`sol-toggle-${module.num}-${idx}`}
                      onClick={() => toggleSolution(idx)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#c9a227] transition hover:text-[#e2c158]"
                    >
                      <span className={`transform transition-transform ${isOpen ? 'rotate-90' : ''}`}>
                        ▸
                      </span>
                      <span>{isOpen ? 'Ocultar Solução' : 'Ver Solução'}</span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-2.5 overflow-hidden rounded-lg border border-[rgba(234,230,218,0.08)] bg-[#0c0d11] p-3 text-xs">
                      <pre className="overflow-x-auto font-mono text-[12px] text-[#e2c158]">
                        <code>{item.solution}</code>
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive Playground with 30s inactivity hints */}
          <div className="mt-6">
            <Playground
              title={`Playground & Dicas — Módulo ${module.num}`}
              initialCode={playgroundCode}
              hints={aggregatedHints}
              moduleNum={module.num}
            />
          </div>
        </div>
      )}

      {/* AI Code Explainer if Module hasExplainer */}
      {module.hasExplainer && <CodeExplainer />}

      {/* Quiz Engine */}
      <QuizEngine
        moduleNum={module.num}
        questions={module.quiz}
        isFinal={module.isFinal}
        onComplete={(score) => onCompleteQuiz(module.num, score)}
      />

      {/* Footer Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-[rgba(234,230,218,0.09)] pt-6">
        {prevModule ? (
          <button
            id="prev-mod-btn"
            onClick={() => {
              onNavigateModule(prevModule.num);
              playTone(400, 0.05);
            }}
            className="flex items-center gap-1.5 rounded-xl border border-[rgba(234,230,218,0.1)] bg-[#15171e] px-4 py-2.5 text-xs font-medium text-[#eae6da] transition hover:border-[#c9a227]/40 hover:bg-[#1c1f28]"
          >
            <ChevronLeft className="h-4 w-4 text-[#c9a227]" />
            <span className="truncate max-w-[140px] sm:max-w-none">{prevModule.title}</span>
          </button>
        ) : (
          <button
            onClick={() => {
              onGoHome();
              playTone(400, 0.05);
            }}
            className="flex items-center gap-1.5 rounded-xl border border-[rgba(234,230,218,0.1)] bg-[#15171e] px-4 py-2.5 text-xs font-medium text-[#eae6da] transition hover:bg-[#1c1f28]"
          >
            <ChevronLeft className="h-4 w-4 text-[#c9a227]" />
            <span>Visão Geral</span>
          </button>
        )}

        {nextModule ? (
          <button
            id="next-mod-btn"
            onClick={() => {
              onNavigateModule(nextModule.num);
              playTone(500, 0.05);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-[#c9a227] px-4 py-2.5 text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158] active:scale-95"
          >
            <span className="truncate max-w-[140px] sm:max-w-none">{nextModule.title}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            id="finish-course-btn"
            onClick={() => {
              onGoHome();
              playTone(600, 0.08);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-[#c9a227] px-4 py-2.5 text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158]"
          >
            <span>Ver Resumo do Curso</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
