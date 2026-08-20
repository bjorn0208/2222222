import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ModuleView } from './components/ModuleView';
import { CertificateModal } from './components/CertificateModal';
import { MODULES } from './data/courseData';
import { CourseProgress } from './types';
import { loadProgress, saveProgress, defaultProgress } from './utils/storage';
import { setSoundEnabled } from './utils/sound';

export default function App() {
  const [progress, setProgress] = useState<CourseProgress>(defaultProgress);
  const [currentView, setCurrentView] = useState<'home' | 'module'>('home');
  const [currentModuleNum, setCurrentModuleNum] = useState<number>(1);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  useEffect(() => {
    const loaded = loadProgress();
    setProgress(loaded);
    setSoundEnabled(loaded.soundOn);
  }, []);

  const handleSelectHome = () => {
    setCurrentView('home');
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModule = (num: number) => {
    setCurrentView('module');
    setCurrentModuleNum(num);
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    const nextSound = !progress.soundOn;
    setSoundEnabled(nextSound);
    const updated = { ...progress, soundOn: nextSound };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleCompleteQuiz = (moduleNum: number, score: string) => {
    const updated: CourseProgress = {
      ...progress,
      completed: {
        ...progress.completed,
        [moduleNum]: true,
      },
      scores: {
        ...progress.scores,
        [moduleNum]: score,
      },
    };
    setProgress(updated);
    saveProgress(updated);

    // Check if user completed all modules
    const allDone = MODULES.every((m) => updated.completed[m.num]);
    if (allDone && !showCertificate) {
      setTimeout(() => setShowCertificate(true), 800);
    }
  };

  const handleResetProgress = () => {
    const resetData: CourseProgress = {
      completed: {},
      scores: {},
      soundOn: progress.soundOn,
      userName: progress.userName || 'Marcos Pereira',
    };
    setProgress(resetData);
    saveProgress(resetData);
  };

  const handleUpdateName = (name: string) => {
    const updated = { ...progress, userName: name };
    setProgress(updated);
    saveProgress(updated);
  };

  const currentModule = MODULES.find((m) => m.num === currentModuleNum) || MODULES[0];

  return (
    <div className="flex min-h-screen bg-[#0c0d11] text-[#eae6da]">
      {/* Sidebar for Desktop & Drawer for Mobile */}
      <Sidebar
        currentView={currentView}
        currentModuleNum={currentModuleNum}
        progress={progress}
        isMobileOpen={isMobileOpen}
        onSelectHome={handleSelectHome}
        onSelectModule={handleSelectModule}
        onToggleSound={handleToggleSound}
        onOpenCertificate={() => setShowCertificate(true)}
        onResetProgress={handleResetProgress}
      />

      {/* Backdrop when mobile drawer is open */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Main Content Area with Universal Sticky Global Header */}
      <div className="flex flex-1 flex-col overflow-x-hidden">
        <Header
          isMobileOpen={isMobileOpen}
          onToggleMobile={() => setIsMobileOpen(!isMobileOpen)}
          progress={progress}
          onOpenCertificate={() => setShowCertificate(true)}
          currentView={currentView}
          currentModuleNum={currentModuleNum}
          onToggleSound={handleToggleSound}
        />

        <main id="main-content" className="flex-1 px-4 py-6 sm:px-8 sm:py-10">
          {currentView === 'home' ? (
            <HomeView
              progress={progress}
              onStartCourse={(num) => handleSelectModule(num)}
            />
          ) : (
            <ModuleView
              module={currentModule}
              progress={progress}
              onNavigateModule={(num) => handleSelectModule(num)}
              onCompleteQuiz={handleCompleteQuiz}
              onGoHome={handleSelectHome}
            />
          )}
        </main>
      </div>

      {/* Graduation Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          progress={progress}
          onClose={() => setShowCertificate(false)}
          onUpdateName={handleUpdateName}
        />
      )}
    </div>
  );
}
