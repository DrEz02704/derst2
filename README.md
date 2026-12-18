# Der Streit — Órgão de estudos dos últimos dias da comunidade do capital

Site estático feito com [Astro](https://astro.build) (gratuito, código aberto).
O conteúdo são arquivos Markdown guardados num repositório no GitHub; o painel
de edição é o [Pages CMS](https://pagescms.org) (gratuito) e a publicação é
automática no Cloudflare a cada edição. Não há banco de dados nem mensalidade.

Site no ar: https://shy-night-b839.enzoferreira2704.workers.dev/

## Painel de edição (Pages CMS)

Escrever, editar e publicar pelo navegador, sem subir zip. A configuração do
painel é o arquivo `.pages.yml` na raiz do projeto (coleção «Expedientes» com
os campos número, título, resumo, autor, fonte, data, categoria, temas e o
texto; imagens vão para `public/imagens/`).

### Ligar tudo (uma vez só)

1. **Conta no GitHub** — crie uma gratuita em [github.com](https://github.com),
   se ainda não tiver.
2. **Repositório** — no GitHub, crie um repositório novo chamado `der-streit`
   (público ou privado, tanto faz; não marque «Add a README»).
3. **Subir o projeto** — na página do repositório vazio, use o link
   «uploading an existing file» e arraste **o conteúdo** do zip
   `der-streit-repo.zip` descompactado (os arquivos, não a pasta). Confira se
   `.pages.yml`, `package.json`, `src/` e `public/` ficaram na raiz do
   repositório e confirme com «Commit changes».
4. **Conectar o Cloudflare ao repositório** — em
   [dash.cloudflare.com](https://dash.cloudflare.com): **Workers & Pages** →
   abra o projeto atual do site (`shy-night-b839`) → **Settings** → **Build**
   → conecte o repositório `der-streit` do GitHub. Comando de build:
   `npm run build`. O `wrangler.jsonc` do projeto já diz que a pasta
   publicada é `dist/`, então não precisa configurar pasta de saída.
   Se o painel não deixar conectar o repositório ao projeto existente, crie
   um projeto novo a partir do Git (**Create application** → **Import a
   repository**) com o mesmo comando de build — nesse caso o endereço muda e
   é preciso atualizar a URL em `astro.config.mjs` e `public/robots.txt`.
5. **Entrar no painel** — abra [app.pagescms.org](https://app.pagescms.org),
   entre com a conta do GitHub e autorize o acesso ao repositório
   `der-streit` quando o GitHub pedir. O painel lê o `.pages.yml` e mostra a
   coleção «Expedientes» com os seis textos atuais.

### Editar e publicar no dia a dia

1. Entre em [app.pagescms.org](https://app.pagescms.org) e abra o repositório.
2. Em **Expedientes**, clique num texto para editar, ou crie um novo.
3. Preencha os campos (número, título, resumo, autor, fonte, data, categoria,
   temas) e escreva o texto no editor. Imagem: use o botão de imagem do
   editor — ela é salva em `public/imagens/` e entra no texto; a legenda é o
   parágrafo em itálico logo abaixo dela, como nos expedientes atuais.
4. Ao criar um expediente novo, o nome do arquivo é sugerido como
   `7-titulo-do-texto.md`; ajuste para o padrão de três dígitos
   (`007-titulo-do-texto.md`) antes de salvar — o nome do arquivo é o
   endereço da página.
5. Salve/publicar no painel. Isso grava a alteração no GitHub e o Cloudflare
   reconstrói e republica o site sozinho, em geral em menos de um minuto.

Depois de conectado, **não precisa mais subir zip**: o painel é o caminho
normal de edição, e o zip só serve como cópia de segurança do projeto.

## Rodar no seu computador

Você precisa do [Node.js](https://nodejs.org) instalado (versão 20 ou mais nova).
Na pasta do projeto:

```bash
npm install     # só na primeira vez: baixa as dependências
npm run dev     # abre o site local, em geral http://localhost:4321
```

Enquanto o `dev` roda, qualquer alteração nos arquivos aparece no navegador
na hora. Para gerar a versão final (a que vai para a internet):

```bash
npm run build   # gera a pasta dist/ com o site pronto
npm run preview # opcional: confere a versão gerada localmente
```

## Adicionar um expediente novo

1. Entre em `src/content/expedientes/` e copie um arquivo existente,
   por exemplo `006-chkredov-propriedade-em-o-capital.md`.
2. Renomeie a cópia seguindo o padrão `NNN-slug-do-titulo.md`
   (ex.: `007-rojkov-capitulos-11-e-12.md`). O nome do arquivo vira o
   endereço da página: `/expedientes/007-rojkov-capitulos-11-e-12/`.
3. Edite o cabeçalho (o bloco entre `---` no topo, chamado *frontmatter*)
   e troque o texto abaixo dele pelo texto novo, em Markdown comum.

Os campos do cabeçalho:

| Campo       | O que é                                                                 |
|-------------|-------------------------------------------------------------------------|
| `numero`    | Número do expediente (7, 8, 9...). Aparece como «Expediente 007».       |
| `titulo`    | Título do texto, como aparece nas listas e na página.                   |
| `resumo`    | Uma ou duas frases de apresentação (aparece na lista e no RSS).         |
| `autor`     | Autor do texto original.                                                |
| `fonte`     | Opcional. De onde veio: revista, edição, ano, «tradução do russo» etc.  |
| `data`      | Data de publicação no arquivo, no formato `2026-12-17`.                 |
| `categoria` | Uma de três: `traducao`, `documento` ou `nota`. Alimenta os filtros.   |
| `tags`      | Lista de temas entre colchetes, ex.: `["Rússia", "autocracia"]`.         |

No corpo do texto, Markdown normal: `##` para subtítulo de capítulo, `###`
para subtítulo menor, `*itálico*`, `> citação`, listas, tabelas. Os seis
expedientes iniciais trazem o texto integral da tradução, com um parágrafo
de apresentação, uma imagem ilustrativa com legenda e uma linha `---` antes
do corpo do texto.

### Imagem ilustrativa com legenda

1. Salve a imagem (JPG ou PNG, de preferência abaixo de ~150 KB) na pasta
   `public/imagens/`, com um nome simples, ex.: `rojkov-facsimile.jpg`.
2. No arquivo `.md` do expediente, no ponto onde a imagem deve aparecer,
   escreva a linha da imagem e, logo abaixo, a legenda em itálico:

```markdown
![Fac-símile da folha de rosto da edição de 1906](/imagens/rojkov-facsimile.jpg)

*Folha de rosto da edição de 1906 (Moscou, tipografia A. I. Mamontov).*
```

O texto entre colchetes é a descrição da imagem (acessibilidade); o
parágrafo em itálico logo após vira a legenda, em mono e centralizada.
Dá para pôr quantas imagens quiser, em qualquer ponto do texto. Para trocar
uma imagem existente, basta substituir o arquivo em `public/imagens/`
mantendo o mesmo nome, ou apontar a linha para outro arquivo.

## Trocar o nome e a tagline do site

Tudo num lugar só: **`src/config.ts`**. Lá estão `nome` (hoje «Der Streit»),
`tagline`, `descricao` e o rótulo mono do cabeçalho. Mudou ali, muda no
site inteiro.

Dois lugares acompanham o endereço final do site quando ele for publicado:

- `astro.config.mjs` — a linha `site:` (hoje o endereço atual no Cloudflare);
- `public/robots.txt` — a linha `Sitemap:`.

Se o endereço mudar (renomear o projeto ou ligar um domínio próprio, ex.:
`https://meuarquivo.com.br`), troque os dois para o RSS e o sitemap
apontarem para o lugar certo.

## Publicar de graça

O resultado do `npm run build` é a pasta `dist/`: arquivos prontos, que
qualquer hospedagem estática serve. Duas opções gratuitas:

### Cloudflare Pages (recomendado)

1. Crie uma conta gratuita em [cloudflare.com](https://www.cloudflare.com).
2. Suba o projeto para um repositório no GitHub (ou GitLab).
3. No painel da Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**
   e escolha o repositório.
4. Configuração do build: comando `npm run build`, pasta de saída `dist`.
5. Deploy. Você ganha um endereço `*.pages.dev`; domínio próprio pode ser
   ligado depois, nas configurações do projeto.

A partir daí, cada vez que você enviar uma alteração ao repositório, o site
é reconstruído e publicado sozinho.

### GitHub Pages

1. Crie um repositório no GitHub e suba o projeto.
2. No repositório: **Settings → Pages → Build and deployment → GitHub Actions**
   e escolha o fluxo pronto do Astro («Astro» na lista de modelos).
3. O site sai em `https://seu-usuario.github.io/nome-do-repositorio/`.
   Se for usar esse endereço sem domínio próprio, avise no `astro.config.mjs`
   a opção `base: '/nome-do-repositorio'` — ou peça ajuda para ajustar.

Domínio próprio (opcional) é o único custo possível: um `.com.br` ou `.com`
custa algumas dezenas de reais por ano. Sem ele, o subdomínio gratuito da
hospedagem funciona normalmente.

## Estrutura do projeto

```
src/
  config.ts               nome, tagline e descrição do site
  content/expedientes/    um arquivo .md por expediente (o conteúdo)
  pages/                  home, /expedientes/, página do expediente, /sobre/, RSS
  layouts/Base.astro      cabeçalho, rodapé e tema claro/escuro
  styles/global.css       todo o visual (cores, fontes, espaçamentos)
public/                   favicon.svg, robots.txt e imagens/ (ilustrações dos expedientes)
astro.config.mjs          endereço do site e sitemap
```

O visual usa só fontes do sistema (serifada nos títulos e no texto, sans na
interface, mono nos rótulos), então não carrega nada de fora e abre rápido
em qualquer aparelho. As cores ficam nas variáveis no topo do
`src/styles/global.css` — inclusive as do tema escuro.
