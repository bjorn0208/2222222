import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "5mb" }));

  // Shared Gemini client lazy initialization
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient && process.env.GEMINI_API_KEY) {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API Route: AI Code Explainer
  app.post("/api/explain-code", async (req, res) => {
    try {
      const { code, question } = req.body;
      if (!code || typeof code !== "string") {
        return res.status(400).json({ error: "Código é obrigatório para análise." });
      }

      const client = getGeminiClient();
      if (!client) {
        // Fallback if GEMINI_API_KEY is not yet configured
        return res.json({
          text: `### 🔍 Análise do Código (Modo Offline / Demonstração)\n\n**Resumo do Trecho:**\nIdentificamos ${code.split("\n").length} linhas de código.\n\n` +
            `**Destaques de Conceitos:**\n` +
            `- **Declarações:** Uso de variáveis e estruturas de controle.\n` +
            `- **Dica:** Para explicações personalizadas em tempo real com IA generativa, certifique-se de que a chave \`GEMINI_API_KEY\` está configurada no painel de Secrets.\n\n` +
            `\`\`\`javascript\n${code.slice(0, 300)}${code.length > 300 ? "\n// ..." : ""}\n\`\`\``,
        });
      }

      const promptText = question
        ? `Código a analisar:\n\`\`\`javascript\n${code}\n\`\`\`\n\nDúvida específica do aluno: "${question}"`
        : `Explique este código JavaScript/TypeScript:\n\`\`\`javascript\n${code}\n\`\`\``;

      const systemInstruction = `Você é um professor de JavaScript experiente, didático e empático explicando código para um aluno que está no curso "JavaScript do Zero". O aluno conhece os seguintes 8 módulos:
1. Fundamentos (variáveis const/let, tipos de dados, template literals)
2. Operadores e Condicionais (===, !==, &&, ||, if/else, operador ternário)
3. Arrays e Loops (for, .map(), .filter(), .forEach(), .length)
4. Funções (funções declaradas, arrow functions, parâmetros default, callbacks)
5. Objetos e Destructuring (dot notation, bracket notation, destructuring, spread ..., optional chaining ?.)
6. Assíncrono (Promises, async/await, fetch, try/catch)
7. Módulos & JSX (import/export, React, JSX, .map() gerando elementos)
8. Projeto Final / Leitura de código real

Estruture sua resposta de forma clara:
1. **Resumo Geral:** Uma ou duas frases explicando o objetivo do código.
2. **Passo a Passo / Anatomia:** Explique as partes principais conectando com os conceitos dos módulos (ex: "Aqui vemos um \`.map()\` do Módulo 3 transformando a lista...").
3. **Dicas e Boas Práticas:** Se houver algo interessante (ex: uso do optional chaining para evitar quebras, ou imutabilidade com spread), mencione brevemente.
Mantenha a explicação em português claro, direto e encorajador. Use formatação Markdown.`;

      const response = await client.models.generateContent({
        model: "gemini-3.7-flash",
        contents: promptText,
        config: {
          systemInstruction,
        },
      });

      const explanation = response.text || "Não foi possível gerar a explicação.";
      return res.json({ text: explanation });
    } catch (err: any) {
      console.error("Error in /api/explain-code:", err);
      return res.status(500).json({
        error: err.message || "Erro interno ao processar a explicação com IA.",
      });
    }
  });

  // Vite middleware in dev; static serving in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
