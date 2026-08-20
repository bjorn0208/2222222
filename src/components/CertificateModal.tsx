import React, { useState } from 'react';
import { X, Award, CheckCircle, Printer, Sparkles } from 'lucide-react';
import { CourseProgress } from '../types';
import { MODULES } from '../data/courseData';

interface CertificateModalProps {
  progress: CourseProgress;
  onClose: () => void;
  onUpdateName: (name: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  progress,
  onClose,
  onUpdateName
}) => {
  const [userName, setUserName] = useState(progress.userName || 'Marcos Pereira');
  const today = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const totalModules = MODULES.length;
  const completedCount = Object.keys(progress.completed).filter(
    (k) => progress.completed[Number(k)]
  ).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0d11]/85 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#c9a227]/40 bg-[#15171e] p-6 shadow-2xl sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#9c988c] hover:bg-white/[0.05] hover:text-[#eae6da]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Certificate Display Area */}
        <div
          id="certificate-print-area"
          className="relative overflow-hidden rounded-xl border-2 border-[#c9a227]/50 bg-[#0c0d11] p-6 text-center shadow-inner sm:p-10"
        >
          {/* Decorative Corners */}
          <div className="absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-[#c9a227]" />
          <div className="absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-[#c9a227]" />
          <div className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-[#c9a227]" />
          <div className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-[#c9a227]" />

          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a227]/20 text-[#e2c158]">
            <Award className="h-8 w-8" />
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#c9a227]">
            Certificado de Excelência & Conclusão
          </span>

          <h2 className="mt-2 font-display text-2xl font-bold text-[#eae6da] sm:text-3xl">
            Desenvolvimento Web & JavaScript do Zero
          </h2>

          <p className="mt-4 text-xs text-[#9c988c]">
            Certificamos com distinção que o desenvolvedor
          </p>

          {/* Editable Name Field */}
          <div className="my-3">
            <input
              type="text"
              value={userName}
              onChange={(e) => {
                setUserName(e.target.value);
                onUpdateName(e.target.value);
              }}
              placeholder="Seu Nome Completo"
              className="w-full border-b border-[#c9a227]/60 bg-transparent text-center font-display text-2xl font-semibold text-[#e2c158] outline-none transition focus:border-[#e2c158]"
            />
            <span className="text-[10px] text-[#5f5d57]">Clique para editar o nome no certificado</span>
          </div>

          <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#9c988c]">
            Concluiu com êxito todos os {totalModules} módulos práticos do curso, dominando HTML5 Semântico,
            estilização moderna com CSS3 (Box Model, Flexbox e Grid), manipulação do DOM e eventos,
            fundamentos de JavaScript, métodos funcionais de array (.map, .filter, .reduce), funções,
            destructuring, spread, requisições assíncronas (async/await, fetch), arquitetura modular ES e JSX no React.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-[rgba(234,230,218,0.08)] pt-4 text-[10px] font-mono text-[#5f5d57]">
            <span className="inline-flex items-center gap-1 text-[#c9a227]">
              <CheckCircle className="h-3 w-3" /> {completedCount}/{totalModules} Módulos Aprovados
            </span>
            <span>•</span>
            <span>Emitido em: {today}</span>
            <span>•</span>
            <span className="text-[#e2c158]">JS do Zero Interactive Academy</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="mt-6 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#9c988c]">
            <Sparkles className="h-3.5 w-3.5 text-[#c9a227]" />
            Parabéns pela dedicação!
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-lg border border-[rgba(234,230,218,0.12)] bg-[#1c1f28] px-4 py-2 text-xs font-semibold text-[#eae6da] transition hover:border-[#c9a227]/50"
            >
              <Printer className="h-3.5 w-3.5 text-[#c9a227]" />
              <span>Imprimir / Salvar PDF</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-lg bg-[#c9a227] px-4 py-2 text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158]"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
