# Diário de bordo 🎣

Ao fim de cada sessão, registre aqui (o guia te ajuda). Isso vira a memória do projeto e mostra o quanto você evoluiu.

## Modelo

```
### Sessão N: DD/MM/AAAA (fase X)
**O que fiz:**
**Passo a passo do que fizemos:** (em tom de conversa, na ordem: o que foi feito, para que serve, que comando ou arquivo foi usado)
1. ...
2. ...
**O que aprendi:**
**O que ficou de dúvida:**
**Próximo passo:**
```

---

## Decisões do projeto
*(Preenchido na Fase 1: nome da loja, categorias, estilo, o que entra no MVP...)*

- **10/12/2026: linguagens do site.** Conversamos se dava pra fazer tudo em Python (o Python montando as páginas) ou seguir o plano original. Escolhi o plano original: **Python no back-end** (o "vendedor") e **TypeScript + React no front-end** (o "balcão"), porque o navegador só entende HTML, CSS e JavaScript. Por isso preciso do Node.js.
- **10/12/2026: nome da loja: Sunset Hook** 🌅🪝 ("anzol do pôr do sol"). Foi o que mais encaixou com a vibe Miami + pesca.
- **10/12/2026: carrinho na primeira versão.** O cliente junta vários produtos e paga tudo junto. Motivo: "em loja de pesca ninguém compra uma coisa só, é uma necessidade". Site todo em português; só o nome é em inglês.
- **10/12/2026: login de cliente.** O cliente terá conta (login). Navegar e ver tudo é livre. Para **adicionar ao carrinho** ou **comprar agora**, vai para o login, porque cada um tem seu carrinho individual. Depois do login, o item **já cai no carrinho** (ou segue para finalizar). O CEP preenche o endereço sozinho.
- **10/12/2026: dados da compra.** Endereço, número, complemento, CEP e forma de pagamento. Pagamento **só simulado**: o cliente escolhe Pix, crédito, débito ou boleto e segue, sem digitar dados de cartão. Integração real fica para o futuro.
- **10/12/2026: sem loja física.** É só site, então não terá endereço nem "como chegar".
- **10/12/2026: ideia da logo.** Pôr do sol de fundo, um **tucunaré pulando da água** e um **anzol**. Estilo **Synthwave** (retrô anos 80, sol listrado, rosa/roxo/laranja), que atrai o público jovem.
- **10/12/2026: propósito da loja.** Atrair o **público jovem**, que fica de fora da pesca por falta de recursos e de direcionamento. Por isso a loja tem produtos do **básico ao avançado** e ensina.
- **10/12/2026: mais categorias.** Além de varas, iscas e utensílios: **vestuário** (camisa de pesca, boné, chapéu, bota) e **equipamentos** (caixa térmica...). Também **produtos da marca Sunset Hook** (garrafa e camisa com a logo).
- **10/12/2026: alcance global.** O "Ideal para" cobre peixes e regiões **do mundo todo**, não só do Brasil. Site em outros idiomas e moedas fica como melhoria futura.
- **10/12/2026: prioridades combinadas.** 1º Essencial (MVP): catálogo, login, carrinho, finalizar compra, pagamento simulado, painel do admin. 2º Diferencial: "Ideal para", filtros, CEP automático. 3º Extra: guias e vídeos de nós.
- **10/12/2026: logo pronta** (feita no Claude Design), salva em `docs/`.
- **10/12/2026: paleta de cores do site.** Deep Ocean (azul petróleo escuro), Turquesa, Sunset (laranja), Coral e Sand (areia), mais verde-escuro e azul-marinho, no estilo das camisas polo clássicas. Remetem a céu, água e areia.
- **10/12/2026: filtros.** O site serve tanto para iniciantes quanto para especialistas. O especialista quer ir direto ao produto, então a loja terá **filtros** para achar rápido (categoria e outros a definir).
- **10/12/2026: estilo da loja.** Moderno, para jovens (uns 20 anos). Clima "Miami": pôr do sol, barco, felicidade. Cores alegres que lembrem pesca. Site bem interativo, dinâmico e diferente.
- **10/12/2026: ideia nova, guias de pesca.** Além de vender, o site ensina: para que serve cada utensílio (anzol, boia...), como fazer nós de anzol, dicas sobre peixes. Do mais básico ao mais avançado, acessível para todo mundo. *(Ainda decidir: entra na primeira versão ou depois?)*
- **10/12/2026: categorias.** Loja completa: varas, iscas artificiais, iscas naturais (vivas), utensílios/acessórios (anzol, boia, linha...).
- **10/12/2026: página do produto turbinada.** Além de foto, descrição e preço, cada produto tem uma **recomendação**: para quais peixes serve (uns 5), e em que ambiente funciona melhor (rio ou mar, fundura, clima frio ou calor). A ideia: "use isso e vai dar certo".
- **10/12/2026: vídeos de nós.** Nos guias, vídeos curtos animados (5 a 10 segundos) mostrando como fazer cada nó, junto com o texto do passo a passo.
- **10/12/2026: versões das ferramentas.** Node.js **LTS 26**, PostgreSQL **18** (o pgAdmin vem junto), Git na versão mais nova do site oficial, Python 3.14/3.15 (o que já estava instalado).

---

## Sessões

### Sessão 1: 10/12/2026 (fases 0, 1 e começo da 2)
**O que fiz:** preparei o computador, planejei a loja inteira, montei o quadro Kanban, criei a logo e o desenho da página inicial.

**Passo a passo do que fizemos:**
1. Conferimos o que já tinha no computador: o VS Code e o Python (3.15) já estavam instalados.
2. Entendi que **Git** (programa que tira "fotos" do projeto) é diferente de **GitHub** (o site que guarda essas fotos na nuvem), e que programas como Git, Node e PostgreSQL se instalam no Windows, baixando do **site oficial**. Não são extensões do VS Code.
3. Discutimos se dava para fazer tudo em Python. Escolhi o plano original: Python no back-end e TypeScript no front-end, porque o navegador só entende HTML, CSS e JavaScript.
4. Instalei o **Git** (editor padrão: VS Code; branch inicial: main), o **Node.js 26 LTS** (versão estável) e o **PostgreSQL 18** com o pgAdmin (senha guardada em lugar seguro, porta 5432).
5. Testei no terminal: `git --version`, `node --version` e `python --version` responderam com números.
6. Aprendi os comandos de terminal: `ls` (listar), `mkdir` (criar pasta), `cd` (entrar), `cd ..` (voltar), `cls` (limpar a tela) e `rmdir` (apagar pasta). Criei e apaguei a pasta `treino`.
7. Abri o **pgAdmin** e conectei no banco. O gráfico mostra o movimento do "depósito" (conexões, operações, linhas lidas e gravadas).
8. Fase 1: decidi o nome **Sunset Hook**, o estilo synthwave/Miami, as categorias, o carrinho, o login de cliente, o pagamento simulado, o CEP automático, o "Ideal para" e os guias de pesca.
9. Aprendi o que é **requisito**, **história de usuário**, **backlog**, **prioridade** e **MVP**, e combinamos a ordem: Essencial → Diferencial → Extra → Futuro.
10. Montamos o **quadro Kanban** com 31 tarefas e etiquetas por área. Movi o P03 para Feito.
11. Fase 2: criei a **logo** (salva em `docs/`) e escolhi a paleta (Deep Ocean, Turquesa, Sunset, Coral, Sand, verde-escuro e azul-marinho). O Claude desenhou a **página inicial**, e eu ajustei a frase do topo, o tamanho da logo e a cor dos cartões.

**O que aprendi** (com as minhas palavras): aprendi a mexer no VS Code e no Claude, o que são o Git, o Node, o pgAdmin e o terminal, e para que servem. Descobri o MVP, os requisitos e a importância deles, o quadro Kanban e a lista de importância (prioridade). Fiz o nome da loja, o planejamento e o design, e sei o que é o GitHub. Aprendi também os comandinhos de terminal: `cd`, `ls`, `mkdir`, `rmdir`, `cd ..` e `cls`.

**O que ficou de dúvida:** nenhuma por enquanto.

**Próximo passo:** colocar a foto realista do barco ao pôr do sol na página inicial e desenhar as outras telas (produto, carrinho, finalizar compra, meus pedidos, admin). Tarefa D02, que está em "Fazendo".

### Sessão 2: 16/12/2026 (fim da fase 2)
**O que fiz:** terminei o desenho de todas as telas da loja e do admin. Fase 2 concluída! ✅

**Passo a passo do que fizemos:**
1. Fiz uma foto realista (vara, molinete e caixa de iscas num barco, com o lago ao pôr do sol), salvei em `docs/` e ela entrou no topo da página inicial.
2. Desenhamos a **página do produto**: carrossel de fotos (frente, trás, lado...) que amplia ao clicar, sem abrir outra página. Minhoca e anzol têm uma foto só.
3. Em vez de fazer uma tela para cada produto, o Claude fez **uma tela "molde"** que muda conforme o produto clicado. O site de verdade vai funcionar assim, buscando os dados no banco.
4. Mandei fotos dos produtos com a marca Sunset Hook (vara, molinete, isca Zara, camisa, boné, caixa térmica, anzóis, minhoca). Uma foto de camisa era de **outra marca** e ficou de fora, porque não dá para vender produto dos outros como se fosse nosso.
5. Criamos a **página de categoria** estilo loja grande: filtros na lateral (peixe, rio ou mar, preço, nível) e "ordenar por".
6. Na página do produto entrou o **"Você também pode gostar"**, com cartões menores de produtos parecidos.
7. Na página inicial: **🔥 Destaques da semana** com 4 produtos e, abaixo, **Todos os produtos** (17) com filtros que funcionam. O botão "Ver produtos" leva para lá.
8. O Claude desenhou o resto de uma vez: **entrar/criar conta, carrinho, finalizar compra** (com CEP automático e Pix, crédito, débito ou boleto, sem pedir número de cartão), **pedido confirmado** e **meus pedidos**, mais o **painel do admin** (pedidos, produtos, categorias).
9. Testei e achei um **furo de segurança**: o login aceitava qualquer e-mail e senha. Corrigimos para conferir com as contas criadas.
10. Coloquei o **estoque** na página do produto ("14 em estoque", "Últimas 3 unidades!", "Esgotado").
11. Descobri que mudar o estoque no admin não muda na loja: cada tela do desenho tem sua própria memória. É exatamente isso que o **banco de dados** + a **API** vão resolver nas fases 5 a 7.
12. Desenhamos os **Guias de pesca**: lista com abas (Nós, Utensílios, Peixes) e a página de cada guia com vídeo curto, passo a passo, dica e os produtos usados. Os vídeos de verdade e a programação ficam para o fim, porque são prioridade **Extra** (H20 e H21).

13. Mandei as fotos que faltavam (até a garrafa térmica). Agora os 17 produtos têm foto.
14. Aprendi a diferença entre **UI** (o visual: cores, botões, fotos) e **UX** (a experiência: se é fácil e rápido de usar).

**O que aprendi** (com as minhas palavras): o filtro que mostra só os peixes certos é UX. Desenhar antes serve pra saber como vai ficar, e o visual é a principal parte pra atrair clientes, então demanda perfeição.

**O que ficou de dúvida:** *(o Miguel completa, se tiver)*

**Próximo passo:** começar a **Fase 3: GitHub**: criar a conta, ativar a verificação em duas etapas e fazer o primeiro commit.

---

## Sessão 3: 17/12/2026 (Fase 3: GitHub, parte 1)

**Passo a passo do que fizemos:**
1. Entrei no GitHub pelo notebook com a conta que eu já tinha no celular (**MiguelLuna15**). Não precisei baixar nada: o **Git** já estava instalado.
2. Ativei a **verificação em duas etapas (2FA)** com um app autenticador no celular. Agora, pra entrar, precisa da senha **e** do código de 6 números.
3. Mandei sem querer um print com os **códigos de recuperação**. Aprendi que eles são a chave reserva da conta e nunca podem ser mostrados. Gerei códigos novos e os antigos pararam de valer.
4. Liguei o **e-mail privado** no GitHub e configurei minha assinatura no Git (`git config --global user.name` e `user.email`) com o e-mail disfarçado, pra meu e-mail de verdade não ficar público.
5. Criei o arquivo **`.gitignore`** com o `.env` dentro, **antes** do primeiro commit. É a lista do que nunca vai pro GitHub (senhas!).
6. Criei a pasta do projeto no GitHub, o **repositório** `Loja-pesca`.
7. O Claude conferiu as fotos da pasta `docs/` com as do site e colocou as 5 que faltavam (vara, caixa e camisa de lado).
8. Rodei `git init -b main`: o Git começou a prestar atenção na pasta. Os arquivos ficaram verdes com **U** (ainda fora de qualquer foto).
9. Rodei `git add .` pra colocar tudo no enquadramento (os arquivos viraram **A**) e `git commit -m "..."` pra tirar a **primeira foto** do projeto.
10. Conectei a pasta ao GitHub com `git remote add origin ...` e conferi com `git remote -v`.
11. Rodei `git push -u origin main`. O login pelo navegador travou (a "portinha" `127.0.0.1` já tinha fechado), então usamos o **modo com código** em github.com/login/device. Deu `main -> main`: o projeto está no GitHub! 🎉

**O que aprendi** (com as minhas palavras): Git é o negócio que você usa pra salvar os seus projetos; o GitHub é onde você coloca seus projetos à mostra. *(o Miguel completa o resto, se quiser)*

**O que ficou de dúvida:** *(o Miguel completa, se tiver)*

**Próximo passo:** configurar o repositório (proteger a `main`, apagar branches depois do merge), fazer o **primeiro pull request** com o `README.md` e trazer o resultado de volta com `git pull`.

---

## Sessão 4: 19/12/2026 (fim da Fase 3: primeiro pull request)

**Passo a passo do que fizemos:**
1. Troquei o login do admin no desenho das telas para o meu e-mail e uma senha inventada só pra loja. Aprendi que senha escrita no código da tela qualquer um lê, e que no site de verdade o admin vai ser criado por script, com a senha embaralhada (hash) no banco.
2. No **Settings** do repositório, liguei o **"Automatically delete head branches"**: o rascunho é apagado sozinho depois de juntar na `main`.
3. Criei a regra **"Proteger main"** (Rules → Rulesets): ninguém apaga a `main` nem força um envio que apaga fotos antigas. O GitHub pediu o código do 2FA pra confirmar que era eu.
4. Entendi as palavras novas: **branch** é um álbum de rascunho, **pull request** é o "pedido pra puxar" o rascunho pra dentro da `main`, e **merge** é juntar.
5. Criei o rascunho com `git switch -c docs/readme` (o nome lá embaixo no VS Code mudou de `main` para `docs/readme`).
6. Escrevi o **README.md** em Markdown (`#` título, `-` lista, `**` negrito, `- [x]` caixinha marcada) e vi como fica com **Ctrl + Shift + V**.
7. Rodei `git add README.md`, `git commit -m "..."` e `git push -u origin docs/readme` para enviar o rascunho.
8. No GitHub, abri o **pull request #1**, revisei em **Files changed** (linhas novas em verde) e fiz o **merge**. Ficou roxo, "Merged", e o rascunho sumiu sozinho.
9. Corrigi um `## Tecnologias` sobrando direto pelo site. Aprendi que editar pelo site vai direto pra `main`; o costume é corrigir no rascunho antes do merge.
10. Voltei pro notebook com `git switch main`, `git pull` (traz o que é novo do GitHub) e `git branch -d docs/readme` (apaga o rascunho do notebook).
11. Tirei a dúvida sobre as tecnologias: o que fizemos até agora foi o **desenho** (maquete). React e TypeScript (front-end) vêm na Fase 4, SQL na Fase 5 e Python/FastAPI (back-end) na Fase 6, tudo com código digitado por mim.

**O que aprendi** (com as minhas palavras): nunca colocar senha no GitHub, porque tudo o que vai pra lá fica publicado e, se for uma senha que eu uso no dia a dia, todo mundo tem acesso. *(o Miguel completa o resto, se quiser)*

**O que ficou de dúvida:** *(o Miguel completa, se tiver)*

**Próximo passo:** começar a **Fase 4: front-end com dados de exemplo** (Vite + React + TypeScript), já com o fluxo branch → PR.

---

## Sessão 5: 23/12/2026 (começo da Fase 4: o site rodando)

**Passo a passo do que fizemos:**
1. Tirei dúvidas da sessão passada: pull request ≠ `git pull`, merge = juntar o rascunho na `main`, switch = trocar (não compartilhar), origin = apelido do endereço do GitHub. O Claude colocou uma **cola de comandos do Git** e uma estratégia para descobrir palavras novas no fim do PLANO.md.
2. Aprendi os prefixos de branch: `feat/` (algo novo no site), `fix/` (consertar um defeito) e `docs/` (textos que o cliente não vê).
3. Criei o rascunho `feat/frontend-inicial`.
4. Rodei `npm create vite@latest frontend -- --template react-ts`. O **npm** é a "loja de peças de código prontas" e o **Vite** monta e roda o projeto. Escolhi o **ESLint** (o revisor automático de código) e disse **No** para as DevTools.
5. Conheci as pastas: o código do site fica em **`src`**; o resto é configuração.
6. Entrei na pasta com `cd frontend` (cd = mudar de pasta, ls = listar) e rodei `npm install`, que baixou as peças na pasta `node_modules` (que nunca vai pro GitHub). Deu "0 vulnerabilities".
7. Liguei o site com `npm run dev` e abri `http://localhost:5173` (localhost = este computador). O Firewall perguntou se liberava a rede: cancelei, porque não precisa.
8. **Mudei minha primeira linha de código:** no `src/App.tsx`, troquei o `<h1>Get started</h1>` por `<h1>🎣 Sunset Hook</h1>` e a tela atualizou sozinha (HMR).
9. Abri um **segundo terminal** para o Git, porque o primeiro fica ocupado mantendo o site ligado. Os avisos de LF/CRLF são só warnings: o jeito do Windows de pular linha.
10. Tirei a foto: "Cria o projeto do front-end com Vite, React e TypeScript".

**O que aprendi** (com as minhas palavras): *(o Miguel completa)*

**O que ficou de dúvida:** *(o Miguel completa, se tiver)*

**Próximo passo:** criar a lista de produtos de exemplo em TypeScript e começar a montar a vitrine; depois abrir o PR do `feat/frontend-inicial`.

