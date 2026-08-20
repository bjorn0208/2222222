import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { HelpCircle, Check, X, Award, RotateCcw, Sparkles } from 'lucide-react';
import { QuizQuestion } from '../types';
import { soundCorrect, soundWrong, soundComplete, soundGraduation } from '../utils/sound';

interface QuizEngineProps {
  moduleNum: number;
  questions: QuizQuestion[];
  isFinal?: boolean;
  onComplete: (score: string) => void;
  initialAnswerState?: Record<number, number>;
}

const POSITIVE_FEEDBACKS = [
  'Isso aí! Mandou muito bem.',
  'Exato! Resposta impecável.',
  'Boa! Conceito dominado.',
  'Certinho! Segue o raciocínio.',
  'Excelente! Você pegou a essência.'
];

const NEGATIVE_FEEDBACKS = [
  'Quase lá! Dá uma olhada com atenção na explicação.',
  'Não foi dessa vez, mas faz parte do aprendizado.',
  'Repare no detalhe destacado na explicação.',
  'Boa tentativa! O conceito chave está explicado abaixo.'
];

export const QuizEngine: React.FC<QuizEngineProps> = ({
  moduleNum,
  questions,
  isFinal,
  onComplete,
  initialAnswerState = {}
}) => {
  const [answers, setAnswers] = useState<Record<number, number>>(initialAnswerState);
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [scoreText, setScoreText] = useState('');

  useEffect(() => {
    setAnswers(initialAnswerState);
    const answeredCount = Object.keys(initialAnswerState).length;
    if (answeredCount === questions.length && questions.length > 0) {
      let correct = 0;
      questions.forEach((q, i) => {
        if (initialAnswerState[i] === q.correct) correct++;
      });
      setScoreText(`${correct}/${questions.length}`);
      setIsCompleted(true);
    } else {
      setIsCompleted(false);
    }
  }, [moduleNum, initialAnswerState, questions]);

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    if (answers[qIdx] !== undefined) return; // Already answered

    const newAnswers = { ...answers, [qIdx]: optIdx };
    setAnswers(newAnswers);

    const isCorrect = optIdx === questions[qIdx].correct;
    if (isCorrect) {
      soundCorrect();
    } else {
      soundWrong();
    }

    // Check if all questions are answered
    if (Object.keys(newAnswers).length === questions.length) {
      let correctCount = 0;
      questions.forEach((q, i) => {
        if (newAnswers[i] === q.correct) correctCount++;
      });

      const score = `${correctCount}/${questions.length}`;
      setScoreText(score);
      setIsCompleted(true);
      onComplete(score);

      if (correctCount === questions.length) {
        soundGraduation();
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.65 },
            colors: ['#c9a227', '#e2c158', '#eae6da', '#ffffff']
          });
        } catch {
          // ignore
        }
      } else {
        soundComplete();
      }
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setShowHints({});
    setIsCompleted(false);
    setScoreText('');
  };

  const getRandomFeedback = (correct: boolean, qIdx: number) => {
    const list = correct ? POSITIVE_FEEDBACKS : NEGATIVE_FEEDBACKS;
    return list[qIdx % list.length];
  };

  return (
    <div id={`quiz-block-module-${moduleNum}`} className="mt-12 border-t border-[rgba(234,230,218,0.09)] pt-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c9a227]">
            <span className="h-[1px] w-5 bg-[#c9a227]/40" />
            <span>{isFinal ? 'Revisão Geral' : `Prova Prática — Módulo ${moduleNum}`}</span>
            <span className="h-[1px] w-5 bg-[#c9a227]/40" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#eae6da]">
            {isFinal ? 'Desafio de Validação do Curso' : 'Teste de Fixação Imediata'}
          </h2>
          <p className="mt-1 text-sm text-[#9c988c]">
            {questions.length} questões com feedback e explicações detalhadas em cada resposta.
          </p>
        </div>

        {isCompleted && (
          <button
            id={`retake-quiz-btn-${moduleNum}`}
            onClick={handleRetake}
            className="flex items-center gap-2 rounded-lg border border-[rgba(234,230,218,0.12)] bg-[#15171e] px-3.5 py-2 text-xs font-medium text-[#eae6da] transition hover:border-[#c9a227]/50 hover:bg-[#1c1f28]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#c9a227]" />
            <span>Tentar Novamente</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const selectedOpt = answers[qIdx];
          const hasAnswered = selectedOpt !== undefined;
          const isCorrect = selectedOpt === q.correct;
          const isHintOpen = !!showHints[qIdx];

          return (
            <div
              key={qIdx}
              id={`quiz-card-${moduleNum}-${qIdx}`}
              className="rounded-xl border border-[rgba(234,230,218,0.09)] bg-[#15171e] p-5 shadow-sm transition"
            >
              <div className="mb-2.5 flex items-start justify-between gap-3">
                <p className="text-[15px] font-medium leading-snug text-[#eae6da]">
                  <span className="mr-2 font-display text-base font-semibold text-[#c9a227]">
                    {qIdx + 1}.
                  </span>
                  {q.q}
                </p>
              </div>

              {/* Hint button if available and question not yet answered */}
              {q.hint && !hasAnswered && (
                <div className="mb-3">
                  <button
                    id={`hint-toggle-${moduleNum}-${qIdx}`}
                    onClick={() => setShowHints({ ...showHints, [qIdx]: !isHintOpen })}
                    className="inline-flex items-center gap-1.5 text-xs text-[#9c988c] underline underline-offset-4 transition hover:text-[#c9a227]"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{isHintOpen ? 'Esconder dica' : 'Precisa de uma dica?'}</span>
                  </button>
                  {isHintOpen && (
                    <div className="mt-2 rounded-lg border border-[#c9a227]/20 bg-[#c9a227]/10 p-3 text-xs leading-relaxed text-[#eae6da]">
                      <span className="font-semibold text-[#e2c158]">💡 Dica: </span>
                      {q.hint}
                    </div>
                  )}
                </div>
              )}

              {/* Options */}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-1">
                {q.opts.map((opt, optIdx) => {
                  let optStyle =
                    'border-[rgba(234,230,218,0.09)] bg-[#1c1f28] text-[#eae6da] hover:border-[#c9a227]/40 hover:bg-[#1c1f28]/80';

                  if (hasAnswered) {
                    if (optIdx === q.correct) {
                      optStyle = 'border-[#c9a227] bg-[#c9a227]/15 text-[#e2c158] font-medium shadow-sm';
                    } else if (optIdx === selectedOpt) {
                      optStyle = 'border-[#c1544a] bg-[#c1544a]/15 text-[#c1544a]';
                    } else {
                      optStyle = 'opacity-40 border-[rgba(234,230,218,0.05)] bg-[#15171e] text-[#9c988c]';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      id={`opt-btn-${moduleNum}-${qIdx}-${optIdx}`}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      disabled={hasAnswered}
                      className={`flex w-full items-center justify-between rounded-lg border p-3 text-left font-mono text-xs transition active:scale-[0.99] disabled:cursor-default ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && optIdx === q.correct && (
                        <Check className="h-4 w-4 shrink-0 text-[#e2c158]" />
                      )}
                      {hasAnswered && optIdx === selectedOpt && optIdx !== q.correct && (
                        <X className="h-4 w-4 shrink-0 text-[#c1544a]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Explanation */}
              {hasAnswered && (
                <div
                  id={`feedback-${moduleNum}-${qIdx}`}
                  className={`mt-4 rounded-lg p-3.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border border-[#c9a227]/30 bg-[#c9a227]/10 text-[#eae6da]'
                      : 'border border-[#c1544a]/30 bg-[#c1544a]/10 text-[#eae6da]'
                  }`}
                >
                  <div className="mb-1 font-semibold">
                    <span className={isCorrect ? 'text-[#e2c158]' : 'text-[#c1544a]'}>
                      {getRandomFeedback(isCorrect, qIdx)}
                    </span>
                  </div>
                  <p className="text-[#9c988c]">{q.explain}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion summary box */}
      {isCompleted && (
        <div
          id={`quiz-score-summary-${moduleNum}`}
          className="mt-6 rounded-xl border border-[#c9a227]/30 bg-gradient-to-br from-[#c9a227]/15 to-transparent p-6 text-center shadow-lg"
        >
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#c9a227]/20 text-[#e2c158]">
            <Award className="h-6 w-6" />
          </div>
          <div className="font-display text-3xl font-bold text-[#e2c158]">
            {scoreText}
          </div>
          <p className="mt-1 text-sm font-medium text-[#eae6da]">
            {isFinal
              ? 'Parabéns! Você completou a Prova Final do curso com sucesso!'
              : `Módulo ${moduleNum} concluído! Seu progresso foi salvo automaticamente.`}
          </p>
          <p className="mt-2 text-xs text-[#9c988c]">
            Continue para o próximo módulo ou revise os conceitos no Playground.
          </p>
        </div>
      )}
    </div>
  );
};
