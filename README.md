# SPIDER MAN: DOOMSDAY

Experiência responsiva em português brasileiro para explorar a jornada de Peter Parker no MCU, personagens, conexões e conceitos do multiverso.

## Como abrir

Abra `index.html` em um navegador atualizado. O projeto não precisa de instalação, build ou dependências JavaScript. Para usar os efeitos tipográficos personalizados, é necessária conexão com a internet; sem ela, fontes locais de fallback serão usadas.

## Publicação

Execute `npm run build` para gerar o site estático em `dist/`. A pasta inclui `catalog.json`, uma cópia do catálogo para armazenamento no Supabase.

O arquivo `vercel.json` define a compilação e a pasta de saída para a Vercel. O projeto pode ser conectado a um repositório GitHub. Para carregar o catálogo do Supabase, configure `PUBLIC_CATALOG_URL` com a URL HTTPS pública do arquivo JSON antes da compilação. Se a origem estiver indisponível, o site usa o catálogo incluído no projeto.

## Estrutura

- `index.html` — seções e estrutura acessível da página.
- `styles.css` — identidade visual, layouts responsivos, arte em CSS e animações.
- `app.js` — navegação, busca, filtros, dossiês em modal, modo cinema e efeitos de rolagem.
- `data.js` — registros de filmes, personagens e teorias separados da interface.

## Funcionalidades

- Cronologia clicável com filtros de personagem e ano de lançamento; cada ficha também mostra o período no MCU.
- Busca de personagens e perfis com história, habilidades, aparições e relações.
- Mapa interativo visual de realidades, rede de acontecimentos e arquivo de teorias marcadas como especulação.
- Modo cinema, menu móvel, indicador de leitura, retorno ao topo e suporte a `prefers-reduced-motion`.
- Artes de apoio e placeholders em CSS para quando uma imagem externa não carregar.
- Pôsteres reais dos sete filmes, retratos de elenco e de profissionais de direção, roteiro e produção.
- Galeria filtrável de pessoas, fichas técnicas em cada dossiê e dois vídeos oficiais de Doomsday incorporados.

## Conteúdo e atualização

As informações oficiais sobre `Avengers: Doomsday` foram conferidas em 12 de dezembro de 2026. A página oficial da Disney lista estreia em 18 de dezembro de 2026 e apresenta a sinopse e materiais oficiais. O elenco é listado pelo artigo oficial atualizado em dezembro de 2026. Peter Parker aparece como participação não confirmada.

- [Página oficial do filme — Disney](https://movies.disney.com/avengers-doomsday)
- [Elenco e personagens — Disney+](https://www.disneyplus.com/explore/articles/avengers-doomsday-cast-characters)

O visual combina pôsteres promocionais referenciados nas fontes e ilustrações abstratas produzidas em CSS. Os pôsteres têm fallback local se a imagem não carregar.

Os pôsteres são referenciados nas páginas de origem vinculadas aos dossiês. Os retratos são carregados sob demanda pela API de resumo da Wikipédia e usam imagens hospedadas na Wikimedia; cada pessoa tem um link para sua ficha. A galeria inclui elenco principal selecionado e créditos criativos principais, sem pretender reproduzir todos os créditos de cada produção.
