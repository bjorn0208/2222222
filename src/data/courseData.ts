import { ModuleData } from '../types';

export const MODULES: ModuleData[] = [
  {
    num: 1,
    title: "Fundamentos",
    subtitle: "Variáveis e tipos de dados",
    sections: [
      {
        type: 'p',
        text: "JavaScript é a linguagem que roda no navegador (e também no servidor, com Node) e dá vida às páginas — clique, cálculo, chamada de API, tudo isso é JS por trás. O código React que você já usa é JavaScript com um extra (JSX), que a gente vê no módulo 7."
      },
      {
        type: 'h2',
        text: "Variáveis"
      },
      {
        type: 'p',
        text: "É onde você guarda valores pra usar depois."
      },
      {
        type: 'code',
        text: "let idade = 30;         // pode mudar depois\nconst nome = 'Marcos';  // não pode ser reatribuída"
      },
      {
        type: 'p',
        text: "Regra prática: use **const** sempre que der (é o padrão da indústria), e só use **let** quando o valor realmente vai mudar. Existe também `var` — se você ver em código antigo é isso, mas não use no seu."
      },
      {
        type: 'h2',
        text: "Tipos de dados"
      },
      {
        type: 'p',
        text: "Os tipos que aparecem em quase todo código do dia a dia:"
      },
      {
        type: 'code',
        text: "const texto = 'InstaCRM';        // string\nconst numero = 42;               // number (não separa int de float)\nconst ativo = true;              // boolean\nconst projetos = ['InstaCRM', 'CodeLingo', 'Vyra CRM AI']; // array\nconst projeto = { nome: 'Dominic', tipo: 'assistente' };   // object\nlet indefinido;                  // undefined — ninguém disse o valor ainda\nconst vazio = null;              // null — 'vazio' de propósito"
      },
      {
        type: 'note',
        text: "`undefined` é **ainda não definido**. `null` é **definido como vazio, de propósito**. Essa diferença aparece bastante em código real, tipo checar se uma resposta de API veio sem dado."
      },
      {
        type: 'h2',
        text: "Template literals"
      },
      {
        type: 'p',
        text: "String com variável ou expressões encaixadas dentro:"
      },
      {
        type: 'code',
        text: "const nome = 'Marcos';\nconst idade = 30;\nconst frase = `Oi, eu sou ${nome} e tenho ${idade} anos.`;\n\nconsole.log(frase); // 'imprime' o valor pra você ver"
      },
      {
        type: 'p',
        text: "Repare: crases (`` ` ``), não aspas — e `${}` pra encaixar a variável. `console.log()` você vai ver o tempo todo em qualquer código, é como se 'imprime' um valor pra depurar."
      },
      {
        type: 'note',
        text: "Você pode testar qualquer trecho no **Playground Interativo** logo abaixo ou abrindo o DevTools do navegador (F12 → Console)!"
      }
    ],
    practice: [
      {
        task: "Crie uma `const nome` com seu nome e uma `let idade` com sua idade.",
        starterCode: "// Crie as variáveis aqui\nconst nome = 'Marcos';\nlet idade = 30;\n\nconsole.log(nome, idade);",
        solution: "const nome = 'Marcos';\nlet idade = 30;\nconsole.log(nome, idade);"
      },
      {
        task: "Use template literal para montar: 'Oi, eu sou [nome] e tenho [idade] anos.' e dê um `console.log` nela.",
        starterCode: "const nome = 'Marcos';\nconst idade = 30;\n\n// Monte a frase usando template literal (crases)\nconst frase = `Oi, eu sou ${nome} e tenho ${idade} anos.`;\nconsole.log(frase);",
        solution: "const frase = `Oi, eu sou ${nome} e tenho ${idade} anos.`;\nconsole.log(frase);"
      },
      {
        task: "Crie um array com 3 dos seus projetos.",
        starterCode: "const projetos = ['InstaCRM', 'CodeLingo', 'Vyra CRM AI'];\nconsole.log(projetos);\nconsole.log('Quantidade:', projetos.length);",
        solution: "const projetos = ['InstaCRM', 'CodeLingo', 'Vyra CRM AI'];\nconsole.log(projetos);"
      },
      {
        task: "Crie um objeto para um projeto seu com `nome` e `stack`.",
        starterCode: "const projeto = {\n  nome: 'InstaCRM',\n  stack: 'Next.js + Supabase'\n};\nconsole.log(projeto.nome, 'utiliza', projeto.stack);",
        solution: "const projeto = { nome: 'InstaCRM', stack: 'Next.js' };\nconsole.log(projeto);"
      }
    ],
    quiz: [
      {
        q: "Qual das opções abaixo é verdadeira sobre `const`?",
        opts: [
          "Pode ser reatribuída depois de criada",
          "Não pode ser reatribuída depois de criada",
          "Só funciona com números",
          "É exatamente igual a `var`"
        ],
        correct: 1,
        explain: "const cria uma variável com referência constante (não pode ser reatribuída com o operador =). Se guardar um array ou objeto, as propriedades internas podem ser modificadas, mas a variável em si não pode apontar para outro valor.",
        hint: "Pensa no nome: const vem de constante."
      },
      {
        q: "Qual é o tipo de dado do valor 'Marcos' (entre aspas) em JavaScript?",
        opts: ["number", "string", "boolean", "object"],
        correct: 1,
        explain: "Qualquer texto entre aspas simples, duplas ou crases é uma string — o tipo fundamental usado para cadeias de caracteres em JS."
      },
      {
        q: "Qual é a forma correta de escrever uma template literal em JavaScript?",
        opts: ["'Olá ' + nome", "`Olá ${nome}`", "'Olá' & nome", "Olá {nome}"],
        correct: 1,
        explain: "Template literal usa crases no lugar de aspas (` `), e a interpolação ${} para embutir variáveis ou expressões diretamente na string.",
        hint: "Procure a opção que usa crases (backticks)."
      },
      {
        q: "O que `typeof []` (typeof de um array vazio) retorna em JavaScript?",
        opts: ["'array'", "'object'", "'list'", "'undefined'"],
        correct: 1,
        explain: "Pegadinha clássica: em JavaScript, arrays são internamente um tipo especializado de objeto. Por isso, typeof [] retorna 'object'. Para checar se é um array real, usamos Array.isArray(valor).",
        hint: "É uma famosa peculiaridade histórica do JS."
      },
      {
        q: "Qual a diferença entre `null` e `undefined`?",
        opts: [
          "São exatamente a mesma coisa",
          "undefined é quando a variável ainda não tem valor; null é um valor vazio atribuído de propósito",
          "null só existe dentro de arrays",
          "undefined só existe dentro de funções"
        ],
        correct: 1,
        explain: "undefined é o valor padrão que o JavaScript atribui a variáveis declaradas sem valor. null é um valor explícito que o desenvolvedor atribui para indicar ausência intencional de objeto ou valor."
      }
    ]
  },
  {
    num: 2,
    title: "Operadores & Condicionais",
    subtitle: "if/else, ternário e comparações",
    sections: [
      {
        type: 'p',
        text: "Operadores são os símbolos que fazem contas, comparações e decisões no seu código."
      },
      {
        type: 'h2',
        text: "Aritméticos"
      },
      {
        type: 'code',
        text: "const soma = 5 + 2;   // 7\nconst sub = 5 - 2;    // 3\nconst mul = 5 * 2;    // 10\nconst div = 5 / 2;    // 2.5\nconst resto = 5 % 2;  // 1 (resto da divisão)\nconst pot = 5 ** 2;   // 25 (potência)"
      },
      {
        type: 'h2',
        text: "Comparação — a pegadinha mais famosa do JS"
      },
      {
        type: 'code',
        text: "console.log(5 === 5);   // true  (mesmo valor, mesmo tipo)\nconsole.log(5 === '5'); // false (tipos diferentes: number vs string)\nconsole.log(5 == '5');  // true  (== converte o tipo antes de comparar)"
      },
      {
        type: 'note',
        text: "Use sempre `===` (triplo igual) e `!==` no seu código. `==` faz coerção de tipo implícita ('mágica') e isso causa bugs difíceis de rastrear — é considerado má prática universal."
      },
      {
        type: 'h2',
        text: "Lógicos"
      },
      {
        type: 'code',
        text: "const logado = true;\nconst premium = false;\n\nconsole.log(logado && premium); // false — precisa que AMBAS sejam true\nconsole.log(logado || premium); // true  — basta UMA ser true\nconsole.log(!logado);           // false — inverte o valor"
      },
      {
        type: 'note',
        text: "Em React você vai ver muito `condicao && <Componente />` — isso só renderiza o componente se a condição for verdadeira. É o mesmo `&&` que acabamos de ver!"
      },
      {
        type: 'h2',
        text: "if / else"
      },
      {
        type: 'code',
        text: "const idade = 20;\n\nif (idade >= 18) {\n  console.log('maior de idade');\n} else {\n  console.log('menor de idade');\n}"
      },
      {
        type: 'h2',
        text: "Ternário — o if/else de uma linha"
      },
      {
        type: 'p',
        text: "Formato: `condicao ? valorSeVerdadeiro : valorSeFalso`. É extremamente comum em React para renderização condicional."
      },
      {
        type: 'code',
        text: "const idade = 20;\nconst status = idade >= 18 ? 'maior de idade' : 'menor de idade';\nconsole.log(status);\n\n// Bem comum em componentes React:\n// isLoading ? 'Carregando...' : 'Pronto'"
      },
      {
        type: 'h2',
        text: "switch / case"
      },
      {
        type: 'code',
        text: "const dia = 'seg';\nswitch (dia) {\n  case 'seg':\n    console.log('Início de semana');\n    break;\n  case 'sex':\n    console.log('Quase lá!');\n    break;\n  default:\n    console.log('Dia normal');\n}"
      }
    ],
    practice: [
      {
        task: "Escreva 3 comparações usando `===` entre valores diferentes e preveja o que cada uma retorna antes de testar.",
        starterCode: "console.log(5 === 5);       // preveja o resultado\nconsole.log(5 === '5');     // preveja o resultado\nconsole.log('oi' === 'oi'); // preveja o resultado",
        solution: "console.log(5 === 5);   // true\nconsole.log(5 === '5'); // false\nconsole.log('oi' === 'oi'); // true"
      },
      {
        task: "Escreva um if/else que imprime 'maior de idade' se idade for maior ou igual a 18, e 'menor de idade' caso contrário.",
        starterCode: "let idade = 20;\n\n// Escreva sua estrutura if/else aqui\nif (idade >= 18) {\n  console.log('maior de idade');\n} else {\n  console.log('menor de idade');\n}",
        solution: "let idade = 20;\nif (idade >= 18) {\n  console.log('maior de idade');\n} else {\n  console.log('menor de idade');\n}"
      },
      {
        task: "Reescreva o if/else acima como uma linha única usando o operador ternário.",
        starterCode: "let idade = 20;\nconst mensagem = idade >= 18 ? 'maior de idade' : 'menor de idade';\nconsole.log(mensagem);",
        solution: "let idade = 20;\nconsole.log(idade >= 18 ? 'maior de idade' : 'menor de idade');"
      }
    ],
    quiz: [
      {
        q: "O que `'5' === 5` retorna em JavaScript?",
        opts: ["true", "false", "'5'", "undefined"],
        correct: 1,
        explain: "=== compara valor E tipo. '5' é do tipo string e 5 é do tipo number — como os tipos diferem, a igualdade estrita retorna false."
      },
      {
        q: "Qual é a sintaxe correta do operador ternário?",
        opts: [
          "if (cond) { a } else { b }",
          "cond ? a : b",
          "cond => a : b",
          "cond then a else b"
        ],
        correct: 1,
        explain: "O operador ternário é uma expressão concisa no formato: condicao ? valorSeTrue : valorSeFalse."
      },
      {
        q: "O que `true && 'oi'` retorna em JavaScript?",
        opts: ["true", "'oi'", "false", "undefined"],
        correct: 1,
        explain: "O operador && avalia a expressão da esquerda: se for truthy, ele retorna a expressão da direita ('oi'). É por isso que em React escrevemos `{isOpen && <Modal />}`.",
        hint: "Pense em qual valor o operador && devolve quando o primeiro é verdadeiro."
      },
      {
        q: "Qual dessas comparações é a recomendada para evitar bugs de conversão de tipos em JS?",
        opts: ["x == y", "x === y", "x = y", "x <> y"],
        correct: 1,
        explain: "=== (igualdade estrita) compara valor e tipo sem fazer conversão oculta, sendo a boa prática indiscutível."
      },
      {
        q: "No trecho `idade >= 18 ? 'maior' : 'menor'`, o que acontece se idade for 20?",
        opts: ["retorna 'maior'", "retorna 'menor'", "dá erro", "retorna true"],
        correct: 0,
        explain: "Como 20 >= 18 é verdadeiro (true), o operador ternário avalia e retorna a primeira ramificação: 'maior'."
      }
    ]
  },
  {
    num: 3,
    title: "Arrays & Loops",
    subtitle: "for, map, filter e forEach",
    sections: [
      {
        type: 'p',
        text: "Arrays guardam listas de valores. Loops e métodos de array são como você percorre e transforma essas listas — e são a parte que mais aparece em código React de verdade."
      },
      {
        type: 'h2',
        text: "Array básico"
      },
      {
        type: 'code',
        text: "const numeros = [10, 20, 30];\nconsole.log(numeros[0]);     // 10 — primeiro item (índice começa em 0)\nconsole.log(numeros.length); // 3 — quantidade de itens"
      },
      {
        type: 'h2',
        text: "for clássico"
      },
      {
        type: 'code',
        text: "const numeros = [1, 2, 3];\nfor (let i = 0; i < numeros.length; i++) {\n  console.log(numeros[i]);\n}\n// imprime 1, 2, 3"
      },
      {
        type: 'h2',
        text: "Métodos modernos — essenciais no React"
      },
      {
        type: 'p',
        text: "**.map()** transforma cada item e devolve um **novo array** do mesmo tamanho:"
      },
      {
        type: 'code',
        text: "const numeros = [1, 2, 3];\nconst dobrados = numeros.map(n => n * 2);\nconsole.log(dobrados); // [2, 4, 6]"
      },
      {
        type: 'p',
        text: "**.filter()** devolve só os itens que passam num teste booleano:"
      },
      {
        type: 'code',
        text: "const numeros = [1, 2, 3, 4, 5, 6];\nconst pares = numeros.filter(n => n % 2 === 0);\nconsole.log(pares); // [2, 4, 6]"
      },
      {
        type: 'p',
        text: "**.forEach()** apenas executa uma ação para cada item, sem devolver novo array:"
      },
      {
        type: 'code',
        text: "const nomes = ['Ana', 'Bia', 'Caio'];\nnomes.forEach(nome => console.log(nome));\n// imprime cada nome, um por linha"
      },
      {
        type: 'note',
        text: "`.map()`, `.filter()` e `.forEach()` você vai ver toda hora em componentes React — é a forma como listas de dados viram elementos na tela."
      }
    ],
    practice: [
      {
        task: "Crie um array de números e use um `for` clássico para somar todos eles.",
        starterCode: "const numeros = [1, 2, 3, 4, 5];\nlet soma = 0;\nfor (let i = 0; i < numeros.length; i++) {\n  soma += numeros[i];\n}\nconsole.log('Soma total:', soma);",
        solution: "const numeros = [1, 2, 3, 4, 5];\nlet soma = 0;\nfor (let i = 0; i < numeros.length; i++) {\n  soma += numeros[i];\n}\nconsole.log(soma); // 15"
      },
      {
        task: "Use `.map()` para criar um novo array com cada número dobrado.",
        starterCode: "const numeros = [1, 2, 3, 4, 5];\nconst dobrados = numeros.map(n => n * 2);\nconsole.log(dobrados);",
        solution: "const numeros = [1, 2, 3, 4, 5];\nconst dobrados = numeros.map(n => n * 2);\nconsole.log(dobrados); // [2, 4, 6, 8, 10]"
      },
      {
        task: "Use `.filter()` para pegar só os números pares do array.",
        starterCode: "const numeros = [1, 2, 3, 4, 5, 6];\nconst pares = numeros.filter(n => n % 2 === 0);\nconsole.log(pares);",
        solution: "const numeros = [1, 2, 3, 4, 5, 6];\nconst pares = numeros.filter(n => n % 2 === 0);\nconsole.log(pares); // [2, 4, 6]"
      }
    ],
    quiz: [
      {
        q: "O que `[1, 2, 3].map(x => x * 2)` retorna?",
        opts: ["[2, 4, 6]", "[1, 2, 3]", "6", "undefined"],
        correct: 0,
        explain: ".map() aplica a função a cada item do array e retorna um novo array resultante com os valores transformados."
      },
      {
        q: "Qual a diferença fundamental entre `.map()` e `.forEach()`?",
        opts: [
          "São exatamente iguais",
          ".map() retorna um novo array transformado; .forEach() apenas itera e retorna undefined",
          ".forEach() é sempre mais rápido",
          ".map() só funciona com números"
        ],
        correct: 1,
        explain: "Use .map() quando quiser transformar dados e obter um novo array. Use .forEach() quando quiser executar um efeito colateral (como console.log) sem gerar um novo array."
      },
      {
        q: "O que `[1, 2, 3, 4].filter(x => x > 2)` retorna?",
        opts: ["[3, 4]", "[1, 2]", "4", "true"],
        correct: 0,
        explain: ".filter() preserva apenas os itens que atendem ao critério booleano (x > 2), resultando no array [3, 4]."
      },
      {
        q: "Como você acessa o primeiro item de um array chamado `lista`?",
        opts: ["lista[1]", "lista[0]", "lista.first()", "lista{0}"],
        correct: 1,
        explain: "A indexação de arrays em JavaScript é baseada em zero (zero-indexed), portanto o primeiro elemento está no índice 0: lista[0]."
      },
      {
        q: "O que a propriedade `array.length` representa?",
        opts: [
          "O último item",
          "A quantidade de itens no array",
          "Sempre true",
          "O tipo do array"
        ],
        correct: 1,
        explain: "length é uma propriedade numérica que indica a contagem de elementos presentes no array."
      }
    ]
  },
  {
    num: 4,
    title: "Funções",
    subtitle: "Declaração, arrow functions e retorno",
    sections: [
      {
        type: 'p',
        text: "Função é um bloco de código reutilizável — você define uma vez e chama (executa) quantas vezes quiser."
      },
      {
        type: 'h2',
        text: "Função declarada tradicional"
      },
      {
        type: 'code',
        text: "function somar(a, b) {\n  return a + b;\n}\n\nconsole.log(somar(2, 3)); // 5"
      },
      {
        type: 'h2',
        text: "Arrow function — a forma moderna do ES6"
      },
      {
        type: 'p',
        text: "Faz a mesma coisa, com sintaxe mais curta e limpa. Você vai ver isso o tempo todo em código React:"
      },
      {
        type: 'code',
        text: "const somar = (a, b) => a + b;\nconsole.log(somar(2, 3)); // 5\n\n// Com mais de uma linha, precisa das chaves e do return explícito:\nconst somarELog = (a, b) => {\n  const resultado = a + b;\n  console.log(resultado);\n  return resultado;\n};"
      },
      {
        type: 'h2',
        text: "Parâmetros com valor default (padrão)"
      },
      {
        type: 'code',
        text: "function saudacao(nome = 'visitante') {\n  return `Olá, ${nome}!`;\n}\nconsole.log(saudacao());         // Olá, visitante!\nconsole.log(saudacao('Marcos')); // Olá, Marcos!"
      },
      {
        type: 'h2',
        text: "Funções como argumento (Callbacks)"
      },
      {
        type: 'p',
        text: "Isso conecta direto com o módulo de arrays: quando você escreve `numeros.map(n => n * 2)`, aquela arrow function ali dentro é um argumento — uma função sendo passada para outra função."
      },
      {
        type: 'code',
        text: "function ehPar(numero) {\n  return numero % 2 === 0;\n}\n\nconst numeros = [1, 2, 3, 4];\nconst pares = numeros.filter(ehPar); // passando a função pelo nome\nconsole.log(pares); // [2, 4]"
      }
    ],
    practice: [
      {
        task: "Escreva uma função normal (function) chamada `somar` que recebe dois números e retorna a soma.",
        starterCode: "function somar(a, b) {\n  return a + b;\n}\nconsole.log(somar(2, 3));",
        solution: "function somar(a, b) {\n  return a + b;\n}\nconsole.log(somar(2, 3)); // 5"
      },
      {
        task: "Reescreva a função `somar` como arrow function de linha única.",
        starterCode: "const somar = (a, b) => a + b;\nconsole.log(somar(4, 6));",
        solution: "const somar = (a, b) => a + b;\nconsole.log(somar(2, 3)); // 5"
      },
      {
        task: "Crie uma função `saudacao` com um parâmetro `nome` que tem valor default 'visitante'.",
        starterCode: "function saudacao(nome = 'visitante') {\n  return `Olá, ${nome}!`;\n}\nconsole.log(saudacao());\nconsole.log(saudacao('Marcos'));",
        solution: "function saudacao(nome = 'visitante') {\n  return `Olá, ${nome}!`;\n}\nconsole.log(saudacao());\nconsole.log(saudacao('Marcos'));"
      }
    ],
    quiz: [
      {
        q: "Qual das opções é uma arrow function válida?",
        opts: [
          "function => (x) { return x }",
          "(x) => x * 2",
          "arrow (x) { return x }",
          "x -> x * 2"
        ],
        correct: 1,
        explain: "Arrow functions usam a sintaxe (parâmetros) => corpo, permitindo retorno implícito em expressões de linha única."
      },
      {
        q: "O que uma função retorna se não tiver a palavra `return`?",
        opts: ["0", "''", "null", "undefined"],
        correct: 3,
        explain: "Sem a instrução return explícita (ou retorno implícito de arrow function), qualquer função em JS retorna undefined por padrão."
      },
      {
        q: "No código `function soma(a, b) { return a + b; }`, o que `soma(2, 3)` retorna?",
        opts: ["5", "'23'", "23", "erro"],
        correct: 0,
        explain: "Como 2 e 3 são do tipo number, o operador + realiza uma soma aritmética regular, retornando 5."
      },
      {
        q: "Funções podem ser passadas como argumentos para outras funções (como em .map() ou .filter())?",
        opts: [
          "Não, nunca.",
          "Sim, isso é um conceito central em JS (funções de primeira classe).",
          "Só arrow functions podem.",
          "Só em TypeScript."
        ],
        correct: 1,
        explain: "Em JavaScript, funções são First-Class Citizens (cidadãs de primeira classe), o que significa que podem ser atribuídas a variáveis, passadas como parâmetros (callbacks) e retornadas por outras funções."
      },
      {
        q: "O que é um parâmetro com valor default? Ex: `function cumprimenta(nome = 'visitante')`",
        opts: [
          "Um erro de sintaxe",
          "Um valor atribuído automaticamente caso nenhum argumento seja fornecido",
          "Um valor que nunca pode ser alterado",
          "Um tipo de dado especial"
        ],
        correct: 1,
        explain: "Se a função for chamada sem passar esse argumento (ou passando undefined), o parâmetro assume automaticamente o valor default definido."
      }
    ]
  },
  {
    num: 5,
    title: "Objetos & Destructuring",
    subtitle: "Spread e optional chaining",
    sections: [
      {
        type: 'p',
        text: "Objetos guardam dados organizados por chave e valor — é como você representa 'uma coisa' com várias propriedades (um usuário, um lead do CRM, um produto ou uma configuração)."
      },
      {
        type: 'h2',
        text: "Acessando propriedades"
      },
      {
        type: 'code',
        text: "const pessoa = { nome: 'Marcos', idade: 30 };\n\nconsole.log(pessoa.nome);     // dot notation — a mais comum e direta\nconsole.log(pessoa['idade']); // bracket notation — útil quando a chave é dinâmica"
      },
      {
        type: 'h2',
        text: "Destructuring de objeto"
      },
      {
        type: 'p',
        text: "Em vez de acessar propriedade por propriedade (`pessoa.nome`, `pessoa.idade`), você pode 'desempacotar' diretamente em variáveis:"
      },
      {
        type: 'code',
        text: "const pessoa = { nome: 'Marcos', idade: 30, cidade: 'São Paulo' };\n\nconst { nome, idade } = pessoa;\nconsole.log(nome);  // Marcos\nconsole.log(idade); // 30"
      },
      {
        type: 'note',
        text: "Isso é exatamente o que acontece quando você escreve `function Componente({ nome, idade })` em React — está fazendo destructuring direto dos **props** recebidos pelo componente."
      },
      {
        type: 'h2',
        text: "Destructuring de array"
      },
      {
        type: 'code',
        text: "const cores = ['vermelho', 'verde', 'azul'];\nconst [primeira, segunda] = cores;\nconsole.log(primeira); // vermelho\nconsole.log(segunda);  // verde"
      },
      {
        type: 'h2',
        text: "Spread (`...`) — espalhando e copiando valores"
      },
      {
        type: 'p',
        text: "O operador `...` copia todas as propriedades de um objeto ou itens de um array para uma nova estrutura de forma imutável:"
      },
      {
        type: 'code',
        text: "const pessoa = { nome: 'Marcos', idade: 30 };\nconst pessoaAtualizada = { ...pessoa, idade: 31 };\nconsole.log(pessoaAtualizada); // { nome: 'Marcos', idade: 31 }\n\nconst a = [1, 2];\nconst b = [3, 4];\nconst junto = [...a, ...b];\nconsole.log(junto); // [1, 2, 3, 4]"
      },
      {
        type: 'h2',
        text: "Optional chaining (`?.`) — evitando erros de propriedades inexistentes"
      },
      {
        type: 'code',
        text: "const usuario = { endereco: { cidade: 'São Paulo' } };\n\nconsole.log(usuario?.endereco?.cidade); // São Paulo\nconsole.log(usuario?.telefone?.ddd);    // undefined, sem quebrar o código!"
      },
      {
        type: 'note',
        text: "Sem o `?.`, tentar acessar `usuario.telefone.ddd` quando `telefone` for undefined **lança um erro fatal (TypeError: Cannot read properties of undefined)**. Com `?.`, ele retorna undefined com total segurança."
      }
    ],
    practice: [
      {
        task: "Crie um objeto `pessoa` com nome, idade e cidade. Acesse `nome` com dot notation e `idade` com bracket notation.",
        starterCode: "const pessoa = { nome: 'Marcos', idade: 30, cidade: 'São Paulo' };\nconsole.log('Nome:', pessoa.nome);\nconsole.log('Idade:', pessoa['idade']);",
        solution: "const pessoa = { nome: 'Marcos', idade: 30, cidade: 'São Paulo' };\nconsole.log(pessoa.nome);\nconsole.log(pessoa['idade']);"
      },
      {
        task: "Use destructuring para extrair `nome` e `cidade` do objeto `pessoa` em variáveis separadas.",
        starterCode: "const pessoa = { nome: 'Marcos', idade: 30, cidade: 'São Paulo' };\nconst { nome, cidade } = pessoa;\nconsole.log(nome, cidade);",
        solution: "const pessoa = { nome: 'Marcos', idade: 30, cidade: 'São Paulo' };\nconst { nome, cidade } = pessoa;\nconsole.log(nome, cidade);"
      },
      {
        task: "Use spread para criar uma cópia do objeto `pessoa` alterando a idade para 31 de forma imutável.",
        starterCode: "const pessoa = { nome: 'Marcos', idade: 30 };\nconst pessoaAtualizada = { ...pessoa, idade: 31 };\nconsole.log(pessoaAtualizada);",
        solution: "const pessoa = { nome: 'Marcos', idade: 30 };\nconst pessoaAtualizada = { ...pessoa, idade: 31 };\nconsole.log(pessoaAtualizada);"
      }
    ],
    quiz: [
      {
        q: "O que `const { nome } = { nome: 'Ana', idade: 25 }` faz?",
        opts: [
          "Cria uma variável chamada nome com o valor 'Ana'",
          "Dá erro de sintaxe",
          "Cria um array",
          "Modifica o objeto original"
        ],
        correct: 0,
        explain: "Destructuring extrai a propriedade de mesmo nome do objeto à direita e a atribui a uma nova variável declarada."
      },
      {
        q: "O que o operador spread `...` faz em `{ ...pessoa, idade: 31 }`?",
        opts: [
          "Deleta as propriedades de pessoa",
          "Copia as propriedades de pessoa para um novo objeto e sobrescreve a chave idade com 31",
          "Soma idade + 31",
          "Gera um erro em tempo de execução"
        ],
        correct: 1,
        explain: "O spread espalha todas as chaves e valores do objeto original no novo objeto. Como idade vem depois, seu valor sobrescreve o valor anterior."
      },
      {
        q: "Qual é a principal vantagem do optional chaining (`?.`)?",
        opts: [
          "Torna a execução do JavaScript 10x mais rápida",
          "Evita erros em tempo de execução quando propriedades aninhadas não existem",
          "Só pode ser utilizado com arrays numéricos",
          "Substitui o operador de comparação ==="
        ],
        correct: 1,
        explain: "O operador ?. interrompe a avaliação se o valor antes dele for null ou undefined, retornando undefined em vez de lançar uma exceção não tratada.",
        hint: "Pense no que acontece ao tentar acessar uma propriedade dentro de undefined."
      },
      {
        q: "Como você acessa a propriedade 'nome' de um objeto `pessoa` usando bracket notation?",
        opts: ["pessoa.nome", "pessoa['nome']", "pessoa(nome)", "pessoa->nome"],
        correct: 1,
        explain: "Na bracket notation, a chave é passada entre colchetes como uma string: pessoa['nome']."
      },
      {
        q: "O que a linha `const [a, b] = [10, 20]` faz?",
        opts: [
          "Atribui 10 à variável a e 20 à variável b",
          "Cria um objeto",
          "Gera erro porque arrays não aceitam destructuring",
          "Atribui 20 à variável a e 10 à variável b"
        ],
        correct: 0,
        explain: "No destructuring de arrays, a atribuição é posicional: a primeira variável recebe o primeiro item (índice 0) e a segunda recebe o segundo item (índice 1)."
      }
    ]
  },
  {
    num: 6,
    title: "Assíncrono",
    subtitle: "Promises, async/await e fetch",
    sections: [
      {
        type: 'p',
        text: "Algumas operações demoram: buscar dados de um banco como o Supabase, ler um arquivo, chamar uma API ou esperar uma resposta de IA. JavaScript roda em uma thread única e não pode travar a tela enquanto espera — por isso usamos código assíncrono."
      },
      {
        type: 'h2',
        text: "Promise"
      },
      {
        type: 'p',
        text: "Uma Promise representa **um valor que ainda vai chegar** — que pode resolver com sucesso (resolve) ou ser rejeitado com erro (reject)."
      },
      {
        type: 'code',
        text: "const promessa = new Promise((resolve, reject) => {\n  setTimeout(() => resolve('Deu certo!'), 1000);\n});\n\npromessa.then(resultado => console.log(resultado)); // 'Deu certo!' após 1 segundo"
      },
      {
        type: 'h2',
        text: "async / await — a forma moderna e elegante"
      },
      {
        type: 'p',
        text: "`await` pausa a execução da função até a Promise resolver — sem travar o restante da página. Só pode ser usado dentro de funções marcadas com `async`."
      },
      {
        type: 'code',
        text: "async function buscar() {\n  const resultado = await promessa;\n  console.log(resultado);\n}\n\nbuscar();"
      },
      {
        type: 'h2',
        text: "fetch — buscando dados de APIs com try / catch"
      },
      {
        type: 'code',
        text: "async function buscarUsuario() {\n  try {\n    const resposta = await fetch('https://api.exemplo.com/usuario/1');\n    const dados = await resposta.json();\n    console.log(dados);\n  } catch (erro) {\n    console.log('Deu erro:', erro.message);\n  }\n}"
      },
      {
        type: 'note',
        text: "Isso é exatamente o que roda nos bastidores toda vez que seu app busca dados do Supabase ou chama uma API REST — uma função assíncrona, com await esperando a resposta, envolvida por try/catch para tratamento de erros."
      }
    ],
    practice: [
      {
        task: "Escreva uma função async que usa `await` para esperar 1 segundo antes de imprimir uma mensagem.",
        starterCode: "async function esperar() {\n  await new Promise(resolve => setTimeout(resolve, 1000));\n  console.log('Passou 1 segundo com sucesso!');\n}\nesperar();",
        solution: "async function esperar() {\n  await new Promise(resolve => setTimeout(resolve, 1000));\n  console.log('Passou 1 segundo');\n}\nesperar();"
      },
      {
        task: "Use `fetch` com async/await para buscar dados de uma API pública de teste (pode rodar no Playground!).",
        starterCode: "async function buscarDados() {\n  const resposta = await fetch('https://jsonplaceholder.typicode.com/users/1');\n  const dados = await resposta.json();\n  console.log('Usuário encontrado:', dados.name);\n}\nbuscarDados();",
        solution: "async function buscarDados() {\n  const resposta = await fetch('https://jsonplaceholder.typicode.com/users/1');\n  const dados = await resposta.json();\n  console.log(dados);\n}\nbuscarDados();"
      },
      {
        task: "Adicione tratamento de erro com try/catch na função assíncrona.",
        starterCode: "async function buscarDadosComTratamento() {\n  try {\n    const resposta = await fetch('https://jsonplaceholder.typicode.com/users/1');\n    const dados = await resposta.json();\n    console.log(dados);\n  } catch (erro) {\n    console.log('Erro capturado:', erro.message);\n  }\n}\nbuscarDadosComTratamento();",
        solution: "async function buscarDados() {\n  try {\n    const resposta = await fetch('https://jsonplaceholder.typicode.com/users/1');\n    const dados = await resposta.json();\n    console.log(dados);\n  } catch (erro) {\n    console.log('Deu erro:', erro.message);\n  }\n}\nbuscarDados();"
      }
    ],
    quiz: [
      {
        q: "O que a palavra-chave `await` faz dentro de uma função async?",
        opts: [
          "Pausa a execução da função até a Promise ser resolvida ou rejeitada",
          "Cancela a execução da Promise",
          "Só funciona com arrays numéricos",
          "É um sinônimo de return"
        ],
        correct: 0,
        explain: "await pausa a execução da função assíncrona de forma não bloqueante até que a Promise resolva, retornando o valor final resultante."
      },
      {
        q: "Uma função precisa ter qual palavra-chave antes da declaração para poder usar `await` dentro do seu corpo?",
        opts: ["promise", "wait", "async", "fetch"],
        correct: 2,
        explain: "Apenas funções declaradas com a palavra async (ou blocos top-level em módulos modernos) podem conter expressões await."
      },
      {
        q: "O que uma Promise em JavaScript representa?",
        opts: [
          "Um valor síncrono que já existe imediatamente",
          "Um valor que estará disponível no futuro (podendo resolver com sucesso ou falhar com erro)",
          "Um tipo especial de array",
          "Uma função que roda em loop infinito"
        ],
        correct: 1,
        explain: "Promise é um objeto que representa a eventual conclusão ou falha de uma operação assíncrona e seu valor resultante."
      },
      {
        q: "Como você trata possíveis erros lançados em uma função com async/await?",
        opts: ["Com bloco try / catch", "Não é possível tratar erros", "Com if / else", "Com .map()"],
        correct: 0,
        explain: "O bloco try/catch captura qualquer exceção ou rejeição de Promise ocorrida durante o await, permitindo recuperação controlada."
      },
      {
        q: "Para que serve a função nativa `fetch()` do navegador?",
        opts: [
          "Criar variáveis",
          "Realizar requisições HTTP assíncronas para servidores e APIs",
          "Executar loops",
          "Definir tipos de dados no TypeScript"
        ],
        correct: 1,
        explain: "fetch() é a API padrão moderna do JavaScript para comunicação com serviços web, REST APIs e carregamento de recursos remotos."
      }
    ]
  },
  {
    num: 7,
    title: "Módulos & JSX",
    subtitle: "import/export e uma espiada no React",
    sections: [
      {
        type: 'p',
        text: "Projetos profissionais dividem o código em vários arquivos (módulos ES). `export` expõe funções ou constantes para fora do arquivo, e `import` as traz para dentro de onde você precisa."
      },
      {
        type: 'h2',
        text: "export default vs export nomeado"
      },
      {
        type: 'code',
        text: "// arquivo: saudar.js\nexport default function saudar(nome) {\n  return `Olá, ${nome}!`;\n}\n\n// export nomeado:\nexport const VERSAO = '1.0.0';"
      },
      {
        type: 'h2',
        text: "import no arquivo consumidor"
      },
      {
        type: 'code',
        text: "// arquivo: app.js\nimport saudar, { VERSAO } from './saudar.js';\n\nconsole.log(saudar('Marcos')); // Olá, Marcos!\nconsole.log('Versão:', VERSAO);"
      },
      {
        type: 'note',
        text: "`export default` permite **uma única exportação padrão por arquivo**, e você pode importá-la com qualquer nome. Já `export` nomeado exige o nome exato entre chaves `{ VERSAO }`."
      },
      {
        type: 'h2',
        text: "JSX não é JavaScript puro — é sintaxe para componentes React"
      },
      {
        type: 'p',
        text: "JSX é a sintaxe com 'tags parecidas com HTML' que o React utiliza. O compilador transforma essas tags em chamadas normais de funções JavaScript por baixo dos panos:"
      },
      {
        type: 'code',
        text: "function Titulo({ texto }) {\n  return <h1>{texto}</h1>;\n}\n\n// Por baixo dos panos no compilador:\n// return React.createElement('h1', null, texto);"
      },
      {
        type: 'h2',
        text: "O padrão mais importante: .map() dentro do JSX"
      },
      {
        type: 'p',
        text: "As chaves `{}` dentro do JSX são uma janela direta para o JavaScript. É ali que você vai ver `.map()` transformando arrays em elementos visuais:"
      },
      {
        type: 'code',
        text: "function ListaDeNomes({ nomes }) {\n  return (\n    <ul>\n      {nomes.map(nome => (\n        <li key={nome}>{nome}</li>\n      ))}\n    </ul>\n  );\n}"
      },
      {
        type: 'note',
        text: "Junte tudo o que você aprendeu: `nomes.map()` (Módulo 3) percorre a lista, a arrow function (Módulo 4) transforma cada item num elemento `<li>`, e `{}` (Módulo 7) renderiza isso no JSX!"
      }
    ],
    practice: [
      {
        task: "Escreva um `export default` de uma função chamada `saudar`.",
        starterCode: "function saudar(nome) {\n  return `Olá, ${nome}!`;\n}\n\nexport default saudar;",
        solution: "function saudar(nome) {\n  return `Olá, ${nome}!`;\n}\n\nexport default saudar;"
      },
      {
        task: "Escreva a declaração de `import` trazendo `saudar` de './saudar.js'.",
        starterCode: "import saudar from './saudar.js';\n\nconsole.log(saudar('Marcos'));",
        solution: "import saudar from './saudar.js';\n\nconsole.log(saudar('Marcos'));"
      },
      {
        task: "No trecho JSX `<h1>{titulo}</h1>`, o que as chaves `{titulo}` realizam? Descreva em um comentário.",
        starterCode: "// Explique o papel das chaves no JSX:\n// As chaves {} abrem uma expressão JavaScript dentro do HTML/JSX,\n// permitindo injetar variáveis, chamadas de funções e mapeamentos.",
        solution: "// {titulo} é a parte que 'escapa' pro JavaScript.\n// Ali dentro das chaves pode ir qualquer expressão JS:\n// uma variável, uma conta, uma chamada de função, ou um .map()."
      }
    ],
    quiz: [
      {
        q: "Qual a sintaxe correta para exportar uma função como padrão de um módulo?",
        opts: [
          "export default minhaFuncao",
          "export minhaFuncao default",
          "module.exports.default = minhaFuncao",
          "default export minhaFuncao"
        ],
        correct: 0,
        explain: "Em ES Modules padrão, usamos a sintaxe export default seguido da função, classe ou expressão a ser exportada."
      },
      {
        q: "JSX é JavaScript puro executado nativamente pelo navegador?",
        opts: [
          "Sim, 100% nativo do motor V8",
          "Não, é uma extensão de sintaxe que precisa de um compilador (como Vite/Babel) para virar chamadas JS",
          "É uma linguagem totalmente desconectada do JavaScript",
          "É apenas um arquivo CSS"
        ],
        correct: 1,
        explain: "JSX é açúcar sintático para chamadas de criação de elementos do React. Ferramentas de build como o Vite compilam JSX para JavaScript padrão antes de rodar no navegador."
      },
      {
        q: "Dentro de JSX, qual caractere é usado para abrir uma expressão JavaScript dinâmica?",
        opts: ["[variavel]", "(variavel)", "{variavel}", "<variavel>"],
        correct: 2,
        explain: "As chaves { } delimitam expressões JavaScript dinâmicas dentro do JSX."
      },
      {
        q: "Por que é tão comum ver `.map()` dentro de blocos JSX em componentes React?",
        opts: [
          "Para transformar uma lista de dados (objetos/strings) em uma lista de elementos visuais JSX",
          "Apenas por estética de código",
          "É proibido no React",
          "Serve apenas para deletar itens"
        ],
        correct: 0,
        explain: ".map() percorre o array de dados e retorna uma lista de elementos JSX correspondentes — é o padrão canônico para renderizar listas dinâmicas."
      },
      {
        q: "Qual a diferença entre export nomeado e `export default`?",
        opts: [
          "São rigorosamente idênticos",
          "Um arquivo pode ter apenas 1 export default (importado com qualquer nome), mas vários exports nomeados (importados com { nome })",
          "export só funciona com números",
          "export default é mais lento"
        ],
        correct: 1,
        explain: "Cada módulo pode definir um único export default (que pode ser importado sem chaves), enquanto exports nomeados devem ser desestruturados com os seus respectivos identificadores."
      }
    ]
  },
  {
    num: 8,
    title: "Projeto Final & Leitor de Código",
    subtitle: "Leia código de verdade e teste seu domínio",
    hasExplainer: true,
    isFinal: true,
    sections: [
      {
        type: 'p',
        text: "Parabéns! Você passou por variáveis, tipos de dados, condicionais, arrays, funções, objetos, assíncrono e módulos/JSX. Isso é tudo que você precisa para ler com confiança a esmagadora maioria do código em projetos Next.js, React e Node."
      },
      {
        type: 'p',
        text: "Abaixo você encontra o **Leitor de Código Inteligente com IA** e a **Prova de Revisão Geral**. Você pode colar trechos reais dos seus projetos (ou carregar arquivos `.js`/`.jsx`/`.tsx`) para obter explicações linha a linha conectadas aos 8 módulos do curso!"
      }
    ],
    quiz: [
      {
        q: "Qual é a forma recomendada no JavaScript moderno para declarar uma variável que não será reatribuída?",
        opts: ["var", "let", "const", "static"],
        correct: 2,
        explain: "const é a boa prática padrão para declarar constantes e variáveis imutáveis por reatribuição."
      },
      {
        q: "O que a expressão `10 === '10'` avalia?",
        opts: ["true", "false", "'10'", "erro"],
        correct: 1,
        explain: "O operador de igualdade estrita === verifica tipo e valor. 10 (number) e '10' (string) têm tipos diferentes, resultando em false."
      },
      {
        q: "O que `[10, 20, 30].filter(n => n > 15)` retorna?",
        opts: ["[20, 30]", "[10]", "30", "true"],
        correct: 0,
        explain: "O método filter retorna um novo array contendo apenas os elementos que satisfazem a condição (n > 15): 20 e 30."
      },
      {
        q: "Qual das opções abaixo é uma arrow function de retorno implícito que dobra um valor?",
        opts: [
          "(n) => n * 2",
          "function n => n*2",
          "n -> n*2",
          "(n) return n*2"
        ],
        correct: 0,
        explain: "(n) => n * 2 é a sintaxe concisa de arrow function com retorno implícito."
      },
      {
        q: "O que a linha `const { nome, idade } = pessoa` faz?",
        opts: [
          "Cria um array",
          "Extrai as propriedades nome e idade do objeto pessoa para duas novas variáveis",
          "Deleta o objeto pessoa",
          "Declara uma função"
        ],
        correct: 1,
        explain: "É a sintaxe de object destructuring, que extrai propriedades diretamente em variáveis de mesmo nome."
      },
      {
        q: "Para que serve a palavra-chave `await` em funções assíncronas?",
        opts: [
          "Para aguardar de forma não bloqueante a resolução de uma Promise",
          "Para criar repetições for",
          "Para definir tipos no TypeScript",
          "Para importar pacotes npm"
        ],
        correct: 0,
        explain: "await suspende a execução da função assíncrona até a Promise terminar, retornando o valor resolvido."
      },
      {
        q: "O que a chamada `typeof []` retorna em JavaScript?",
        opts: ["'array'", "'object'", "'list'", "'undefined'"],
        correct: 1,
        explain: "Em JS, arrays são objetos sob o capô, portanto typeof [] retorna 'object'."
      },
      {
        q: "Dentro de um componente React, o que o trecho `{lista.map(item => <li key={item.id}>{item.nome}</li>)}` está fazendo?",
        opts: [
          "Nada, apenas decorando o código",
          "Transformando cada item do array de dados em um elemento <li> renderizado na tela",
          "Deletando a lista",
          "Lançando um erro de sintaxe"
        ],
        correct: 1,
        explain: "É o padrão fundamental do React para renderizar listas dinâmicas a partir de coleções de dados."
      }
    ]
  }
];
