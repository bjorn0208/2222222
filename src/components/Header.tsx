import React from 'react';
import { Menu, X, Award } from 'lucide-react';
import { CourseProgress } from '../types';
import { MODULES } from '../data/courseData';

interface HeaderProps {
  isMobileOpen: boolean;
  onToggleMobile: () => void;
  progress: CourseProgress;
  onOpenCertificate: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMobileOpen,
  onToggleMobile,
  progress,
  onOpenCertificate
}) => {
  const completedCount = Object.keys(progress.completed).filter(
    (k) => progress.completed[Number(k)]
  ).length;
  const isAllDone = completedCount === MODULES.length;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[rgba(234,230,218,0.09)] bg-[#15171e]/90 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2">
        <button
          id="mobile-menu-toggle"
          onClick={onToggleMobile}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(234,230,218,0.1)] bg-[#1c1f28] text-[#c9a227]"
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <div>
          <span className="font-display text-sm font-bold tracking-wider text-[#c9a227]">
            JS do Zero
          </span>
          <span className="ml-2 font-mono text-[11px] text-[#9c988c]">
            {completedCount}/{MODULES.length}
          </span>
        </div>
      </div>

      {isAllDone && (
        <button
          id="mobile-cert-btn"
          onClick={onOpenCertificate}
          className="flex items-center gap-1.5 rounded-lg border border-[#c9a227]/40 bg-[#c9a227]/20 px-2.5 py-1.5 text-xs font-semibold text-[#e2c158]"
        >
          <Award className="h-3.5 w-3.5" />
          <span>Certificado</span>
        </button>
      )}
    </header>
  );
};
