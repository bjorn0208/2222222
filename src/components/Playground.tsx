import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trash2, CheckCircle2, AlertTriangle, Code2, Lightbulb, Sparkles, ChevronDown, ChevronUp, Eye, Terminal } from 'lucide-react';
import { playTone } from '../utils/sound';

interface PlaygroundProps {
  initialCode?: string;
  title?: string;
  hints?: string[];
  moduleNum?: number;
}

const PRESET_SNIPPETS: { label: string; code: string }[] = [
  {
    label: "Map & Filter",
    code: `const projetos = [
  { nome: 'InstaCRM', ativo: true, leads: 140 },
  { nome: 'CodeLingo', ativo: true, leads: 85 },
  { nome: 'Vyra CRM AI', ativo: false, leads: 20 }
];

// 1. Filtrar ativos
const ativos = projetos.filter(p => p.ativo);

// 2. Mapear para texto formatado
const resumo = ativos.map(p => \`\${p.nome}: \${p.leads} leads\`);

console.log("Projetos Ativos:");
console.log(resumo);`
  },
  {
    label: "Destructuring & Spread",
    code: `const usuario = {
  nome: 'Marcos',
  role: 'Tech Lead',
  stack: ['React', 'Next.js', 'Node.js']
};

// Destructuring
const { nome, stack } = usuario;

// Spread para criar objeto imutável
const usuarioAtualizado = {
  ...usuario,
  stack: [...stack, 'TypeScript'],
  nivel: 'Senior'
};

console.log('Original:', usuario);
console.log('Atualizado:', usuarioAtualizado);`
  },
  {
    label: "Async / Fetch Test",
    code: `async function buscarLeadExemplo() {
  console.log("Iniciando requisição assíncrona...");
  
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await res.json();
    
    console.log(\`Lead carregado: \${user.name} (\${user.email})\`);
    console.log(\`Empresa: \${user.company?.name}\`);
  } catch (erro) {
    console.error("Erro na busca:", erro);
  }
}

buscarLeadExemplo();`
  },
  {
    label: "HTML & DOM",
    code: `// Criando e formatando estrutura HTML dinamicamente:
const leads = [
  { nome: 'Marcos Pereira', cargo: 'Tech Lead' },
  { nome: 'Ana Costa', cargo: 'Fullstack Dev' }
];

const cardsHTML = leads.map(l => \`
  <div style="border: 1px solid #c9a227; padding: 10px; margin-bottom: 8px; border-radius: 8px;">
    <h3 style="margin: 0; color: #c9a227;">\${l.nome}</h3>
    <p style="margin: 4px 0 0; color: #eae6da;">\${l.cargo}</p>
  </div>
\`).join('');

console.log("HTML Renderizado:");
console.log(cardsHTML);`
  }
];

const DEFAULT_HINTS = [
  "Lembre-se de utilizar console.log() para inspecionar os resultados e retornos de funções.",
  "Verifique se as variáveis declaradas com 'const' não estão sofrendo tentativa de reatribuição.",
  "Para manipular arrays sem modificar o original, prefira métodos imutáveis como .map() e .filter().",
  "Use crases (`` ` ``) para strings com interpolação de variáveis: `Olá, ${nome}`."
];

export const Playground: React.FC<PlaygroundProps> = ({
  initialCode = "// Escreva ou cole seu código JS aqui:\nconst nome = 'Marcos';\nconsole.log(`Olá, ${nome}!`);",
  title = "Playground Interativo",
  hints = [],
  moduleNum
}) => {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState<Array<{ type: 'log' | 'error' | 'warn' | 'info'; text: string; time: string }>>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'console' | 'preview'>('console');

  // Inactivity Timer State (30 seconds)
  const HINT_TIMEOUT_SECONDS = 30;
  const [inactiveSeconds, setInactiveSeconds] = useState(0);
  const [isHintUnlocked, setIsHintUnlocked] = useState(false);
  const [isHintExpanded, setIsHintExpanded] = useState(false);
  const [showUnlockNotice, setShowUnlockNotice] = useState(false);
  const lastActiveTimestamp = useRef<number>(Date.now());

  const currentHints = hints.length > 0 ? hints : DEFAULT_HINTS;

  // Reset inactivity timer on user interaction
  const resetInactivity = () => {
    lastActiveTimestamp.current = Date.now();
    setInactiveSeconds(0);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - lastActiveTimestamp.current) / 1000);
      setInactiveSeconds(elapsed);

      if (elapsed >= HINT_TIMEOUT_SECONDS && !isHintUnlocked) {
        setIsHintUnlocked(true);
        setIsHintExpanded(true);
        setShowUnlockNotice(true);
        playTone(587, 0.08, 'triangle', 0.05);
        setTimeout(() => playTone(880, 0.12, 'sine', 0.06), 100);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isHintUnlocked]);

  // Keep code in sync if initialCode changes externally
  useEffect(() => {
    setCode(initialCode);
    resetInactivity();
  }, [initialCode]);

  const handleManualUnlock = () => {
    setIsHintUnlocked(true);
    setIsHintExpanded(true);
    playTone(550, 0.06);
  };

  const runCode = () => {
    resetInactivity();
    setIsRunning(true);
    playTone(480, 0.08, 'sine', 0.05);

    const capturedLogs: Array<{ type: 'log' | 'error' | 'warn' | 'info'; text: string; time: string }> = [];
    const getTime = () => new Date().toLocaleTimeString('pt-BR', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const originalLog = console.log;
    const originalError = console.error;
    const originalWarn = console.warn;
    const originalInfo = console.info;

    const formatArg = (arg: unknown): string => {
      if (arg === null) return 'null';
      if (arg === undefined) return 'undefined';
      if (typeof arg === 'object') {
        try {
          return JSON.stringify(arg, null, 2);
        } catch {
          return String(arg);
        }
      }
      return String(arg);
    };

    console.log = (...args: unknown[]) => {
      capturedLogs.push({
        type: 'log',
        text: args.map(formatArg).join(' '),
        time: getTime()
      });
      originalLog(...args);
    };

    console.error = (...args: unknown[]) => {
      capturedLogs.push({
        type: 'error',
        text: args.map(formatArg).join(' '),
        time: getTime()
      });
      originalError(...args);
    };

    console.warn = (...args: unknown[]) => {
      capturedLogs.push({
        type: 'warn',
        text: args.map(formatArg).join(' '),
        time: getTime()
      });
      originalWarn(...args);
    };

    console.info = (...args: unknown[]) => {
      capturedLogs.push({
        type: 'info',
        text: args.map(formatArg).join(' '),
        time: getTime()
      });
      originalInfo(...args);
    };

    try {
      const isAsync = code.includes('await') || code.includes('async');
      if (isAsync) {
        const asyncFn = new Function(`return (async () => { ${code} })();`);
        Promise.resolve(asyncFn())
          .then((res) => {
            if (res !== undefined) {
              capturedLogs.push({
                type: 'info',
                text: `↩ Retorno: ${formatArg(res)}`,
                time: getTime()
              });
            }
            setLogs([...capturedLogs]);
          })
          .catch((err: Error) => {
            capturedLogs.push({
              type: 'error',
              text: `Erro de execução: ${err.message}`,
              time: getTime()
            });
            setLogs([...capturedLogs]);
          });
      } else {
        const fn = new Function(code);
        const res = fn();
        if (res !== undefined) {
          capturedLogs.push({
            type: 'info',
            text: `↩ Retorno: ${formatArg(res)}`,
            time: getTime()
          });
        }
        setLogs(capturedLogs);
      }
    } catch (err: unknown) {
      const error = err as Error;
      capturedLogs.push({
        type: 'error',
        text: `Erro de sintaxe ou execução: ${error.message}`,
        time: getTime()
      });
      setLogs(capturedLogs);
    } finally {
      console.log = originalLog;
      console.error = originalError;
      console.warn = originalWarn;
      console.info = originalInfo;
      setTimeout(() => setIsRunning(false), 150);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    resetInactivity();
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  };

  const secondsRemaining = Math.max(0, HINT_TIMEOUT_SECONDS - inactiveSeconds);
  const countdownProgressPercent = Math.min(100, Math.round(((HINT_TIMEOUT_SECONDS - secondsRemaining) / HINT_TIMEOUT_SECONDS) * 100));

  return (
    <div id="js-playground-root" className="my-6 overflow-hidden rounded-2xl border border-[rgba(234,230,218,0.12)] bg-[#15171e] shadow-2xl">
      {/* Playground Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(234,230,218,0.09)] bg-[#12141a] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#c9a227]/20 text-[#e2c158]">
            <Code2 className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#eae6da]">
            {title}
          </span>
        </div>

        {/* Preset Selectors */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <span className="mr-1 text-[11px] text-[#5f5d57]">Presets:</span>
          {PRESET_SNIPPETS.map((preset, idx) => (
            <button
              key={idx}
              id={`preset-btn-${idx}`}
              onClick={() => {
                setCode(preset.code);
                resetInactivity();
                playTone(400, 0.05);
              }}
              className="rounded-lg border border-[rgba(234,230,218,0.08)] bg-[#1c1f28] px-2.5 py-1 text-[11px] font-medium text-[#9c988c] transition hover:border-[#c9a227]/40 hover:text-[#eae6da]"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            id="pg-reset-btn"
            onClick={() => {
              setCode(initialCode);
              resetInactivity();
            }}
            title="Restaurar código inicial"
            className="flex items-center gap-1 rounded-lg border border-[rgba(234,230,218,0.08)] bg-[#1c1f28] px-2.5 py-1.5 text-xs text-[#9c988c] transition hover:text-[#eae6da]"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            id="pg-run-btn"
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 rounded-lg bg-[#c9a227] px-4 py-1.5 text-xs font-semibold text-[#0c0d11] shadow-md transition hover:bg-[#e2c158] active:scale-95 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Rodar</span>
            <span className="hidden text-[10px] opacity-75 sm:inline">(Ctrl+↵)</span>
          </button>
        </div>
      </div>

      {/* Inactivity Hint Status Strip */}
      <div className="border-b border-[rgba(234,230,218,0.08)] bg-[#181b24] px-4 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs">
            <div className={`flex h-5 w-5 items-center justify-center rounded-full transition-all ${
              isHintUnlocked
                ? 'bg-[#c9a227] text-[#0c0d11] animate-bounce'
                : 'bg-[#1c1f28] text-[#9c988c]'
            }`}>
              <Lightbulb className="h-3 w-3" />
            </div>

            {isHintUnlocked ? (
              <span className="font-sans text-xs font-semibold text-[#e2c158]">
                💡 Dicas de auxílio liberadas para este exercício!
              </span>
            ) : (
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9c988c]">
                <span>Dica inteligente em inatividade:</span>
                <span className="font-semibold text-[#eae6da]">{secondsRemaining}s</span>
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#1c1f28]">
                  <div
                    className="h-full bg-[#c9a227] transition-all duration-1000"
                    style={{ width: `${countdownProgressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!isHintUnlocked && (
              <button
                id="unlock-hint-now-btn"
                onClick={handleManualUnlock}
                className="text-[11px] font-medium text-[#c9a227] hover:underline"
              >
                Liberar dica agora
              </button>
            )}

            {isHintUnlocked && (
              <button
                id="toggle-hint-accordion-btn"
                onClick={() => {
                  setIsHintExpanded(!isHintExpanded);
                  playTone(450, 0.04);
                }}
                className="flex items-center gap-1 rounded-md bg-[#c9a227]/15 px-2.5 py-1 text-[11px] font-semibold text-[#e2c158] transition hover:bg-[#c9a227]/25"
              >
                <span>{isHintExpanded ? 'Ocultar Dicas' : 'Exibir Dicas'}</span>
                {isHintExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
            )}
          </div>
        </div>

        {/* Expanded Hint Content Panel */}
        {isHintUnlocked && isHintExpanded && (
          <div className="mt-2.5 rounded-xl border border-[#c9a227]/30 bg-[#12141a] p-3.5 text-xs text-[#eae6da] animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="mb-2 flex items-center justify-between border-b border-[rgba(234,230,218,0.08)] pb-1.5">
              <span className="font-display font-semibold text-[#c9a227]">
                Guia de Ajuda & Dicas Práticas {moduleNum ? `(Módulo ${moduleNum})` : ''}
              </span>
              <span className="text-[10px] font-mono text-[#9c988c]">
                {currentHints.length} orientações
              </span>
            </div>

            <ul className="space-y-1.5 pl-1">
              {currentHints.map((hintText, hIdx) => (
                <li key={hIdx} className="flex items-start gap-2 leading-relaxed text-[#eae6da]/90">
                  <span className="mt-0.5 font-bold text-[#c9a227]">•</span>
                  <span>{hintText}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Editor and Output / Sandbox split */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Editor Area */}
        <div className="border-b border-[rgba(234,230,218,0.09)] md:col-span-7 md:border-b-0 md:border-r">
          <textarea
            id="pg-code-textarea"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              resetInactivity();
            }}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            className="min-h-[220px] w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-relaxed text-[#eae6da] outline-none placeholder:text-[#5f5d57]"
            placeholder="// Digite código JavaScript ou HTML/CSS aqui..."
          />
        </div>

        {/* Console / Output Area */}
        <div className="flex flex-col bg-[#0c0d11]/80 md:col-span-5">
          <div className="flex items-center justify-between border-b border-[rgba(234,230,218,0.06)] px-3 py-2 text-[11px] text-[#5f5d57]">
            <div className="flex items-center gap-2">
              <Terminal className="h-3 w-3 text-[#c9a227]" />
              <span className="font-mono uppercase tracking-wider text-[#9c988c]">Console & Retornos</span>
            </div>

            {logs.length > 0 && (
              <button
                id="pg-clear-logs-btn"
                onClick={() => setLogs([])}
                className="flex items-center gap-1 text-[#9c988c] transition hover:text-[#c1544a]"
              >
                <Trash2 className="h-3 w-3" /> Limpar
              </button>
            )}
          </div>

          <div id="pg-output-container" className="flex-1 overflow-y-auto p-3 font-mono text-xs max-h-[340px]">
            {logs.length === 0 ? (
              <div className="flex h-full min-h-[140px] flex-col items-center justify-center text-center text-[#5f5d57]">
                <p className="italic">Clique em "Rodar" para executar o código.</p>
                <p className="mt-1 text-[11px]">Saídas de console.log e retornos aparecerão aqui.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className={`rounded-lg p-2 text-[12px] leading-relaxed ${
                      log.type === 'error'
                        ? 'border border-[#c1544a]/30 bg-[#c1544a]/10 text-[#c1544a]'
                        : log.type === 'warn'
                        ? 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                        : log.type === 'info'
                        ? 'border border-[#c9a227]/30 bg-[#c9a227]/10 text-[#e2c158]'
                        : 'border border-[rgba(234,230,218,0.06)] bg-[#15171e] text-[#eae6da]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {log.type === 'error' && <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                      {log.type === 'info' && <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                      <span className="text-[10px] text-[#5f5d57]">{log.time}</span>
                      <pre className="flex-1 whitespace-pre-wrap break-words font-mono">{log.text}</pre>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
