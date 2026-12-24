# Projeto Loja de Pesca: seu plano para aprender a programar

Oi! Este arquivo é o mapa da sua jornada. Você vai construir **um site de verdade**: uma vitrine de itens de pesca, com área de cliente, área de administrador, banco de dados e o site publicado na internet.

Você não precisa saber nada de programação para começar. O Claude vai ser o seu guia: ele explica cada coisa antes de fazer, responde qualquer dúvida (pergunta boba não existe) e te ajuda quando algo der errado. E vai dar errado várias vezes, porque faz parte do trabalho. Programador profissional passa boa parte do dia lendo mensagem de erro.

> **A regra de ouro:** o objetivo não é só terminar o site, é **você entender o que construiu**. Se não entendeu alguma parte, pare e pergunte. Ir devagar e entender vale mais do que ir rápido e copiar.

---

## Como trabalhar com o seu guia (Claude)

Abra o VS Code na pasta `loja-pesca` e converse com o Claude. Algumas frases úteis:

| Quando você... | Diga algo como |
|---|---|
| Não entendeu | "Explica de novo de um jeito mais simples" / "Me dá um exemplo do dia a dia" |
| Quer tentar sozinho | "Me dá só uma dica, não a resposta" |
| Quer saber o porquê | "Por que a gente fez assim e não de outro jeito?" |
| Travou num erro | "Deu esse erro: (cola o erro). O que significa?" |
| Quer saber onde está | "Em que fase a gente está? O que falta?" |
| Teve uma ideia nova | "Quero adicionar X no site, dá pra colocar no backlog?" |
| Terminou uma sessão | "Vamos registrar no diário o que fiz hoje" |

**Combinados:**
- Sempre que der, **você digita o código**. Ler e digitar ajuda a fixar muito mais do que só olhar.
- No fim de cada sessão, anote no [DIARIO.md](DIARIO.md) o que aprendeu e o que ficou de dúvida.
- No fim de cada fase tem um **"Teste seu entendimento"**. Responda com suas palavras antes de avançar.

---

## O que vamos construir

> **Sunset Hook** 🌅🪝: uma loja de pesca online, moderna e jovem, com clima de "Miami" (pôr do sol, barco, alegria) e cores alegres. Não tem loja física: é só site. Além de vender, ela **ensina** a pescar. *(Decisões completas no [DIARIO.md](DIARIO.md).)*

### Área livre (qualquer pessoa, sem login)
- Ver o catálogo de produtos
- Menu de categorias (**Varas, Iscas artificiais, Iscas naturais, Utensílios**) e ver os produtos de cada uma
- Página do produto com **imagem, descrição e preço** e uma parte **"Ideal para"**: para quais peixes serve, rio ou mar, fundura e clima
- **Guias de pesca:** para que serve cada utensílio e como fazer nós, com texto passo a passo e **vídeo curto** (5 a 10 s)

### Área do cliente (precisa de login)
- Criar conta e fazer login
- Botões **"Adicionar ao carrinho"** e **"Comprar agora"**. Se a pessoa não estiver logada, vai para o login; depois do login, o item **já cai no carrinho** (ou segue direto para finalizar)
- **Carrinho** individual: juntar vários produtos e pagar tudo junto
- **Finalizar compra:** nome, e-mail, telefone, CEP (o site **preenche rua, cidade e estado sozinho**), número e complemento
- **Pagamento simulado:** escolher Pix, cartão de crédito, débito ou boleto e seguir. Nenhum dinheiro de verdade passa por lá, e o site **nunca** pede número de cartão
- Receber um **código do pedido** e ver o **status** em "Meus pedidos"

### Área do administrador (só com login de admin)
- Cadastrar, editar e remover **categorias**
- Cadastrar, editar e remover **produtos**, vinculando cada um a uma categoria
- Ver todos os **pedidos** feitos no site
- Atualizar o status de um pedido para **Despachado** ou **Entregue** (manualmente)

### Como as peças se encaixam

```
  Navegador do cliente           Servidor (back-end)            Banco de dados
 ┌──────────────────┐   pede   ┌──────────────────────┐  lê/  ┌──────────────────┐
 │  FRONT-END       │ ───────► │  API em Python       │ ────► │  PostgreSQL      │
 │  TypeScript      │          │  (FastAPI)           │ grava │  produtos,       │
 │  o que a pessoa  │ ◄─────── │  regras do negócio   │ ◄──── │  categorias,     │
 │  vê e clica      │  devolve │  e segurança         │       │  pedidos...      │
 └──────────────────┘   dados  └──────────────────────┘       └──────────────────┘
```

Uma analogia: o **front-end** é o balcão da loja, a parte que o cliente vê. A **API** é o vendedor, que recebe os pedidos, confere as regras e vai buscar as coisas. O **banco de dados** é o estoque, onde tudo fica guardado e organizado.

---

## Mapa das fases

| Fase | O que você faz | O que você aprende |
|---|---|---|
| 0. Preparar o computador | Instalar as ferramentas | O que é terminal, editor, linguagem |
| 1. Sonhar e planejar | Decidir como o site vai ser e montar o backlog | Requisitos, MVP, histórias de usuário, priorização |
| 2. Desenhar | Criar as telas com o Claude Design | Interface, experiência do usuário, protótipo |
| 3. GitHub | Criar conta e repositório | Git, commits, versionamento |
| 4. Front-end | Construir as telas com dados de mentira | HTML, CSS, TypeScript, React, componentes |
| 5. Banco de dados | Criar as tabelas no PostgreSQL | SQL, tabelas, relacionamentos |
| 6. API | Criar o back-end em Python | Python, HTTP, APIs, validação |
| 7. Ligar tudo | Conectar front + API + banco, login do admin | Integração, autenticação, segurança |
| 8. Deploy | Publicar o site na internet | Hospedagem, variáveis de ambiente |
| 9. Melhorias | O que você quiser! | Autonomia |

> **Por que o front-end vem antes do banco?** Porque assim você vê resultado na tela logo no começo, e isso motiva. Primeiro as telas funcionam com **dados de mentira** (fixos no código). Depois a gente troca por dados de verdade vindos do banco.

**Ritmo sugerido:** sessões de 1 a 2 horas, algumas vezes por semana. Não é corrida. Se uma fase levar o dobro do tempo, tudo bem.

---

## Fase 0: Preparar o computador

**Objetivo:** deixar o computador pronto para programar.

**Você vai aprender:**
- O que é uma **linguagem de programação** (um jeito de dar instruções ao computador que ele consegue seguir)
- O que é o **terminal** (uma tela onde você digita comandos em vez de clicar)
- O que é um **editor de código** (um "Word" feito para programar)

**Passo a passo** (o guia explica cada passo **antes** de fazer e só segue quando você não tiver mais dúvidas):

| ✓ | Passo | Para que serve | Entrega esperada |
|---|---|---|---|
| [x] | **VS Code** (editor de código) | Onde você escreve código e conversa com o Claude | *Já estava instalado* |
| [x] | Conhecer o **VS Code** | Saber se localizar no editor | Você abre a pasta `loja-pesca`, abre um arquivo pelo Explorador e abre o terminal integrado (`Ctrl + '`) |
| [x] | Conhecer o **Claude Code** | Saber conversar com o guia | Você faz uma pergunta, sabe mencionar um arquivo com `@` e entende a caixa de **permissão** que aparece quando o Claude quer fazer algo |
| [x] | Instalar o **Git** | Guarda o histórico do seu código | `git --version` mostra um número |
| [x] | Instalar o **Node.js** (versão LTS) | Roda o TypeScript e as ferramentas do front-end | `node --version` e `npm --version` mostram números |
| [x] | **Python** | Linguagem do back-end | *Já estava instalado* (`python --version` mostra 3.15) |
| [x] | Instalar o **PostgreSQL** + **pgAdmin** | O banco de dados e um programa para enxergar ele | O pgAdmin abre e conecta no servidor local; a senha do banco está guardada num lugar seguro (não num arquivo do projeto!) |
| [x] | Testar tudo no terminal do VS Code | Conferir que o computador "enxerga" as ferramentas | `git --version`, `node --version` e `python --version` mostram números |
| [x] | Aprender 5 comandos de terminal: `cd` (entrar numa pasta), `ls` (listar), `mkdir` (criar pasta), `cd ..` (voltar), `cls` (limpar a tela) | Andar pelo computador sem o mouse | Você cria uma pasta de teste, entra nela, volta e lista o conteúdo sozinho |

**Entrega esperada da fase:** os comandos de versão mostram um número, o pgAdmin abre, você consegue navegar entre pastas pelo terminal e sabe usar o básico do VS Code e do Claude Code.

**Teste seu entendimento:**
1. Com suas palavras: o que é o terminal?
2. Por que a gente precisa instalar o Python *e* o Node.js? (Dica: são duas linguagens, uma para cada lado do site.)

---

## Fase 1: Sonhar e planejar

**Objetivo:** decidir **o que** vamos construir antes de construir. Esta é uma das fases mais importantes. Em empresa de verdade, projeto mal planejado é projeto que atrasa.

**Você vai aprender:**
- **Requisitos:** o que o sistema precisa fazer
- **MVP** (Produto Mínimo Viável): a menor versão do site que já é útil. Primeiro o essencial, depois os enfeites.
- **Histórias de usuário:** um jeito de escrever tarefas do ponto de vista de quem usa.
  Formato: *"Como **[quem]**, eu quero **[o quê]**, para **[por quê]**."*
  Exemplo: *"Como cliente, eu quero filtrar por categoria, para achar molinetes mais rápido."*
- **Backlog:** a lista de tudo que precisa ser feito, em ordem de prioridade
- **Critérios de aceite:** como saber que uma tarefa está "pronta"
- **Quadro Kanban:** colunas *A fazer → Fazendo → Feito*

### 1.1 Conversa de descoberta
O guia vai te fazer perguntas como estas. Pense com calma, não tem resposta certa:
- Qual o **nome** da loja? Tem um estilo (rústico, moderno, esportivo)?
- Quais **categorias** de produto a loja vende?
- Que informações um produto precisa ter além de nome, foto, descrição e preço? (marca? estoque? tamanho?)
- Como o cliente compra: **um produto por vez** ou com **carrinho**? (Sugestão: começar com um por vez e colocar o carrinho como melhoria.)
- Que dados pedimos do cliente na compra? (nome, e-mail, telefone, endereço...)
- Quais **status** um pedido pode ter? (sugestão abaixo)
- O cliente acompanha o pedido **pelo código** ou **fazendo login**? (Sugestão: começar pelo código + e-mail; login de cliente vira melhoria.)
- Tem algo que você viu em outros sites e queria ter no seu?

### 1.2 Separar MVP de melhorias
Pegue todas as ideias e separe em duas listas: **"precisa ter na versão 1"** e **"seria legal depois"**.

### 1.3 Montar o backlog
O guia vai criar com você um **quadro de backlog visual** (um artefato do Claude, uma página com as tarefas em colunas) para você mover as tarefas conforme avança. Mais pra frente dá pra levar o backlog para o **GitHub Projects**, que é o que muita empresa usa.

Cada tarefa ganha uma **etiqueta (tag)** dizendo de que "parte do site" ela é. Assim você vai criando o mapa mental de onde cada coisa se encaixa:

| Tag | O que entra aqui |
|---|---|
| `Planejamento` | Decidir o que fazer, escrever histórias, priorizar |
| `Design` | Desenhar telas, cores, estilo |
| `GitHub` | Conta, repositório, branches, pull requests |
| `Front-end` | Telas que rodam no navegador (o balcão da loja) |
| `Banco de dados` | Tabelas e SQL (o estoque) |
| `API` | O back-end em Python (o vendedor) |
| `Integração` | Ligar front-end, API e banco |
| `Segurança` | Login, senhas, proteção do admin |
| `Deploy` | Colocar o site na internet |

Cada tarefa também recebe uma **prioridade** (ex.: *Alta / Média / Baixa*, ou a técnica **MoSCoW**: *Must, Should, Could, Won't*, que o guia explica na hora).

> 🗂️ **O quadro de verdade está aqui:** [Backlog Sunset Hook](https://claude.ai/artifact/BGhow1TTsyRehb6pzUY81g). Ele é a versão oficial e atualizada (com H23 CEP automático, H24 catálogo variado, H25 idiomas e H26 pagamento real). A tabela abaixo é só o rascunho que deu origem a ele.

Rascunho inicial do backlog:

| ID | História | Tags | Fase |
|---|---|---|---|
| E1 | **Catálogo** | | |
| H01 | Como cliente, quero ver todos os produtos na página inicial | Front-end, API, Banco de dados | 4 |
| H02 | Como cliente, quero escolher uma categoria no menu e ver só os produtos dela | Front-end, API | 4 |
| H03 | Como cliente, quero abrir um produto e ver imagem, descrição e preço | Front-end, API | 4 |
| H16 | Como cliente, quero ver no produto para quais peixes, ambiente (rio/mar), fundura e clima ele é ideal, para comprar certo | Front-end, API, Banco de dados | 4 |
| H22 | Como pescador experiente, quero filtrar os produtos (por peixe, rio/mar e faixa de preço, além da categoria), para ir direto ao que preciso sem passar pelo básico | Front-end, API | 4/7 |
| E2 | **Conta do cliente** | | |
| H17 | Como cliente, quero criar uma conta e fazer login, para ter meu carrinho e meus pedidos | Segurança, Front-end, API, Banco de dados | 7 |
| H18 | Como cliente sem login, quero ser levado ao login ao clicar em "Adicionar ao carrinho" ou "Comprar agora" e, depois de entrar, ver o item já no carrinho, para não perder o que escolhi | Front-end, Segurança | 7 |
| E3 | **Carrinho e compra** | | |
| H04 | Como cliente, quero juntar vários produtos no meu carrinho e mudar as quantidades | Front-end, API, Banco de dados | 4/7 |
| H19 | Como cliente, quero informar meus dados de entrega e ter rua, cidade e estado preenchidos pelo CEP, para comprar mais rápido | Front-end, Integração | 7 |
| H05 | Como cliente, quero escolher a forma de pagamento (Pix, crédito, débito, boleto; simulado) e receber um código de pedido | Front-end, API | 7 |
| H06 | Como cliente, quero ver em "Meus pedidos" o status de cada compra | Front-end, API | 7 |
| E4 | **Guias de pesca** | | |
| H20 | Como pescador iniciante, quero ver para que serve cada utensílio, para comprar certo e pescar melhor | Front-end, API, Banco de dados | a definir |
| H21 | Como pescador, quero aprender nós de anzol com texto passo a passo e um vídeo curto (5 a 10 s), para conseguir fazer sozinho | Front-end, Design | a definir |
| E5 | **Administração** | | |
| H07 | Como admin, quero entrar com e-mail e senha numa área protegida | Segurança, API, Front-end | 7 |
| H08 | Como admin, quero cadastrar/editar/remover categorias | Front-end, API, Banco de dados | 7 |
| H09 | Como admin, quero cadastrar/editar/remover produtos e escolher a categoria | Front-end, API, Banco de dados | 7 |
| H10 | Como admin, quero ver a lista de pedidos (com filtro por status) | Front-end, API | 7 |
| H11 | Como admin, quero mudar o status de um pedido para Despachado ou Entregue | Front-end, API | 7 |
| E6 | **Infraestrutura** | | |
| H12 | Criar conta e repositório no GitHub, com fluxo de branch e pull request | GitHub | 3 |
| H13 | Criar banco de dados e tabelas | Banco de dados | 5 |
| H14 | Criar a API | API | 6 |
| H15 | Publicar o site na internet | Deploy | 8 |

**Entrega esperada da fase:** uma descrição escrita do site (no DIARIO.md), uma lista de MVP x melhorias e um **quadro Kanban** (artefato) com todas as histórias, cada uma com tags, prioridade e critérios de aceite.

**Teste seu entendimento:**
1. O que é um MVP e por que não fazer tudo de uma vez?
2. Escreva uma história de usuário nova, inventada por você.

---

## Fase 2: Desenhar as telas (Claude Design)

**Objetivo:** ver como o site vai ficar **antes** de programar. Mudar um desenho é muito mais barato que mudar código.

**Você vai aprender:**
- **UI** (interface: o visual) e **UX** (experiência: se é fácil de usar)
- **Protótipo:** uma versão de mentira para testar a ideia
- **Paleta de cores, tipografia, espaçamento:** o básico de design
- **Responsividade:** o site precisa funcionar no celular também

> 🎨 **Desenho das telas:** [Sunset Hook – telas](https://claude.ai/artifact/HN4uGk5Gb5GTri9z1bPbaY). A logo está em `docs/`.

**Passo a passo:**
- [x] Escolher cores e estilo (o guia mostra exemplos)
- [x] Usar o **Claude Design** para criar as telas, descrevendo em português o que você quer e ajustando por conversa
- [x] Telas da área livre:
  - [x] Página inicial (menu de categorias + 🔥 destaques da semana + todos os produtos com filtros)
  - [x] Página de uma categoria (filtros na lateral + ordenar por)
  - [x] Página do produto (carrossel de fotos que amplia, preço, estoque, "Ideal para", "Você também pode gostar")
  - [x] Entrar / criar conta
  - [x] Carrinho
  - [x] Finalizar compra (dados, CEP automático, pagamento: Pix, crédito, débito ou boleto)
  - [x] Pedido confirmado (mostra o código)
  - [x] Meus pedidos (substituiu o "acompanhar pedido por código")
  - [x] Guias de pesca (lista com abas + página do guia com vídeo, passo a passo e produtos usados). Programar fica para o fim (prioridade Extra)
- [x] Telas do admin:
  - [x] Login
  - [x] Lista e formulário de categorias
  - [x] Lista e formulário de produtos
  - [x] Lista de pedidos (com botão de mudar status)
- [x] Ver como fica no celular (as telas se ajeitam sozinhas; decidimos não fazer versão separada)
- [x] Revisar: "um cliente que nunca viu o site conseguiria comprar sozinho?" (o Miguel testou e achou o furo do login 👏)

**Pronto quando:** você olha as telas e pensa "é isso que eu quero construir".

**Teste seu entendimento:**
1. Qual a diferença entre UI e UX?
2. Por que desenhar antes de programar?

> **Respostas do Miguel (17/12/2026):**
> - O filtro que mostra só os peixes certos é **UX** (facilita usar o site).
> - Desenhar antes serve "pra saber como vai ficar antes" e porque o visual "é a principal parte para atrair clientes, então demanda perfeição".

---

## Fase 3: GitHub e Git

**Objetivo:** guardar seu código na nuvem com todo o histórico de mudanças.

**Você vai aprender:**
- **Git:** um "salvar com histórico". Cada **commit** é uma foto do projeto naquele momento, e dá pra voltar para qualquer foto.
- **GitHub:** um site que guarda seus repositórios na nuvem (e funciona como portfólio!)
- **Repositório:** a pasta do projeto com todo o histórico
- **Mensagem de commit:** como escrever uma boa ("Adiciona página de produto" em vez de "mudanças")
- **.gitignore:** a lista do que **não** deve ir pro GitHub (senhas, arquivos gerados)
- **Branch:** uma linha paralela do projeto para mexer em algo sem estragar a versão principal (`main`). Analogia: montar uma tralha de pesca nova numa bancada separada antes de colocar na caixa principal.
- **Pull request (PR):** um "pedido para juntar" a sua branch na `main`. É onde você revisa tudo o que mudou antes de juntar. Em empresa, outra pessoa revisa; aqui **você mesmo revisa e aprova**.
- **Merge:** o ato de juntar a branch na `main`.

**Passo a passo:**

| ✓ | Passo | Entrega esperada |
|---|---|---|
| [x] | Criar conta em github.com (o guia acompanha cada tela) | Você entra no GitHub com seu usuário |
| [x] | Ativar a **verificação em duas etapas** (segurança!) | 2FA ativo e os códigos de recuperação guardados num lugar seguro |
| [x] | Configurar seu nome e e-mail no Git (`git config --global ...`) | `git config --global --list` mostra seu nome e e-mail |
| [x] | Criar o arquivo `.gitignore` (com `.env` dentro!) **antes** do primeiro commit | O arquivo existe e você sabe dizer para que ele serve |
| [x] | Criar o repositório `loja-pesca` no GitHub | O repositório aparece no seu perfil |
| [x] | Configurar o repositório para você operar **sozinho**: sem exigir aprovação de outra pessoa nos PRs, apagar a branch automaticamente depois do merge, e proteger a `main` contra ser apagada | As configurações estão feitas e você sabe o que cada uma faz |
| [x] | Conectar a pasta do computador ao repositório | `git remote -v` mostra o endereço do GitHub |
| [x] | Primeiro ciclo direto na `main`: `git add` → `git commit` → `git push` | Seu código aparece no site do GitHub 🎉 |
| [x] | Primeiro **PR**: criar uma branch (`git switch -c docs/readme`), escrever o `README.md` (a "capa" do projeto), commit, push, abrir o PR no GitHub, ler as mudanças e fazer o merge | O PR aparece como *Merged* e o README aparece na página do repositório |
| [x] | Voltar para a `main` atualizada: `git switch main` → `git pull` | Sua pasta local tem o README que veio do merge |

**Entrega esperada da fase:** seu código está no GitHub, você sabe fazer um commit sozinho e já fez **um pull request do começo ao fim** sem ajuda de ninguém.

**Daqui pra frente:** cada tarefa do backlog vira uma **branch** e termina num **PR** que você mesmo mescla. Todo fim de sessão termina com um commit.

**Teste seu entendimento:**
1. Qual a diferença entre Git e GitHub?
2. Por que nunca colocar senha num arquivo que vai pro GitHub?

> **Respostas do Miguel (19/12/2026):**
> - Git é o negócio que você usa pra salvar os seus projetos; o GitHub é onde você coloca seus projetos à mostra.
> - Porque tudo o que vai pro GitHub fica publicado. Se for uma senha que você usa no dia a dia, todo mundo tem acesso a ela, e a segurança cai.

---

## Fase 4: Front-end com dados de mentira

**Objetivo:** transformar o desenho em telas de verdade que rodam no navegador.

**Você vai aprender, nesta ordem:**
1. **HTML:** a estrutura (títulos, parágrafos, imagens, botões). É o esqueleto.
2. **CSS:** o visual (cores, tamanhos, posições). É a roupa.
3. **TypeScript básico:** o comportamento. É o cérebro.
   - **Variáveis** (`const`, `let`): caixinhas com nome que guardam valores
   - **Tipos** (`string`, `number`, `boolean`): o que pode ir em cada caixinha. É o que o TypeScript adiciona ao JavaScript, e ele te avisa do erro **antes** de rodar.
   - **Arrays** (listas) e **objetos** (fichas com campos)
   - **`if`/`else`** (decisões) e **loops** (repetir coisas)
   - **Funções:** um pedaço de código com nome que você reutiliza
   - **Tipos personalizados**, por exemplo:
     ```ts
     type Produto = {
       id: number;
       nome: string;
       preco: number;
       categoria: string;
     };
     ```
4. **React:** montar a tela com **componentes** (peças de Lego reutilizáveis, como um `CartaoProduto` usado várias vezes)
5. **Rotas:** cada página tem um endereço (`/produto/12`, `/admin/pedidos`)

**Ferramentas:** Vite (cria e roda o projeto), React, React Router.

**Passo a passo:**
- [ ] Mini-exercícios de TypeScript num arquivo de teste (o guia passa desafios curtos)
- [x] Criar o projeto `frontend/` com Vite + React + TypeScript
- [x] Entender a estrutura de pastas que foi criada
- [ ] Criar um arquivo com **dados de mentira** (lista de produtos e categorias)
- [ ] Componentes: `Cabecalho`, `MenuCategorias`, `CartaoProduto`, `ListaProdutos`
- [ ] Páginas públicas: Início, Categoria, Produto, Checkout, Confirmação, Acompanhar pedido
- [ ] Páginas do admin (ainda sem login): Categorias, Produtos, Pedidos
- [ ] Deixar parecido com o design da Fase 2
- [ ] Testar no celular (modo responsivo do navegador: tecla F12)
- [ ] Commit!

**Pronto quando:** dá pra navegar por todas as telas, mesmo com dados fixos.

**Teste seu entendimento:**
1. O que é um componente e por que reutilizar?
2. O que acontece se você colocar um texto num campo do tipo `number`? Quem te avisa?

---

## Fase 5: Banco de dados (PostgreSQL)

**Objetivo:** criar o lugar onde os dados ficam guardados de verdade.

**Você vai aprender:**
- **Banco relacional:** dados em **tabelas** (como planilhas), com **linhas** (registros) e **colunas** (campos)
- **Chave primária** (`id`): o "RG" de cada linha
- **Chave estrangeira:** uma coluna que aponta para outra tabela (o produto "aponta" para sua categoria)
- **SQL:** a linguagem do banco. Os 4 comandos principais (o famoso **CRUD**):
  - `INSERT`: criar
  - `SELECT`: ler
  - `UPDATE`: atualizar
  - `DELETE`: apagar
- **JOIN:** juntar tabelas numa consulta ("me dá os produtos com o nome da categoria")
- Por que guardar **preço em centavos** (`8990` em vez de `89.90`): computador erra contas com números quebrados!

**As tabelas** (ver detalhes na [Referência](#referência-modelo-de-dados)):

```
 categories ──< products
                   │
 users ──< orders ──< order_items >── products
              │
              └──< order_status_history
```
(`──<` quer dizer "um para muitos": uma categoria tem muitos produtos.)

**Passo a passo:**
- [ ] Explorar o pgAdmin e criar o banco `loja_pesca`
- [ ] Escrever `database/schema.sql` com as tabelas (você digita, o guia explica cada linha)
- [ ] Escrever `database/seed.sql` com dados de exemplo (categorias e produtos de pesca)
- [ ] Praticar consultas: listar produtos de uma categoria, produtos mais caros, quantos produtos por categoria
- [ ] Commit!

**Pronto quando:** as tabelas existem, têm dados, e você consegue escrever um `SELECT` com `JOIN` sozinho.

**Teste seu entendimento:**
1. Por que `products` tem uma coluna `category_id` em vez do nome da categoria escrito?
2. Por que um pedido precisa da tabela `order_items` separada?

---

## Fase 6: API em Python (FastAPI)

**Objetivo:** criar o "vendedor" que recebe os pedidos do front-end e conversa com o banco.

**Você vai aprender:**
- **Python básico:** variáveis, listas, dicionários, funções, `if`, `for`. Você vai ver que muita coisa é parecida com o TypeScript!
- **HTTP:** como navegador e servidor conversam
  - **Métodos:** `GET` (buscar), `POST` (criar), `PUT`/`PATCH` (alterar), `DELETE` (apagar)
  - **Status:** `200` (ok), `201` (criado), `400` (você mandou errado), `401` (não autorizado), `404` (não achei), `500` (o servidor quebrou)
- **JSON:** o formato de texto que front e back usam para trocar dados
- **Endpoint:** um "endereço" da API que faz uma coisa (`GET /products`)
- **Validação:** nunca confiar no que chega (preço negativo? e-mail sem @?)
- **Ambiente virtual** (`venv`): cada projeto Python com suas próprias bibliotecas
- **Variáveis de ambiente** (`.env`): onde ficam senhas e configurações, **fora** do código
- **Testes automatizados** (`pytest`): código que testa o seu código

**Estrutura do back-end** (aprender a organizar é tão importante quanto programar):
```
backend/
├── app/
│   ├── main.py          ← liga tudo
│   ├── config.py        ← lê as configurações do .env
│   ├── database.py      ← conexão com o banco
│   ├── schemas.py       ← formato dos dados que entram e saem (validação)
│   ├── auth.py          ← login e senha do admin
│   └── routers/         ← endpoints separados por assunto
│       ├── categories.py
│       ├── products.py
│       ├── orders.py
│       └── admin.py
├── tests/
├── requirements.txt     ← lista de bibliotecas
└── .env                 ← senhas (NUNCA vai pro GitHub)
```

**Passo a passo:**
- [ ] Mini-exercícios de Python
- [ ] Criar o `venv` e instalar FastAPI, Uvicorn e psycopg
- [ ] Primeiro endpoint: `GET /health` devolvendo `{"status": "ok"}`
- [ ] Explorar a documentação automática em `http://localhost:8000/docs` (dá pra testar a API por ali!)
- [ ] Endpoints públicos: categorias, produtos, detalhe do produto
- [ ] Endpoint de criar pedido (com o pagamento simulado) e de acompanhar pedido
- [ ] Endpoints do admin: CRUD de categorias e produtos, listar pedidos, mudar status
- [ ] Escrever alguns testes com `pytest`
- [ ] Commit!

**Pronto quando:** todos os endpoints da [Referência](#referência-endpoints-da-api) funcionam pela página `/docs`.

**Teste seu entendimento:**
1. O que acontece, passo a passo, quando alguém abre a página de um produto?
2. Por que a validação tem que ser no back-end, e não só no front-end?

---

## Fase 7: Ligar tudo + login do admin

**Objetivo:** o front-end para de usar dados de mentira e passa a falar com a API.

**Você vai aprender:**
- **`fetch` e `async/await`:** como o TypeScript pede dados à API e espera a resposta
- **Estados de carregamento e erro:** o que mostrar enquanto espera, ou se der problema
- **CORS:** a regra de segurança do navegador sobre quem pode chamar sua API
- **Autenticação:** provar quem você é (login)
- **Hash de senha:** a senha nunca é guardada como ela é, e sim "embaralhada" de um jeito que não dá pra desfazer
- **Token (JWT):** depois do login, o admin recebe uma "pulseira de acesso" que mostra em cada pedido
- **Pagamento simulado:** como funciona um checkout real, e por que **nunca** guardamos número de cartão

**Passo a passo:**
- [ ] Criar `frontend/src/api.ts`, o lugar único que conversa com a API
- [ ] Trocar os dados de mentira pelos da API, página por página
- [ ] Checkout: enviar o pedido, "processar" o pagamento falso, mostrar o código
- [ ] Página de acompanhar pedido funcionando com código + e-mail
- [ ] Criar o usuário admin (por um script, não por uma tela pública!)
- [ ] Tela de login do admin e proteção das rotas `/admin`
- [ ] Testar o fluxo completo: admin cadastra produto → cliente compra → admin despacha → cliente vê "Despachado"
- [ ] Commit!

**Pronto quando:** o fluxo completo funciona do início ao fim no seu computador.

**Teste seu entendimento:**
1. Por que não guardamos a senha do admin "como ela é" no banco?
2. Se alguém tentar chamar `PATCH /admin/orders/5/status` sem estar logado, o que deve acontecer?

---

## Fase 8: Deploy (publicar na internet)

**Objetivo:** qualquer pessoa conseguir acessar seu site por um link.

**Você vai aprender:**
- **Deploy:** colocar o sistema rodando num computador que fica ligado 24h (servidor)
- **Build:** transformar o código do front-end em arquivos otimizados
- **Ambientes:** "local" (seu PC) x "produção" (internet), cada um com sua configuração
- **Deploy automático:** cada `git push` atualiza o site sozinho

**Onde cada parte vai morar (tudo com plano gratuito):**

| Parte | Serviço | Por quê |
|---|---|---|
| Front-end | **Cloudflare Pages** | Grátis, rápido, publica direto do GitHub |
| API Python | **Render** (ou similar) | Roda Python fácil e tem plano gratuito |
| Banco PostgreSQL | **Neon** (ou Supabase) | Postgres grátis na nuvem |

> A Cloudflare também consegue rodar Python (Workers), mas para um primeiro projeto essa combinação é mais simples. Os planos gratuitos mudam de vez em quando. O guia confere os limites atuais na hora do deploy. No plano grátis do Render a API "dorme" quando ninguém usa, então o primeiro acesso pode demorar uns segundos.

**Passo a passo:**
- [ ] Criar o banco no Neon e rodar o `schema.sql` e o `seed.sql` lá
- [ ] Publicar a API no Render, configurando as variáveis de ambiente
- [ ] Publicar o front-end no Cloudflare Pages, apontando para a URL da API
- [ ] Ajustar o CORS para aceitar o domínio do site
- [ ] Testar o fluxo completo **no site publicado** (e no celular!)
- [ ] Mandar o link pra família 🎣

**Pronto quando:** o site está no ar e o fluxo completo funciona por lá.

**Teste seu entendimento:**
1. Por que a senha do banco vai nas "variáveis de ambiente" do Render e não no código?
2. O que acontece com o site quando você faz `git push` agora?

---

## Fase 9: Melhorias (você escolhe)

Ideias para continuar, em ordem aproximada de dificuldade:
- [ ] Busca de produtos por nome
- [ ] Ordenar por preço
- [ ] Controle de estoque (não deixar comprar o que acabou)
- [ ] Produtos em destaque na página inicial
- [ ] Carrinho de compras (vários produtos num pedido)
- [ ] Login de cliente com "Meus pedidos"
- [ ] Painel do admin com números (vendas do mês, produto mais vendido)
- [ ] Upload de imagem do produto (em vez de colar o link) usando Cloudflare R2
- [ ] E-mail simulado de "seu pedido foi despachado"
- [ ] Avaliações de produtos

---

## Referência: estrutura do projeto

```
loja-pesca/
├── PLANO.md           ← este arquivo
├── DIARIO.md          ← seu diário de bordo
├── CLAUDE.md          ← instruções para o guia
├── README.md          ← a "capa" do projeto no GitHub
├── docs/              ← design, decisões, prints
├── frontend/          ← TypeScript + React
├── backend/           ← Python + FastAPI
└── database/          ← schema.sql e seed.sql
```

> **Por que nomes em inglês no código?** É o padrão do mercado: quase toda biblioteca, documentação e empresa usa inglês no código. As telas do site continuam em português. O guia sempre traduz.

## Referência: modelo de dados

| Tabela | Campos principais | Para que serve |
|---|---|---|
| `categories` | id, name, slug, description | Categorias (Varas, Iscas...) |
| `products` | id, category_id, name, description, price_cents, image_url, stock, active | Os produtos |
| `users` | id, name, email, password_hash, role (`admin`/`customer`) | Quem faz login |
| `orders` | id, code, customer_name, customer_email, customer_phone, shipping_address, status, total_cents, created_at | Os pedidos |
| `order_items` | id, order_id, product_id, quantity, unit_price_cents | O que tem dentro de cada pedido |
| `order_status_history` | id, order_id, status, changed_at, changed_by | Histórico de mudanças de status |

> `unit_price_cents` guarda o preço **no momento da compra**. Se o admin mudar o preço amanhã, o pedido antigo continua com o valor certo.

## Referência: status do pedido

```
 PAGO ──► DESPACHADO ──► ENTREGUE
   │
   └────► CANCELADO
```
Como o pagamento é simulado e sempre "aprovado", o pedido já nasce como **Pago**. O admin muda manualmente para **Despachado** e depois **Entregue**. O código do pedido é algo como `PESCA-7K3Q9X`, fácil de digitar e difícil de adivinhar.

## Referência: endpoints da API

| Método | Endereço | Quem | O que faz |
|---|---|---|---|
| GET | `/categories` | todos | Lista categorias |
| GET | `/products?category=varas` | todos | Lista produtos (filtro opcional) |
| GET | `/products/{id}` | todos | Detalhe de um produto |
| POST | `/orders` | todos | Cria pedido com pagamento simulado e devolve o código |
| GET | `/orders/track?code=...&email=...` | todos | Status do pedido |
| POST | `/auth/login` | admin | Login, devolve o token |
| POST / PUT / DELETE | `/admin/categories` | admin | Gerencia categorias |
| POST / PUT / DELETE | `/admin/products` | admin | Gerencia produtos |
| GET | `/admin/orders?status=...` | admin | Lista pedidos |
| GET | `/admin/orders/{id}` | admin | Detalhe do pedido |
| PATCH | `/admin/orders/{id}/status` | admin | Muda o status |

---

## Dicas de VS Code e Claude Code

*(Esta lista cresce durante o projeto: toda dica nova que aparecer, a gente anota aqui.)*

| Onde | Dica |
|---|---|
| VS Code | `Ctrl + '` abre e fecha o **terminal** integrado (aquela tela de comandos na parte de baixo) |
| VS Code | O ícone de folhas no canto esquerdo é o **Explorador**: mostra as pastas e arquivos do projeto |
| VS Code | `Ctrl + S` salva o arquivo. Uma bolinha branca na aba do arquivo = mudança ainda não salva |
| Claude Code | Quando o Claude quer rodar um comando ou mudar um arquivo, aparece uma **caixa de permissão**. Leia o que ele vai fazer antes de aceitar. Se não entender, recuse e pergunte! |
| Claude Code | Digite `@` e o nome de um arquivo para mostrar aquele arquivo ao Claude na sua pergunta |
| VS Code | **Extensão x programa:** extensão é um "acessório" que se encaixa dentro do VS Code (como o Claude Code). Git, Node.js e PostgreSQL são **programas** separados, instalados no Windows. O VS Code só *usa* esses programas |
| VS Code | No terminal, a bolinha ao lado de cada comando mostra o resultado: 🔵 azul = deu certo, 🔴 vermelha = deu erro, ⚪ vazia = linha nova esperando você digitar |
| VS Code | Depois de instalar um programa novo, **feche e abra o VS Code** para o terminal dele enxergar a novidade |
| Terminal | Quando um comando dá certo e não aparece nada, é normal: no terminal, **silêncio quase sempre é sucesso** |
| Terminal | A **seta pra cima** (↑) traz de volta o último comando digitado, sem precisar escrever de novo |
| GitHub | Use o **e-mail disfarçado** (`...@users.noreply.github.com`) no `git config`, para o seu e-mail real não ficar público nos commits |
| Segurança | Códigos de recuperação, senhas e tokens **nunca** vão em print, chat ou na pasta do projeto |
| Terminal | **Ctrl + C** cancela um comando que ficou parado esperando |
| Terminal | **Esc** apaga a linha inteira que você está digitando; **Ctrl + Z** desfaz; `cls` limpa a tela |
| Terminal | No terminal do VS Code, o **botão direito do mouse cola** o que estava copiado. Cuidado! |
| Terminal | No terminal, o **espaço separa as partes** do comando: `git add .` funciona, `git add.` dá erro |
| Git | Nome de branch usa a barra **`/`** (`feat/frontend-inicial`), nunca a barra invertida `\`, que é a dos caminhos do Windows |
| Git | `-u` é o mesmo que `--set-upstream`. Um tracinho vem com letra (`-u`), dois tracinhos com palavra inteira (`--set-upstream`) |
| Terminal | Digite o começo de um nome de arquivo e aperte **Tab**: o terminal completa sozinho |
| GitHub | Se o login do `git push` pelo navegador travar, use o modo com código: `git config --global credential.gitHubAuthModes device` e digite o código em github.com/login/device |
| Segurança | Antes de clicar em "Authorize", confira: quem pede, se o endereço é github.com e se foi você que pediu |

---

## Glossário rápido

| Termo | Significado |
|---|---|
| **Front-end** | A parte do site que roda no navegador, o que a pessoa vê |
| **Back-end** | A parte que roda no servidor: regras, segurança, dados |
| **API** | O "cardápio" de operações que o back-end oferece ao front-end |
| **Banco de dados** | Onde os dados ficam guardados de forma organizada |
| **SQL** | Linguagem para conversar com o banco |
| **Variável** | Uma caixinha com nome que guarda um valor |
| **Função** | Um bloco de código com nome que faz uma tarefa |
| **Tipo** | O "formato" de um dado: texto, número, verdadeiro/falso |
| **Bug** | Um erro no programa |
| **Debug** | Caçar e consertar bugs |
| **Biblioteca** | Código pronto feito por outras pessoas que você reutiliza |
| **Commit** | Uma "foto" salva do projeto no Git |
| **Repositório** | A pasta do projeto com todo o histórico |
| **Deploy** | Publicar o sistema para funcionar na internet |
| **CRUD** | Create, Read, Update, Delete: as 4 operações básicas |
| **JSON** | Formato de texto para trocar dados: `{"nome": "Vara", "preco": 8990}` |
| **Token** | Uma "pulseira de acesso" que prova que você fez login |
| **Terminal** | Uma tela onde você dá ordens ao computador digitando, em vez de clicar |
| **Editor de código** | Um programa para escrever código, tipo um "Word" para programar (o nosso é o VS Code) |
| **Branch** | Uma linha paralela do projeto para mexer sem estragar a versão principal |
| **Pull request (PR)** | Um "pedido para juntar" uma branch na versão principal, com as mudanças para revisar |
| **Merge** | Juntar uma branch na versão principal |
| **Git** | Programa no seu computador que guarda o histórico do código, como uma câmera que tira fotos do projeto |
| **GitHub** | Site na internet que guarda essas fotos na nuvem, como um álbum online |
| **Instalador** | O arquivo que você baixa e que coloca um programa no computador (aquele do "Próximo, Próximo, Concluir") |
| **Kanban** | Quadro com colunas (A fazer → Fazendo → Feito) para acompanhar tarefas |
| **Tag (etiqueta)** | Um rótulo que diz de que tipo é uma tarefa (Front-end, API...) |
| **Markdown** | Jeito de formatar texto com símbolos simples (`#` título, `-` lista, `**negrito**`). Arquivos `.md` |
| **Main** | A branch principal, a versão oficial do projeto |
| **Origin** | Apelido do endereço do seu repositório no GitHub ("origem") |
| **2FA** | Verificação em duas etapas: senha + código do celular |
| **npm** | Node Package Manager: a "loja de peças de código prontas" que baixa e organiza pacotes (React, Vite...) no projeto |
| **Pacote** | Um pedaço de código pronto, feito por outras pessoas, que você instala com o npm |
| **Vite** | ("rápido" em francês) Ferramenta que cria a estrutura do projeto do site e roda ele no navegador enquanto você programa |

### Comandos do Git (cola rápida)

| Comando | Tradução | O que faz | Direção |
|---|---|---|---|
| `git init` | iniciar | Faz o Git começar a vigiar a pasta (só uma vez por projeto) | 💻 |
| `git status` | situação | Mostra o que mudou e o que vai entrar na próxima foto | 💻 |
| `git add .` | adicionar | Chama tudo que mudou pro enquadramento da foto | 💻 |
| `git commit -m "..."` | registrar + **m**ensagem | Tira a foto, com uma legenda | 💻 |
| `git push` | empurrar | Envia as fotos do notebook pro GitHub | 💻 → 🌐 |
| `git push -u origin nome` | empurrar + **u**pstream ("lembre o caminho") | **Primeiro** envio de uma branch nova: diz pra onde (`origin`) e qual branch. Depois disso, basta `git push` | 💻 → 🌐 |
| `git pull` | puxar | Traz as fotos novas do GitHub pro notebook | 🌐 → 💻 |
| `git switch nome` | trocar | Troca de branch (de álbum) | 💻 |
| `git switch -c nome` | trocar + **c**riar | Cria uma branch nova e já vai pra ela | 💻 |
| `git branch -d nome` | galho + **d**eletar | Apaga uma branch do notebook | 💻 |
| `git remote add origin URL` | remoto | Guarda o endereço do GitHub com o apelido `origin` | 💻 |
| `git log --oneline` | diário de bordo, uma linha | Lista as fotos já tiradas | 💻 |

**Pull request ≠ `git pull`:** o `git pull` traz coisas do GitHub pro notebook. O **pull request** é uma página no GitHub onde você pede pra `main` puxar o rascunho pra dentro dela.

### Como descobrir sozinho o que uma palavra nova significa
1. **Traduza a palavra do inglês.** Quase todo comando é um verbo simples: push = empurrar, switch = trocar, merge = juntar.
2. **Pergunte "onde?"**: isso acontece no notebook 💻 ou no GitHub 🌐? E "pra onde vai"?
3. **Letra com tracinho é abreviação** de uma palavra em inglês: `-m` message, `-c` create, `-d` delete, `-u` upstream ("lembre o caminho").
4. **Procure aqui no glossário** (Ctrl + F no PLANO.md).
5. **Peça ajuda ao próprio comando:** `git switch --help` abre a explicação oficial.
6. **Só então pergunte ao Claude**, já dizendo o que você acha que é. Chutar antes ajuda a memorizar.

*(O glossário cresce com você: toda palavra nova que aparecer, a gente adiciona aqui.)*
