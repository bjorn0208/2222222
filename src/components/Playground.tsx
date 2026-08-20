import React, { useState } from 'react';
import { Play, RotateCcw, Trash2, CheckCircle2, AlertTriangle, Code2 } from 'lucide-react';
import { playTone } from '../utils/sound';

interface PlaygroundProps {
  initialCode?: string;
  title?: string;
}

const PRESET_SNIPPETS: { label: string; code: string }[] = [
  {
    label: "Map & Filter",
    code: `const projetos = [
  { nome: 'InstaCRM', ativo: true, leads: 140 },
  { nome: 'CodeLingo', ativo: true, leads: 85 },
  { nome: 'Vyra CRM AI', ativo: false, leads: 20 }
];

// 1. Filtrar ativos (Módulo 3)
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

// Destructuring (Módulo 5)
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
  }
];

export const Playground: React.FC<PlaygroundProps> = ({
  initialCode = "// Escreva ou cole seu código JS aqui:\nconst nome = 'Marcos';\nconsole.log(`Olá, ${nome}!`);",
  title = "Playground Interativo"
}) => {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState<Array<{ type: 'log' | 'error' | 'warn' | 'info'; text: string; time: string }>>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runCode = () => {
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
      // Async wrapper to support top-level await in the playground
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
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  };

  return (
    <div id="js-playground-root" className="my-6 overflow-hidden rounded-xl border border-[rgba(234,230,218,0.09)] bg-[#1c1f28] shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(234,230,218,0.09)] bg-[#15171e] px-4 py-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#c9a227]" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c988c]">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <span className="mr-1 text-[11px] text-[#5f5d57]">Exemplos:</span>
          {PRESET_SNIPPETS.map((preset, idx) => (
            <button
              key={idx}
              id={`preset-btn-${idx}`}
              onClick={() => {
                setCode(preset.code);
                playTone(400, 0.05);
              }}
              className="rounded-md border border-[rgba(234,230,218,0.07)] bg-[#1c1f28] px-2.5 py-1 text-[11px] font-medium text-[#9c988c] transition hover:border-[#c9a227]/40 hover:text-[#eae6da]"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            id="pg-reset-btn"
            onClick={() => setCode(initialCode)}
            title="Restaurar código inicial"
            className="flex items-center gap-1 rounded-md border border-[rgba(234,230,218,0.07)] bg-[#1c1f28] px-2.5 py-1.5 text-xs text-[#9c988c] transition hover:text-[#eae6da]"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            id="pg-run-btn"
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 rounded-md bg-[#c9a227] px-3.5 py-1.5 text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158] active:scale-95 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Rodar</span>
            <span className="hidden text-[10px] opacity-75 sm:inline">(Ctrl+↵)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Editor Area */}
        <div className="border-b border-[rgba(234,230,218,0.09)] md:col-span-7 md:border-b-0 md:border-r">
          <textarea
            id="pg-code-textarea"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            className="min-h-[160px] w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-relaxed text-[#eae6da] outline-none placeholder:text-[#5f5d57]"
            placeholder="// Digite código JavaScript aqui..."
          />
        </div>

        {/* Console Output Area */}
        <div className="flex flex-col bg-[#0c0d11]/70 md:col-span-5">
          <div className="flex items-center justify-between border-b border-[rgba(234,230,218,0.06)] px-3 py-1.5 text-[11px] text-[#5f5d57]">
            <span className="font-mono uppercase tracking-wider">Console Output</span>
            {logs.length > 0 && (
              <button
                id="pg-clear-logs-btn"
                onClick={() => setLogs([])}
                className="flex items-center gap-1 text-[#9c988c] hover:text-[#oxblood]"
              >
                <Trash2 className="h-3 w-3" /> Limpar
              </button>
            )}
          </div>

          <div id="pg-output-container" className="flex-1 overflow-y-auto p-3 font-mono text-xs">
            {logs.length === 0 ? (
              <div className="flex h-full min-h-[100px] flex-col items-center justify-center text-center text-[#5f5d57]">
                <p className="italic">Clique em "Rodar" para executar o código.</p>
                <p className="mt-1 text-[11px]">Saídas de console.log aparecerão aqui.</p>
              </div>
            ) : (
              <div className="space-y-1.5">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className={`rounded p-1.5 text-[12px] leading-relaxed ${
                      log.type === 'error'
                        ? 'border border-[#c1544a]/30 bg-[#c1544a]/10 text-[#c1544a]'
                        : log.type === 'warn'
                        ? 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                        : log.type === 'info'
                        ? 'text-[#e2c158]'
                        : 'text-[#eae6da]'
                    }`}
                  >
                    <div className="flex items-start gap-1.5">
                      {log.type === 'error' && <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />}
                      {log.type === 'info' && <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" />}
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
