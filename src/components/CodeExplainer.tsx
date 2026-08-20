import React, { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, Upload, FileCode2, Copy, Check, Terminal, HelpCircle, Loader2 } from 'lucide-react';
import { playTone } from '../utils/sound';

const CODE_TEMPLATES = [
  {
    title: "Componente React (CRM)",
    code: `import React, { useState, useEffect } from 'react';

export default function ListaDeLeads({ leads = [] }) {
  const [busca, setBusca] = useState('');
  
  // Módulo 3: Filter & Map
  const leadsFiltrados = leads
    .filter(lead => lead?.ativo && lead?.nome?.toLowerCase().includes(busca.toLowerCase()))
    .map(lead => ({
      ...lead, // Módulo 5: Spread
      etiqueta: lead.score > 80 ? 'Quente' : 'Morno' // Módulo 2: Ternário
    }));

  return (
    <div className="card-leads">
      <input 
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar lead..."
      />
      <ul>
        {leadsFiltrados.map(({ id, nome, etiqueta }) => ( // Módulo 5: Destructuring
          <li key={id}>
            <strong>{nome}</strong> — <span>{etiqueta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`
  },
  {
    title: "Busca Assíncrona (Supabase)",
    code: `// Módulo 6: Código Assíncrono com async/await e try/catch
async function carregarMetricasCRM(userId) {
  try {
    const resposta = await fetch(\`/api/crm/stats?user=\${userId}\`, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (!resposta.ok) {
      throw new Error(\`Erro HTTP: \${resposta.status}\`);
    }

    const dados = await resposta.json();
    
    // Módulo 5: Optional Chaining e Destructuring
    const totalLeads = dados?.resumo?.totalLeads ?? 0;
    const taxaConversao = dados?.metricas?.conversao ?? '0%';

    return {
      sucesso: true,
      totalLeads,
      taxaConversao
    };
  } catch (erro) {
    console.error('Falha ao obter métricas:', erro.message);
    return { sucesso: false, erro: erro.message };
  }
}`
  }
];

export const CodeExplainer: React.FC = () => {
  const [code, setCode] = useState(CODE_TEMPLATES[0].code);
  const [question, setQuestion] = useState('');
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setCode(content);
        playTone(520, 0.08);
      }
    };
    reader.readAsText(file);
  };

  const handleExplain = async () => {
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    playTone(600, 0.08);

    try {
      const res = await fetch('/api/explain-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, question }),
      });

      if (!res.ok) {
        throw new Error(`Erro na API (${res.status})`);
      }

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setExplanation(data.text || 'Nenhuma explicação gerada.');
    } catch (err: unknown) {
      const error = err as Error;
      console.error('Error generating explanation:', error);
      setError(error.message || 'Não foi possível se conectar ao serviço de explicação.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!explanation) return;
    navigator.clipboard.writeText(explanation);
    setCopied(true);
    playTone(700, 0.06);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="ai-code-explainer-root" className="my-8 rounded-2xl border border-[#c9a227]/30 bg-[#15171e] p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(234,230,218,0.08)] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c9a227]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Leitor Inteligente com IA</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-[#eae6da]">
            Explicador de Código Linha a Linha
          </h3>
          <p className="mt-1 text-xs text-[#9c988c]">
            Cole trechos de projetos reais ou suba arquivos <code className="text-[#e2c158]">.js</code>/<code className="text-[#e2c158]">.jsx</code>/<code className="text-[#e2c158]">.tsx</code> para receber uma explicação detalhada conectada aos conceitos aprendidos no curso.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".js,.jsx,.ts,.tsx,.json,.txt"
            className="hidden"
          />
          <button
            id="upload-file-btn"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 rounded-lg border border-dashed border-[#c9a227]/40 bg-[#1c1f28] px-3 py-2 text-xs font-medium text-[#c9a227] transition hover:bg-[#c9a227]/10"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Carregar Arquivo</span>
          </button>
        </div>
      </div>

      {/* Preset template pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-[#5f5d57]">Carregar modelo de teste:</span>
        {CODE_TEMPLATES.map((tmpl, i) => (
          <button
            key={i}
            id={`tmpl-btn-${i}`}
            onClick={() => {
              setCode(tmpl.code);
              playTone(450, 0.05);
            }}
            className="flex items-center gap-1 rounded-md border border-[rgba(234,230,218,0.08)] bg-[#1c1f28] px-2.5 py-1 text-xs text-[#9c988c] transition hover:border-[#c9a227]/40 hover:text-[#eae6da]"
          >
            <FileCode2 className="h-3 w-3 text-[#c9a227]" />
            <span>{tmpl.title}</span>
          </button>
        ))}
      </div>

      {/* Code Textarea */}
      <div className="mt-4">
        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9c988c]">
          Trecho de Código JS / React
        </label>
        <textarea
          id="explainer-code-input"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="h-48 w-full rounded-xl border border-[rgba(234,230,218,0.1)] bg-[#0c0d11] p-4 font-mono text-xs leading-relaxed text-[#eae6da] outline-none focus:border-[#c9a227]/60"
          placeholder="// Cole seu código aqui..."
        />
      </div>

      {/* Specific Question Input (Optional) */}
      <div className="mt-3">
        <div className="relative flex items-center">
          <HelpCircle className="absolute left-3 h-4 w-4 text-[#5f5d57]" />
          <input
            id="explainer-question-input"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Dúvida específica opcional (ex: 'O que o spread ... está fazendo na linha 10?')"
            className="w-full rounded-lg border border-[rgba(234,230,218,0.08)] bg-[#1c1f28] py-2.5 pl-9 pr-4 text-xs text-[#eae6da] placeholder:text-[#5f5d57] focus:border-[#c9a227]/50 focus:outline-none"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] text-[#5f5d57]">
          ✨ Explicação didática conectada com os 8 módulos do curso.
        </span>

        <button
          id="btn-run-explanation"
          onClick={handleExplain}
          disabled={loading || !code.trim()}
          className="flex items-center gap-2 rounded-xl bg-[#c9a227] px-5 py-2.5 font-sans text-xs font-semibold text-[#0c0d11] transition hover:bg-[#e2c158] active:scale-95 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analisando código...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Explicar Código com IA</span>
            </>
          )}
        </button>
      </div>

      {/* Error display */}
      {error && (
        <div className="mt-4 rounded-xl border border-[#c1544a]/40 bg-[#c1544a]/10 p-4 text-xs text-[#c1544a]">
          <p className="font-semibold">Erro ao analisar:</p>
          <p className="mt-1">{error}</p>
        </div>
      )}

      {/* Output Explanation Card */}
      {explanation && (
        <div id="explainer-result-card" className="mt-6 overflow-hidden rounded-xl border border-[#c9a227]/30 bg-[#1c1f28] p-5 shadow-inner">
          <div className="mb-3 flex items-center justify-between border-b border-[rgba(234,230,218,0.08)] pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#e2c158]">
              <Terminal className="h-4 w-4" />
              <span>Explicação Pedagógica</span>
            </div>
            <button
              id="copy-explanation-btn"
              onClick={handleCopy}
              className="flex items-center gap-1 rounded-md border border-[rgba(234,230,218,0.08)] bg-[#15171e] px-2.5 py-1 text-xs text-[#9c988c] transition hover:text-[#eae6da]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-400" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          <div className="prose prose-invert max-w-none text-xs leading-relaxed text-[#eae6da]">
            <ReactMarkdown>{explanation}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};
