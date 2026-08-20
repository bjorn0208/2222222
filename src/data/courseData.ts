import { ModuleData } from '../types';

export const MODULES: ModuleData[] = [
  {
    num: 1,
    title: "HTML5 Semântico & Estrutura Web",
    subtitle: "A espinha dorsal das páginas e aplicações web",
    category: "HTML",
    sections: [
      {
        type: 'p',
        text: "Toda aplicação web moderna — de um site simples até uma plataforma gigantesca em React ou Next.js — é estruturada em HTML (HyperText Markup Language). Se o JavaScript é o cérebro e o CSS é a roupa, o HTML é o esqueleto que sustenta tudo."
      },
      {
        type: 'h2',
        text: "Anatomia de uma Tag HTML"
      },
      {
        type: 'p',
        text: "As tags envolvem o conteúdo e dão significado a ele. A maioria possui abertura e fechamento, além de atributos que definem propriedades adicionais:"
      },
      {
        type: 'code',
        text: `<!-- Tag com abertura, fechamento e atributo de classe -->
<h1 class="titulo-principal">Olá, Mundo!</h1>

<!-- Tag auto-contida (não precisa de fechamento separado) -->
<img src="avatar.jpg" alt="Foto do perfil de Marcos" />
<input type="text" placeholder="Digite seu e-mail" />`
      },
      {
        type: 'h2',
        text: "HTML5 Semântico: Por que não usar apenas <div>?"
      },
      {
        type: 'p',
        text: "No passado, usava-se `<div>` para tudo. O HTML5 introduziu tags semânticas que comunicam o significado real do conteúdo para navegadores, motores de busca (Google/SEO) e leitores de tela para acessibilidade:"
      },
      {
        type: 'code',
        text: `<header>
  <nav>
    <a href="#home">Início</a>
    <a href="#projetos">Projetos</a>
  </nav>
</header>

<main>
  <section class="destaques">
    <article>
      <h2>InstaCRM 2.0</h2>
      <p>Plataforma de gestão de leads em tempo real.</p>
    </article>
  </section>
  <aside>
    <h3>Links Úteis</h3>
  </aside>
</main>

<footer>
  <p>&copy; 2026 JS do Zero. Todos os direitos reservados.</p>
</footer>`
      },
      {
        type: 'note',
        text: "Dica de ouro para React e SEO: usar `<button>` para botões clicáveis e `<a>` para navegação entre links é crucial. Nunca use uma `<div>` com evento de clique quando uma tag semântica já existe para essa função."
      },
      {
        type: 'h2',
        text: "Formulários e Inputs Modernos"
      },
      {
        type: 'p',
        text: "Formulários são a principal forma de capturar dados do usuário antes de enviá-los via JavaScript para uma API ou Supabase:"
      },
      {
        type: 'code',
        text: `<form id="form-cadastro">
  <label for="nome-input">Nome Completo:</label>
  <input id="nome-input" type="text" required placeholder="Ex: Marcos Pereira" />

  <label for="email-input">E-mail Profissional:</label>
  <input id="email-input" type="email" required placeholder="marcos@exemplo.com" />

  <label for="nivel-select">Nível de Experiência:</label>
  <select id="nivel-select">
    <option value="iniciante">Iniciante</option>
    <option value="intermediario">Intermediário</option>
    <option value="avancado">Avançado</option>
  </select>

  <button type="submit">Cadastrar Lead</button>
</form>`
      }
    ],
    practice: [
      {
        task: "Monte a estrutura básica de um cartão de projeto usando tags semânticas (<article>, <h2>, <p> e um <button>).",
        starterCode: `// Representação HTML em string ou criação de elementos:
const cartaoHTML = \`
<article class="projeto-card">
  <h2>InstaCRM</h2>
  <p>Gestor inteligente de clientes e leads.</p>
  <button type="button">Acessar Painel</button>
</article>
\`;

console.log("Estrutura do Cartão HTML:");
console.log(cartaoHTML);`,
        solution: `const cartaoHTML = \`<article class="projeto-card">\\n  <h2>InstaCRM</h2>\\n  <p>Gestor inteligente de clientes e leads.</p>\\n  <button type="button">Acessar Painel</button>\\n</article>\`;\nconsole.log(cartaoHTML);`,
        hints: [
          "Use a tag <article> como contêiner principal para dar valor semântico independente.",
          "Insira um <h2> para o título do projeto e um <p> para o texto descritivo.",
          "Finalize com um botão semântico: <button type=\"button\">Texto</button>."
        ]
      },
      {
        task: "Crie a estrutura de um formulário com campos de nome, e-mail e botão de envio.",
        starterCode: `const formHTML = \`
<form id="lead-form">
  <label for="nome">Nome:</label>
  <input type="text" id="nome" required placeholder="Seu nome" />

  <label for="email">E-mail:</label>
  <input type="email" id="email" required placeholder="seu@email.com" />

  <button type="submit">Enviar</button>
</form>
\`;

console.log(formHTML);`,
        solution: `const formHTML = \`<form id="lead-form">\\n  <label for="nome">Nome:</label>\\n  <input type="text" id="nome" required />\\n  <label for="email">E-mail:</label>\\n  <input type="email" id="email" required />\\n  <button type="submit">Enviar</button>\\n</form>\`;\nconsole.log(formHTML);`,
        hints: [
          "Lembre-se de vincular a tag <label for=\"id_do_campo\"> com o atributo id do <input> correspondente.",
          "O atributo type=\"email\" ativa a validação nativa do navegador para formato de e-mail.",
          "O botão principal do formulário deve ter type=\"submit\"."
        ]
      }
    ],
    quiz: [
      {
        q: "Qual tag HTML5 é a mais adequada e semântica para agrupar links de navegação do site?",
        opts: ["<nav>", "<section>", "<div>", "<menu-bar>"],
        correct: 0,
        explain: "<nav> é a tag semântica padrão do HTML5 desenhada especificamente para abrigar blocos de navegação principal e secundária.",
        hint: "A palavra vem de 'navegação'."
      },
      {
        q: "Qual a finalidade primordial do atributo `alt` na tag `<img>`?",
        opts: [
          "Alterar a altura da imagem",
          "Fornecer um texto descritivo alternativo para acessibilidade (leitores de tela) e caso a imagem não carregue",
          "Mudar a cor de fundo",
          "Definir a animação do elemento"
        ],
        correct: 1,
        explain: "O atributo 'alt' descreve o conteúdo visual da imagem para pessoas com deficiência visual e é essencial para SEO e acessibilidade.",
        hint: "Pense em usuários com deficiência visual usando leitores de tela."
      },
      {
        q: "Qual atributo garante que um campo de texto não seja enviado em branco pelo formulário?",
        opts: ["readonly", "disabled", "required", "mandatory"],
        correct: 2,
        explain: "O atributo booleano 'required' aciona a validação nativa do navegador, impedindo o envio do formulário sem preenchimento.",
        hint: "Palavra em inglês para 'obrigatório'."
      },
      {
        q: "Por que devemos priorizar tags semânticas (<header>, <main>, <article>) em vez de <div> genéricas?",
        opts: [
          "Porque o código fica mais leve no disco",
          "Para melhorar SEO, acessibilidade, legibilidade e estrutura lógica do documento",
          "Divs foram descontinuadas pelo W3C",
          "Apenas por exigência visual do CSS"
        ],
        correct: 1,
        explain: "O HTML semântico fornece contexto real para mecanismos de busca e tecnologias assistivas, tornando a aplicação acessível e bem indexada."
      }
    ]
  },
  {
    num: 2,
    title: "CSS3 Moderno, Flexbox & Grid",
    subtitle: "Estilização, Box Model, layouts responsivos e alinhamento",
    category: "CSS",
    sections: [
      {
        type: 'p',
        text: "O CSS (Cascading Style Sheets) transforma a estrutura crua do HTML em interfaces elegantes, com cores, tipografia equilibrada, espaçamento harmônico e layouts que se adaptam a celulares, tablets e monitores ultrawide."
      },
      {
        type: 'h2',
        text: "O Box Model: A base de todo layout"
      },
      {
        type: 'p',
        text: "Todo elemento no navegador é uma caixa retangular composta por 4 camadas: Conteúdo (Content), Espaçamento interno (Padding), Borda (Border) e Margem externa (Margin)."
      },
      {
        type: 'code',
        text: `/* Regra fundamental de todo projeto moderno */
*, *::before, *::after {
  box-sizing: border-box; /* O padding e borda não estouram a largura da caixa */
  margin: 0;
  padding: 0;
}

.cartao {
  width: 320px;
  padding: 24px;          /* Espaço interno */
  border: 1px solid #c9a227; /* Borda dourada */
  margin: 16px auto;      /* Margem externa centralizada */
  border-radius: 12px;
  background-color: #15171e;
  color: #eae6da;
}`
      },
      {
        type: 'h2',
        text: "Flexbox: Alinhamento perfeito em 1 dimensão (linha ou coluna)"
      },
      {
        type: 'p',
        text: "Flexbox é a ferramenta mais utilizada no dia a dia para alinhar botões, barras de navegação, cards e ícones:"
      },
      {
        type: 'code',
        text: `.barra-navegacao {
  display: flex;
  justify-content: space-between; /* Distribui itens nas extremidades */
  align-items: center;            /* Centraliza na vertical */
  gap: 16px;                      /* Espaço uniforme entre os filhos */
}

.coluna-centralizada {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}`
      },
      {
        type: 'h2',
        text: "CSS Grid: Layouts bidimensionais robustos"
      },
      {
        type: 'p',
        text: "Quando você precisa organizar itens em linhas E colunas simultaneamente (como um catálogo de produtos, galeria ou dashboard):"
      },
      {
        type: 'code',
        text: `.grid-dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}`
      },
      {
        type: 'note',
        text: "No Tailwind CSS (que você vê no React), essas regras viram classes utilitárias diretas: `flex justify-between items-center gap-4` ou `grid grid-cols-1 md:grid-cols-3 gap-6`."
      }
    ],
    practice: [
      {
        task: "Escreva as regras CSS para centralizar um elemento perfeitamente no meio da tela usando Flexbox.",
        starterCode: `const cssCentralizar = \`
.container-centro {
  display: flex;
  justify-content: center; /* Alinhamento horizontal */
  align-items: center;     /* Alinhamento vertical */
  min-height: 100vh;
}
\`;

console.log("CSS de Centralização Perfeita:");
console.log(cssCentralizar);`,
        solution: `const css = \`.centro { display: flex; justify-content: center; align-items: center; min-height: 100vh; }\`;\nconsole.log(css);`,
        hints: [
          "Defina 'display: flex' no contêiner pai.",
          "Use 'justify-content: center' para o eixo principal (horizontal por padrão).",
          "Use 'align-items: center' para o eixo transversal (vertical)."
        ]
      },
      {
        task: "Crie uma regra CSS Grid com 3 colunas de larguras iguais e espaçamento de 16px.",
        starterCode: `const cssGrid = \`
.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
\`;

console.log(cssGrid);`,
        solution: `const cssGrid = \`.galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\`;\nconsole.log(cssGrid);`,
        hints: [
          "Defina 'display: grid'.",
          "Use 'grid-template-columns: repeat(3, 1fr)' ou '1fr 1fr 1fr'.",
          "Defina o espaçamento entre as células com 'gap: 16px'."
        ]
      }
    ],
    quiz: [
      {
        q: "No CSS Box Model, qual propriedade cria o espaçamento INTERNO entre o conteúdo e a borda?",
        opts: ["margin", "padding", "gap", "outline"],
        correct: 1,
        explain: "Padding é o espaçamento interno que empurra a borda para longe do conteúdo.",
        hint: "Pense na almofada interna da caixa."
      },
      {
        q: "No Flexbox, qual propriedade alinha os itens ao longo do eixo principal (horizontal por padrão)?",
        opts: ["align-items", "justify-content", "flex-wrap", "align-content"],
        correct: 1,
        explain: "justify-content alinha e distribui os itens filhos ao longo do eixo principal (main axis).",
        hint: "Começa com 'justify-'."
      },
      {
        q: "Qual a função da propriedade `box-sizing: border-box` no CSS?",
        opts: [
          "Faz com que width e height incluam padding e border no cálculo do tamanho total da caixa",
          "Remove todas as margens automaticamente",
          "Deixa a borda invisível",
          "Transforma o elemento em um botão"
        ],
        correct: 0,
        explain: "Com border-box, definir width: 300px garante que a caixa nunca passará de 300px, mesmo que você adicione padding ou bordas."
      },
      {
        q: "O que a unidade `1fr` representa no CSS Grid?",
        opts: [
          "1 frame por segundo",
          "1 fração do espaço livre disponível na grade",
          "1 fonte de tamanho relativo",
          "1 pixel fixo"
        ],
        correct: 1,
        explain: "'fr' (fractional unit) representa uma fração proporcional do espaço disponível no contêiner da grade."
      }
    ]
  },
  {
    num: 3,
    title: "DOM & Conexão do JS com HTML/CSS",
    subtitle: "Manipulando elementos, capturando cliques e eventos no navegador",
    category: "DOM",
    sections: [
      {
        type: 'p',
        text: "O DOM (Document Object Model) é a ponte que conecta o JavaScript ao HTML e CSS. Quando o navegador carrega sua página HTML, ele cria uma árvore de objetos em memória. Com o JavaScript, você pode ler, alterar, adicionar e remover qualquer elemento dinamicamente."
      },
      {
        type: 'h2',
        text: "Selecionando Elementos da Página"
      },
      {
        type: 'p',
        text: "A forma moderna e universal de selecionar elementos em JS é através de `querySelector` e `querySelectorAll`, usando os mesmos seletores que você já conhece do CSS:"
      },
      {
        type: 'code',
        text: `// Seleciona o primeiro elemento que bate com o seletor CSS
const titulo = document.querySelector('#titulo-principal');
const botao = document.querySelector('.btn-salvar');

// Seleciona TODOS os elementos daquele tipo e devolve uma NodeList
const todosItens = document.querySelectorAll('.item-lista');
console.log('Total de itens encontrados:', todosItens.length);`
      },
      {
        type: 'h2',
        text: "Alterando Texto, HTML e Classes CSS"
      },
      {
        type: 'code',
        text: `// Alterar o texto interno de forma segura
titulo.textContent = 'Novo Título Dinâmico!';

// Alterar classes CSS para mudar o estilo visual
botao.classList.add('ativo');
botao.classList.remove('desabilitado');
botao.classList.toggle('modo-escuro'); // adiciona se não tiver, remove se tiver`
      },
      {
        type: 'h2',
        text: "Escutando Eventos: Cliques, Digitação e Formulários"
      },
      {
        type: 'p',
        text: "Todo clique de botão, tecla digitada ou submissão de formulário dispara um evento no navegador. Você 'escuta' esses eventos com `addEventListener`:"
      },
      {
        type: 'code',
        text: `const btn = document.querySelector('#btn-contador');
let contador = 0;

btn.addEventListener('click', (evento) => {
  contador++;
  btn.textContent = \`Cliques: \${contador}\`;
  console.log('Botão clicado!', contador);
});

// Capturando envio de formulário sem recarregar a página:
const form = document.querySelector('#meu-form');
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Impede o recarregamento padrão da página
  console.log('Dados prontos para envio ao banco!');
});`
      },
      {
        type: 'note',
        text: "Conexão com React: no React, você não precisa fazer `document.querySelector` manualmente porque o React gerencia o DOM de forma declarativa via State (useState) e JSX (`onClick={handleClick}`). Entender o DOM nativo é o que faz você entender por que o React funciona tão bem!"
      }
    ],
    practice: [
      {
        task: "Simule a seleção de um botão e a adição de um ouvinte de evento de clique em JavaScript.",
        starterCode: `// Simulação em JavaScript:
const mockElement = {
  textContent: 'Clique aqui',
  classList: {
    classes: [],
    add(cls) { this.classes.push(cls); }
  },
  addEventListener(event, callback) {
    console.log(\`Ouvinte registrado para o evento: \${event}\`);
    // Simulando o disparo do clique:
    callback({ target: this });
  }
};

mockElement.addEventListener('click', (e) => {
  mockElement.textContent = 'Clicado com sucesso!';
  mockElement.classList.add('ativo');
  console.log('Novo texto:', mockElement.textContent);
  console.log('Classes:', mockElement.classList.classes);
});`,
        solution: `mockElement.addEventListener('click', (e) => { mockElement.textContent = 'Clicado!'; mockElement.classList.add('ativo'); });`,
        hints: [
          "Use a função addEventListener passando o nome do evento ('click') e uma função callback.",
          "Dentro do callback, você pode alterar propriedades como textContent e chamar classList.add()."
        ]
      }
    ],
    quiz: [
      {
        q: "Qual método do JavaScript moderno é usado para selecionar o primeiro elemento que combina com um seletor CSS?",
        opts: ["document.find()", "document.querySelector()", "document.select()", "document.getElement()"],
        correct: 1,
        explain: "document.querySelector() aceita qualquer seletor CSS válido (.classe, #id, tag[attr]) e devolve o primeiro elemento correspondente.",
        hint: "Tem 'QuerySelector' no nome."
      },
      {
        q: "O que a instrução `e.preventDefault()` faz dentro do ouvinte de evento de um formulário?",
        opts: [
          "Exclui o formulário",
          "Impede o comportamento padrão do navegador de recarregar a página",
          "Limpa a memória do computador",
          "Fecha a aba do navegador"
        ],
        correct: 1,
        explain: "e.preventDefault() cancela a ação padrão do evento no navegador, permitindo que o JS trate os dados via fetch/API sem refresh.",
        hint: "Pense em 'prevenir a ação padrão'."
      },
      {
        q: "Qual propriedade é a mais recomendada para alterar apenas o texto visível de um elemento com segurança?",
        opts: ["innerHTML", "textContent", "sourceText", "bodyText"],
        correct: 1,
        explain: "textContent altera apenas o texto sem interpretar código HTML, evitando riscos de segurança de injeção de script (XSS).",
        hint: "Começa com 'text...'."
      },
      {
        q: "Como você adiciona uma classe CSS chamada 'destaque' a um elemento capturado na variável `card`?",
        opts: [
          "card.addClass('destaque')",
          "card.classList.add('destaque')",
          "card.classes = 'destaque'",
          "card.style.class = 'destaque'"
        ],
        correct: 1,
        explain: "A API moderna classList possui métodos dedicados como .add(), .remove() e .toggle() para manipulação limpa de classes CSS."
      }
    ]
  },
  {
    num: 4,
    title: "Fundamentos do JavaScript",
    subtitle: "Variáveis (const, let), tipos primitivos e template literals",
    category: "JS",
    sections: [
      {
        type: 'p',
        text: "JavaScript é a linguagem de programação da Web. Ele roda no navegador do usuário e também no servidor (Node.js/Next.js/Supabase Edge Functions). Dominar variáveis e tipos primitivos é o alicerce de qualquer lógica."
      },
      {
        type: 'h2',
        text: "Variáveis: const vs let"
      },
      {
        type: 'p',
        text: "Variáveis são contêineres nomeados para armazenar dados na memória do computador:"
      },
      {
        type: 'code',
        text: `let leadsCount = 140;       // 'let' permite reatribuição de valor
leadsCount = 141;           // Válido!

const nomeEmpresa = 'Vyra'; // 'const' cria uma referência constante
// nomeEmpresa = 'Outra';   // Erro! Não pode ser reatribuída`
      },
      {
        type: 'p',
        text: "Regra profissional: Use `const` por padrão em 95% dos casos. Só use `let` quando o valor realmente for sofrer mutação (como contadores ou acumuladores). Nunca use o antigo `var`."
      },
      {
        type: 'h2',
        text: "Tipos Primitivos do JavaScript"
      },
      {
        type: 'code',
        text: `const nome = 'Marcos';       // String (texto)
const score = 98.5;           // Number (números inteiros ou decimais)
const estaAtivo = true;       // Boolean (true ou false)
const semValor = null;        // Null (ausência intencional de valor)
let naoDefinido;              // Undefined (ainda não recebeu valor)
const idUnico = Symbol('id'); // Symbol (identificador único)`
      },
      {
        type: 'note',
        text: "Diferença vital: `undefined` significa que a variável existe mas ainda não foi preenchida. `null` é um valor intencionalmente atribuído pelo desenvolvedor para dizer 'aqui está vazio'."
      },
      {
        type: 'h2',
        text: "Template Literals com Crases (`` ` ``)"
      },
      {
        type: 'p',
        text: "Template literals facilitam a interpolação de variáveis e expressões dinâmicas sem precisar ficar concatenando com `+`:"
      },
      {
        type: 'code',
        text: `const dev = 'Marcos';
const cargo = 'Tech Lead';
const anoAtual = 2026;

// Interpolação com \${expressao}
const bio = \`Dev: \${dev} | Cargo: \${cargo} | Ativo em: \${anoAtual}\`;
console.log(bio);`
      }
    ],
    practice: [
      {
        task: "Declare uma `const nome` com seu nome, uma `let idade` e imprima uma frase usando Template Literals com crases.",
        starterCode: `// Crie as variáveis e a template literal:
const nome = 'Marcos';
let idade = 30;

const apresentacao = \`Olá, meu nome é \${nome} e tenho \${idade} anos.\`;
console.log(apresentacao);`,
        solution: `const nome = 'Marcos';\\nlet idade = 30;\\nconst frase = \\\`Olá, meu nome é \\\${nome} e tenho \\\${idade} anos.\\\`;\\nconsole.log(frase);`,
        hints: [
          "Use a palavra-chave 'const' para o nome e 'let' para a idade.",
          "Abra a string com crases (backticks `) em vez de aspas normais.",
          "Use ${nome} e ${idade} dentro das crases para encaixar as variáveis."
        ]
      }
    ],
    quiz: [
      {
        q: "Qual das opções abaixo é verdadeira sobre a declaração `const`?",
        opts: [
          "Pode ser reatribuída a qualquer momento",
          "Não pode ser reatribuída depois de inicializada",
          "Só aceita números inteiros",
          "É idêntica ao antigo `var`"
        ],
        correct: 1,
        explain: "const cria uma variável cuja ligação (binding) é imutável, impedindo reatribuição com o operador de igualdade.",
        hint: "Pense na palavra 'constante'."
      },
      {
        q: "Qual é a forma correta de interpolar uma variável dentro de uma Template Literal?",
        opts: ["'Olá ' + [nome]", "`Olá ${nome}`", "'Olá {{nome}}'", "`Olá %(nome)`"],
        correct: 1,
        explain: "Template literals usam crases delimitadoras e a sintaxe ${identificador} para injeção de valores.",
        hint: "Procure a opção que usa crases (`) e o símbolo do cifrão ($)."
      },
      {
        q: "O que a instrução `typeof []` retorna em JavaScript?",
        opts: ["'array'", "'object'", "'list'", "'undefined'"],
        correct: 1,
        explain: "Em JavaScript, arrays são objetos especializados sob o capô, por isso typeof retorna 'object'. Para validar arrays usamos Array.isArray().",
        hint: "Uma clássica peculiaridade histórica do JS."
      }
    ]
  },
  {
    num: 5,
    title: "Operadores & Condicionais",
    subtitle: "Igualdade estrita (===), operadores lógicos, if/else e ternários",
    category: "JS",
    sections: [
      {
        type: 'p',
        text: "Toda decisão lógica no código — como exibir um botão apenas para usuários logados, validar se um lead está qualificado ou calcular descontos — depende de operadores e estruturas condicionais."
      },
      {
        type: 'h2',
        text: "Comparação Estrita (===) vs Coerção (==)"
      },
      {
        type: 'code',
        text: `console.log(10 === 10);   // true  (mesmo valor, mesmo tipo)
console.log(10 === '10'); // false (number !== string - SEGURO!)
console.log(10 == '10');  // true  (PERIGO: faz conversão implícita oculta)`
      },
      {
        type: 'note',
        text: "Regra profissional: Use SEMPRE `===` (igualdade estrita) e `!==`. O `==` duplo tenta converter tipos magicamente e gera bugs gravíssimos em sistemas reais."
      },
      {
        type: 'h2',
        text: "Operadores Lógicos: &&, || e !"
      },
      {
        type: 'code',
        text: `const estaLogado = true;
const ehAdmin = false;

// E (AND) - precisa que AMBOS sejam verdadeiros
const podeAcessarPainel = estaLogado && ehAdmin; // false

// OU (OR) - basta UM ser verdadeiro
const temAcessoBasico = estaLogado || ehAdmin;  // true

// NÃO (NOT) - inverte o valor booleano
const precisaLogin = !estaLogado;               // false`
      },
      {
        type: 'h2',
        text: "Operador Ternário: O if/else conciso em uma linha"
      },
      {
        type: 'p',
        text: "Sintaxe: `condicao ? valorSeVerdadeiro : valorSeFalso`. É a forma universal de renderizar elementos condicionais no React:"
      },
      {
        type: 'code',
        text: `const statusLead = 'qualificado';
const mensagem = statusLead === 'qualificado' ? 'Enviar proposta' : 'Nutrir lead';
console.log(mensagem);`
      }
    ],
    practice: [
      {
        task: "Crie uma verificação com operador ternário que define o plano como 'Premium' se leads > 100, ou 'Básico' caso contrário.",
        starterCode: `const totalLeads = 150;
const tipoPlano = totalLeads > 100 ? 'Premium' : 'Básico';

console.log(\`Plano selecionado: \${tipoPlano}\`);`,
        solution: `const totalLeads = 150;\\nconst tipoPlano = totalLeads > 100 ? 'Premium' : 'Básico';\\nconsole.log(tipoPlano);`,
        hints: [
          "Estrutura do ternário: (condição) ? 'resultado se true' : 'resultado se false'.",
          "Teste com totalLeads = 150 para confirmar se retorna 'Premium'."
        ]
      }
    ],
    quiz: [
      {
        q: "Por que devemos sempre preferir `===` em vez de `==` no JavaScript?",
        opts: [
          "Porque === roda 50x mais rápido no processador",
          "Porque === compara valor e tipo sem fazer conversões implícitas arriscadas",
          "Porque == foi proibido na versão ES6",
          "Não há nenhuma diferença prática"
        ],
        correct: 1,
        explain: "A igualdade estrita === evita coerções de tipo imprevisíveis, garantindo consistência e prevenindo bugs lógicos."
      },
      {
        q: "O que a expressão `true && 'Acesso Permitido'` retorna em JS?",
        opts: ["true", "'Acesso Permitido'", "false", "undefined"],
        correct: 1,
        explain: "Em JavaScript, o operador && avalia a expressão e retorna o valor do último operando truthy avaliado (muito usado no React para renderização condicional).",
        hint: "Pense na sintaxe `{isOpen && <Modal />}` do React."
      }
    ]
  },
  {
    num: 6,
    title: "Arrays, Métodos Modernos & Loops",
    subtitle: ".map(), .filter(), .reduce() e iterações funcionais",
    category: "JS",
    sections: [
      {
        type: 'p',
        text: "Arrays são listas ordenadas de itens. Em aplicações reais (CRM, e-commerce, painéis de métricas), você passa 80% do tempo transformando e filtrando listas de dados que vieram do banco."
      },
      {
        type: 'h2',
        text: ".map() — Transformar cada item em algo novo"
      },
      {
        type: 'p',
        text: "O `.map()` percorre cada item do array e devolve um **novo array** com o resultado da transformação, mantendo o tamanho original:"
      },
      {
        type: 'code',
        text: `const precos = [100, 250, 400];
// Aplicando 10% de desconto em todos os preços
const precosComDesconto = precos.map(p => p * 0.9);
console.log(precosComDesconto); // [90, 225, 360]`
      },
      {
        type: 'h2',
        text: ".filter() — Selecionar apenas os itens aprovados"
      },
      {
        type: 'p',
        text: "O `.filter()` avalia uma condição booleana para cada item e devolve um **novo array contendo apenas os itens que retornaram true**:"
      },
      {
        type: 'code',
        text: `const projetos = [
  { nome: 'InstaCRM', ativo: true, leads: 140 },
  { nome: 'CodeLingo', ativo: true, leads: 85 },
  { nome: 'Vyra Legacy', ativo: false, leads: 10 }
];

const ativos = projetos.filter(p => p.ativo);
console.log(ativos); // apenas InstaCRM e CodeLingo`
      },
      {
        type: 'h2',
        text: ".reduce() — Reduzir um array a um único valor"
      },
      {
        type: 'code',
        text: `// Somando todos os leads da empresa:
const totalLeads = projetos.reduce((acumulador, p) => acumulador + p.leads, 0);
console.log('Total de leads capturados:', totalLeads); // 235`
      }
    ],
    practice: [
      {
        task: "Dado um array de números [10, 20, 30, 40, 50], use .filter() para pegar números maiores que 25 e depois use .map() para dobrá-los.",
        starterCode: `const numeros = [10, 20, 30, 40, 50];

// Encadeando filter e map:
const resultado = numeros
  .filter(n => n > 25)
  .map(n => n * 2);

console.log('Filtrados e dobrados:', resultado);`,
        solution: `const numeros = [10, 20, 30, 40, 50];\\nconst res = numeros.filter(n => n > 25).map(n => n * 2);\\nconsole.log(res); // [60, 80, 100]`,
        hints: [
          "Primeiro aplique .filter(n => n > 25) para obter [30, 40, 50].",
          "Em seguida, encadeie .map(n => n * 2) para obter [60, 80, 100]."
        ]
      }
    ],
    quiz: [
      {
        q: "O que o método `[1, 2, 3].map(n => n * 3)` retorna?",
        opts: ["[3, 6, 9]", "[1, 2, 3]", "9", "undefined"],
        correct: 0,
        explain: ".map() retorna um novo array onde cada elemento original foi multiplicado por 3.",
        hint: "Multiplique cada número por 3."
      },
      {
        q: "Qual a diferença essencial entre `.map()` e `.forEach()`?",
        opts: [
          ".map() retorna um novo array transformado; .forEach() apenas executa um loop e retorna undefined",
          "São rigorosamente idênticos",
          ".forEach() não aceita arrow functions",
          ".map() só funciona em arrays de strings"
        ],
        correct: 0,
        explain: "Use .map() quando precisar produzir uma nova lista modificada (como no JSX) e .forEach() apenas para efeitos colaterais sem retorno."
      }
    ]
  },
  {
    num: 7,
    title: "Funções & Arrow Functions",
    subtitle: "Declaração, parâmetros default, callbacks e closures",
    category: "JS",
    sections: [
      {
        type: 'p',
        text: "Funções são blocos de lógica reutilizáveis. No JavaScript moderno e no React, praticamente tudo é uma função — inclusive os próprios componentes que você renderiza na tela!"
      },
      {
        type: 'h2',
        text: "Arrow Functions (Sintaxe ES6)"
      },
      {
        type: 'p',
        text: "Arrow functions oferecem uma sintaxe concisa com retorno implícito para expressões de linha única:"
      },
      {
        type: 'code',
        text: `// Função clássica:
function calcularImposto(valor) {
  return valor * 0.15;
}

// Arrow function equivalente com retorno implícito:
const calcularImpostoModerno = (valor) => valor * 0.15;

console.log(calcularImpostoModerno(1000)); // 150`
      },
      {
        type: 'h2',
        text: "Parâmetros com Valores Default (Padrão)"
      },
      {
        type: 'code',
        text: `const criarUsuario = (nome, cargo = 'Desenvolvedor', nivel = 'Júnior') => {
  return { nome, cargo, nivel, criadoEm: new Date() };
};

console.log(criarUsuario('Marcos', 'Tech Lead', 'Senior'));
console.log(criarUsuario('Ana')); // assume cargo 'Desenvolvedor' e nivel 'Júnior'`
      }
    ],
    practice: [
      {
        task: "Crie uma arrow function chamada `formatarMoeda` que recebe um número e retorna uma string no formato 'R$ X.XX'.",
        starterCode: `const formatarMoeda = (valor = 0) => \`R$ \${valor.toFixed(2)}\`;

console.log(formatarMoeda(149.9));
console.log(formatarMoeda());`,
        solution: `const formatarMoeda = (valor = 0) => \\\`R$ \\\${valor.toFixed(2)}\\\`;\\nconsole.log(formatarMoeda(149.9));`,
        hints: [
          "Declare a constante formatarMoeda = (valor = 0) => ...",
          "Use Template Literals e o método valor.toFixed(2) para fixar duas casas decimais."
        ]
      }
    ],
    quiz: [
      {
        q: "Qual é a sintaxe de uma arrow function válida com retorno implícito?",
        opts: ["(a, b) => a + b", "function(a, b) => a + b", "arrow (a, b) { a + b }", "a, b -> a + b"],
        correct: 0,
        explain: "(a, b) => a + b é a sintaxe concisa de arrow function onde a expressão avaliada é retornada automaticamente sem necessidade da palavra return.",
        hint: "Usa a flecha =>."
      }
    ]
  },
  {
    num: 8,
    title: "Objetos, Destructuring & Spread",
    subtitle: "Desestruturação de props, operador spread (...) e optional chaining (?.)",
    category: "JS",
    sections: [
      {
        type: 'p',
        text: "Objetos agrupam pares de chave e valor. Compreender Destructuring, Spread e Optional Chaining é o que separa alguém que sofre lendo código React de alguém que lê com fluidez instantânea."
      },
      {
        type: 'h2',
        text: "Destructuring (Desestruturação de Objetos e Arrays)"
      },
      {
        type: 'code',
        text: `const configuracao = {
  tema: 'escuro',
  notificacoes: true,
  usuario: { nome: 'Marcos', role: 'admin' }
};

// Extraindo propriedades diretamente em variáveis:
const { tema, notificacoes } = configuracao;
console.log(tema); // 'escuro'

// Destructuring em parâmetros de funções (exatamente como em componentes React):
function Saudacao({ nome, role }) {
  console.log(\`Olá, \${nome} (\${role})\`);
}
Saudacao(configuracao.usuario);`
      },
      {
        type: 'h2',
        text: "Spread Operator (`...`) — Imutabilidade"
      },
      {
        type: 'code',
        text: `const estadoAnterior = { contador: 5, status: 'ativo' };

// Criando um novo objeto sem alterar o anterior:
const novoEstado = {
  ...estadoAnterior,
  contador: estadoAnterior.contador + 1 // sobrescreve apenas o contador
};
console.log(novoEstado); // { contador: 6, status: 'ativo' }`
      },
      {
        type: 'h2',
        text: "Optional Chaining (`?.`) — Fim do 'Cannot read property of undefined'"
      },
      {
        type: 'code',
        text: `const cliente = { nome: 'Empresa X' };

// Sem optional chaining: cliente.endereco.cidade -> LANÇA ERRO FATAL!
// Com optional chaining: retorna undefined com total segurança
console.log(cliente?.endereco?.cidade); // undefined (sem quebrar a aplicação!)`
      }
    ],
    practice: [
      {
        task: "Use destructuring para extrair `titulo` e `autor` de um objeto `livro`, e use spread para criar um novo objeto com a propriedade `ano: 2026`.",
        starterCode: `const livro = { titulo: 'Clean Code', autor: 'Robert Martin', paginas: 464 };

const { titulo, autor } = livro;
const livroAtualizado = { ...livro, ano: 2026 };

console.log(\`Título: \${titulo}, Autor: \${autor}\`);
console.log('Objeto completo atualizado:', livroAtualizado);`,
        solution: `const livro = { titulo: 'Clean Code', autor: 'Robert Martin' };\\nconst { titulo, autor } = livro;\\nconst atualizado = { ...livro, ano: 2026 };\\nconsole.log(atualizado);`,
        hints: [
          "Use a sintaxe const { titulo, autor } = livro;",
          "Crie o novo objeto com { ...livro, ano: 2026 }."
        ]
      }
    ],
    quiz: [
      {
        q: "O que a sintaxe `const { leads } = projeto;` realiza?",
        opts: [
          "Cria uma variável chamada leads com o valor da propriedade leads do objeto projeto",
          "Apaga a propriedade leads do objeto",
          "Cria um array de leads",
          "Dá erro de sintaxe"
        ],
        correct: 0,
        explain: "É a desestruturação de objetos (Object Destructuring), que extrai propriedades diretamente em variáveis de mesmo identificador."
      },
      {
        q: "Qual a função do operador `?.` (Optional Chaining)?",
        opts: [
          "Interrompe com segurança o acesso se a propriedade intermediária for null ou undefined, evitando erros em tempo de execução",
          "Transforma a string em maiúscula",
          "Faz uma chamada de banco de dados",
          "Multiplica valores"
        ],
        correct: 0,
        explain: "O operador ?. avalia o lado esquerdo; se for null ou undefined, retorna undefined imediatamente em vez de lançar um TypeError fatal."
      }
    ]
  },
  {
    num: 9,
    title: "Código Assíncrono & APIs",
    subtitle: "Promises, async/await, fetch e integração com Supabase/APIs REST",
    category: "JS",
    sections: [
      {
        type: 'p',
        text: "Na Web moderna, operações de rede (buscar dados no Supabase, consultar uma API de IA ou salvar um formulário) levam alguns milissegundos ou segundos para responder. Para não travar a interface do usuário, o JavaScript utiliza Promises e a sintaxe async/await."
      },
      {
        type: 'h2',
        text: "async / await com fetch() e try / catch"
      },
      {
        type: 'code',
        text: `async function carregarDadosDoLead(leadId) {
  try {
    console.log('Iniciando requisição assíncrona...');
    const resposta = await fetch(\`https://jsonplaceholder.typicode.com/users/\${leadId}\`);
    
    if (!resposta.ok) {
      throw new Error(\`Erro HTTP: \${resposta.status}\`);
    }

    const lead = await resposta.json();
    console.log(\`Lead carregado com sucesso: \${lead.name} (\${lead.email})\`);
    return lead;
  } catch (erro) {
    console.error('Falha ao buscar lead:', erro.message);
  }
}

carregarDadosDoLead(1);`
      },
      {
        type: 'note',
        text: "Estrutura essencial: toda função que usa `await` precisa ter a palavra `async` na sua declaração, e as chamadas arriscadas devem ser envolvidas em um bloco `try { ... } catch (erro) { ... }`."
      }
    ],
    practice: [
      {
        task: "Crie uma função assíncrona que busca dados de um usuário na API pública do JSONPlaceholder usando async/await.",
        starterCode: `async function buscarPerfil() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/2');
    const user = await res.json();
    console.log('Nome:', user.name);
    console.log('Empresa:', user.company?.name);
  } catch (err) {
    console.error('Erro na requisição:', err.message);
  }
}

buscarPerfil();`,
        solution: `async function buscarPerfil() {\\n  const res = await fetch('https://jsonplaceholder.typicode.com/users/2');\\n  const user = await res.json();\\n  console.log(user.name);\\n}\\nbuscarPerfil();`,
        hints: [
          "Declare a função com 'async function nome()'.",
          "Use 'const res = await fetch(url)' e depois 'const dados = await res.json()'.",
          "Envolva em um bloco try/catch para segurança."
        ]
      }
    ],
    quiz: [
      {
        q: "O que a palavra-chave `await` faz dentro de uma função assíncrona?",
        opts: [
          "Pausa a execução da função de modo não bloqueante até que a Promise resolva, retornando seu valor final",
          "Trava o navegador inteiro até o servidor responder",
          "Cancela a requisição HTTP",
          "Serve apenas para comentários"
        ],
        correct: 0,
        explain: "await suspende a execução da função async sem bloquear a thread principal do navegador, retomando quando a Promise for concluída."
      },
      {
        q: "Qual estrutura é a padrão para capturar e tratar erros em funções com async/await?",
        opts: ["try / catch", "if / else", "switch / case", "for / in"],
        correct: 0,
        explain: "O bloco try/catch captura exceções e rejeições de Promises de maneira elegante e síncrona visualmente."
      }
    ]
  },
  {
    num: 10,
    title: "Módulos ES & JSX no React",
    subtitle: "import/export, componentes, props e listas no React",
    category: "REACT",
    sections: [
      {
        type: 'p',
        text: "Aplicações profissionais dividem arquivos em módulos limpos usando `import` e `export`. O React utiliza essa arquitetura juntamente com a sintaxe JSX para criar componentes modulares e reutilizáveis."
      },
      {
        type: 'h2',
        text: "Export Nomeado vs Export Default"
      },
      {
        type: 'code',
        text: `// arquivo: servicos/api.js
export const API_URL = 'https://api.meusite.com';
export function formatarNome(str) { return str.trim(); }

export default function clienteAPI() {
  return { status: 'conectado' };
}

// arquivo: App.js
import clienteAPI, { API_URL, formatarNome } from './servicos/api.js';`
      },
      {
        type: 'h2',
        text: "JSX: A união de HTML e JavaScript no React"
      },
      {
        type: 'p',
        text: "As chaves `{}` dentro do JSX abrem uma janela direta para o JavaScript. É onde todo o seu conhecimento de `.map()`, operadores ternários e destructuring se conecta:"
      },
      {
        type: 'code',
        text: `function ListaDeProjetos({ projetos, titulo }) {
  const ativos = projetos.filter(p => p.ativo);

  return (
    <div className="painel">
      <h2>{titulo} ({ativos.length})</h2>
      <ul>
        {ativos.map(p => (
          <li key={p.id} className="item">
            <span>{p.nome}</span>
            <span className="badge">{p.leads} leads</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`
      }
    ],
    practice: [
      {
        task: "Escreva a estrutura de um componente funcional React com destructuring de props que renderiza uma lista usando .map().",
        starterCode: `// Simulação do componente React em JavaScript:
function ListaLeads({ leads = [] }) {
  const listaFormatada = leads.map(lead => \`<li key="\${lead.id}">\${lead.nome} - \${lead.email}</li>\`);
  
  return \`
    <div class="leads-container">
      <h3>Total de Leads: \${leads.length}</h3>
      <ul>
        \${listaFormatada.join('\\n')}
      </ul>
    </div>
  \`;
}

const mockLeads = [
  { id: 1, nome: 'Marcos', email: 'marcos@vyra.ai' },
  { id: 2, nome: 'Ana', email: 'ana@crm.com' }
];

console.log(ListaLeads({ leads: mockLeads }));`,
        solution: `function Lista({ itens }) { return itens.map(i => i.nome); }`,
        hints: [
          "Use destructuring nos argumentos da função: function Componente({ leads })",
          "Use o método .map() para iterar sobre a lista de itens."
        ]
      }
    ],
    quiz: [
      {
        q: "No JSX, qual símbolo é utilizado para inserir uma variável ou expressão JavaScript dentro do HTML?",
        opts: ["{ expressao }", "[ expressao ]", "( expressao )", "<% expressao %>"],
        correct: 0,
        explain: "As chaves { } delimitam expressões JavaScript dinâmicas dentro do JSX no React."
      },
      {
        q: "Qual a diferença entre `export default` e `export const MeuComponente`?",
        opts: [
          "export default permite apenas uma exportação principal por arquivo (importada sem chaves); export nomeado permite várias (importadas com { })",
          "export default só funciona para números",
          "São exatamente idênticos",
          "export nomeado foi descontinuado"
        ],
        correct: 0,
        explain: "Cada módulo ES pode ter um único export default, enquanto pode conter múltiplos exports nomeados."
      }
    ]
  },
  {
    num: 11,
    title: "Projeto Final & Leitor de Código com IA",
    subtitle: "Revisão geral completa (HTML + CSS + JS) e simulador com IA",
    category: "JS",
    hasExplainer: true,
    isFinal: true,
    sections: [
      {
        type: 'p',
        text: "Parabéns! Você percorreu toda a trilha profissional: do HTML5 Semântico e CSS3 Moderno com Flexbox/Grid, passando pelo DOM, Fundamentos do JavaScript, Operadores, Arrays funcionais, Arrow Functions, Objetos/Destructuring, Código Assíncrono até Módulos ES e JSX no React."
      },
      {
        type: 'p',
        text: "Agora você tem autonomia completa para ler, depurar e construir interfaces e aplicações completas. Abaixo, faça a **Grande Prova de Certificação Geral** e utilize o **Explicador de Código com Inteligência Artificial** para dissecar qualquer trecho real de código!"
      }
    ],
    quiz: [
      {
        q: "Qual tag HTML5 é semanticamente correta para o cabeçalho de uma página ou artigo?",
        opts: ["<header>", "<top>", "<head>", "<banner>"],
        correct: 0,
        explain: "<header> representa o cabeçalho introdutório de uma página ou seção."
      },
      {
        q: "Qual propriedade CSS cria um contêiner flexível para alinhar elementos em linha ou coluna?",
        opts: ["display: flex", "position: absolute", "float: left", "box-align: center"],
        correct: 0,
        explain: "display: flex ativa o modelo de layout Flexbox no contêiner."
      },
      {
        q: "O que a expressão `[10, 20, 30].filter(n => n > 15).map(n => n * 2)` retorna?",
        opts: ["[40, 60]", "[20, 30]", "[20, 40, 60]", "[30]"],
        correct: 0,
        explain: "O filter preserva [20, 30] e o map dobra cada um, resultando no array [40, 60]."
      },
      {
        q: "O que a instrução `const { nome, ...resto } = usuario` faz?",
        opts: [
          "Extrai a propriedade 'nome' para uma variável e agrupa todas as outras propriedades restantes no objeto 'resto'",
          "Deleta o objeto usuario",
          "Cria um erro de sintaxe",
          "Duplica o objeto"
        ],
        correct: 0,
        explain: "Combina Object Destructuring com Rest Properties para separar chaves específicas do restante do objeto."
      },
      {
        q: "Por que usamos `async/await` ao invés de código síncrono para requisições de rede (fetch)?",
        opts: [
          "Para evitar que o navegador trave e congele a tela do usuário enquanto espera a resposta do servidor",
          "Porque o JavaScript não permite código síncrono",
          "Apenas para mudar a cor do texto no editor",
          "Para aumentar o tamanho do arquivo"
        ],
        correct: 0,
        explain: "JavaScript é single-threaded; operações assíncronas permitem que a interface continue responsiva durante operações de I/O de rede."
      }
    ]
  }
];
