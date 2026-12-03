# WAVE GLOBAL · progresso por partes

Marca oficial: WAVE GLOBAL. Slogan: THE WORLD. ONE FREQUENCY. Domínio preservado: radioglobal-phi.vercel.app (só aparece em URL canônica, Open Graph e sitemap; o nome antigo não aparece na interface).

Como retomar: `npm test` (ou `node tests/smoke.cjs`) deve dar 150 ok. Para testar a variante com anúncios: `DIR=dist-ads node tests/smoke.cjs` depois de `BUILD_DIR=dist-ads GOOGLE_ADSENSE_CLIENT=ca-pub-1234567890123456 GOOGLE_ADSENSE_SLOT=1234567890 node scripts/build.mjs`.

| Parte | Conteúdo | Estado |
|---|---|---|
| 1 | Versão base completa (globo, player, descoberta, favoritos, histórico, relógio, anúncios, consentimento, assistente, páginas legais, SEO) | feita (sessão anterior) |
| 2 | Verificação: teste novo nas 10 larguras, correção do build (`BUILD_DIR`) | feita: 150 ok sem anúncios, 75 ok com anúncios |
| 3 | Mobile refinado: player menor no celular, globo mais alto na primeira tela | pendente |
| 4 | Globo: toque e pinça em aparelho real, desempenho, mapa real (hoje só testado com mapa simulado) | pendente |
| 5 | Player e rádios: validar com o Radio Browser real, HLS, reconexão | pendente |
| 6 | Assistente: testar a função `api/assistant.js` com chave real | pendente |
| 7 | SEO e desempenho: PageSpeed real, Open Graph, dados estruturados | pendente |
| 8 | Deploy: `vercel dev`, variáveis de ambiente, `ads.txt`, aprovação do AdSense | pendente |

Limites de verificação até agora: não há acesso daqui ao Radio Browser, ao jsDelivr, ao Vercel, ao AdSense nem a aparelhos reais. Tudo isso foi testado com respostas simuladas.

## Atualização: AdSense e créditos
- O ID de editor `ca-pub-6760898010595076` está em `site.config.json` (`adsClient`). O build injeta a tag oficial do AdSense no `<head>` de todas as páginas e gera o `ads.txt` com esse ID. Antes do consentimento, o site pede só anúncios não personalizados.
- Para os anúncios aparecerem falta o número do bloco de anúncio (`GOOGLE_ADSENSE_SLOT`, só dígitos), criado em AdSense > Anúncios > Por bloco de anúncios.
- O bloco "Desenvolvido por" no rodapé aparece quando `site.config.json` tem `dev.name` ou links https preenchidos (ou pelas variáveis `DEV_NAME`, `LINKEDIN_URL`, `GITHUB_URL`).

## Parte 4 — globo real, viagem, páginas no app, redes (feito)
- Globo com textura real da Terra (assets/img/earth.jpg se existir; senão NASA Blue Marble via CDN; senão mapa vetorial). Renderização por pixel em canvas.
- Viagem (assets/js/trip.js): rota em círculo máximo, paradas em cidades reais do cities.json, troca de rádio a cada parada, pausar/próxima/encerrar.
- Sobre, Contato, Privacidade, Cookies e Termos abrem dentro do app: o player não para. Acesso direto à URL continua estático.
- Rodapé: "Desenvolvido por" + só ícones (LinkedIn, GitHub). Página contato.html.
- Pendente: validar textura/CDN no navegador real; e-mail público de contato (CONTACT_EMAIL); slot do AdSense.

## Parte 5 — suavidade e viagem de avião
- Globo desenhado na placa de vídeo (WebGL2) com zoom suave; cai para canvas se não houver WebGL.
- Avião com rastro que segue a rota; câmera acompanha. Botão "Viagem" no globo e atalho nas Opções (ícone de ajustes, não mais engrenagem/sol). Opções com interruptores.

## Parte 6 — celular compacto e anúncio pequeno
- Cabeçalho do celular em uma linha (busca vira ícone); menu abre como lista flutuante. Player compacto com botão "mais".
- Globo inteiro no celular (zoom inicial ajustado, textos menores).
- Espaço de anúncio pequeno (posição "loc", 320x100) no painel da cidade; quando ativo, substitui a lista de rádios próximas. Precisa do número do bloco (GOOGLE_ADSENSE_SLOT_LOC ou adsSlots.loc em site.config.json).

## Parte 7 — visual de equipamento e segurança
- Preto fosco + granulação SVG, fontes IBM Plex (Sans, Condensed, Mono); dados em mono; botões em relevo e play em forma de botão giratório.
- Texto direto (sem frases de efeito). Chiado de estática ao sintonizar (opção nas Opções).
- Medidor de áudio real (AnalyserNode) só com proxy de streams; sem proxy fica escondido.
- workers/stream-proxy.js (Cloudflare Worker): http→https, CORS, bloqueio de IP privado, só áudio, rate limit opcional. Testes em tests/worker.mjs.
- vercel.json: CSP, HSTS, COOP. Sem innerHTML no código; sem campo de envio de rádios.
- Pendente: publicar o Worker e preencher streamProxy; validar CSP/anúncios em produção; dial visual completo.

## Parte 8 — perto de mim
- Ao abrir: com permissão de localização já dada, acha a cidade mais próxima da lista e toca; sem permissão, mostra "Ouvir perto de mim". Botão "Perto de mim" na barra do globo. Posição usada só no navegador. Permissions-Policy liberou geolocation. Texto na página de privacidade.

## Parte 9 — mais cidades
- cities.json passou de 1.998 para 4.535 cidades (238 países/territórios). As novas foram escritas por região, validadas por script (fuso IANA, faixa de coordenadas, duplicatas, distância ao país) e conferidas por amostra. Coordenadas não vêm de base oficial: podem ter pequenos desvios.
- Rádios: vêm ao vivo do Radio Browser (sem lista fixa).

## Parte 10 — Globo grande e aviso de versão
- Botão "Tela cheia" virou "Globo grande": aumenta o globo, mostra o painel "No ar" (rádio, cidade, hora local, A seguir/Antes, contagem do modo automático) e deixa só um mini player (tocar/pausar, trocar rádio, mudo). Esc ou o mesmo botão saem. A rádio não para.
- Build gera `version.json` (hash do conteúdo, sem cache). O app consulta a cada 10 min (e ao voltar para a aba) e mostra "Há uma versão nova — Atualizar". Nunca recarrega sozinho.
- Não foi feita atualização automática de anúncios/página: o AdSense proíbe refresh forçado de anúncios e recarregar cortaria o áudio.
- TV: pendente (precisa decidir a fonte dos canais; nenhum link inventado).

## Parte 11 — Remoção do assistente de IA
- Removidos a seção "Assistente", assets/js/ai.js, a pasta api/ e as menções em Sobre/Privacidade/README. O site agora é 100% estático (sem função de servidor, sem chave de IA).
- Painel do Globo grande só abre sob demanda (botão Painel); × e Esc saem.

## Parte 12 — Painel lateral e tema
- Painel lateral: duas janelas de anúncio (loc e loc2; loc2 usa o mesmo bloco de loc até existir um segundo bloco em adsSlots.loc2), botão "Outra estação" removido.
- Tema claro/escuro (botão no cabeçalho, salvo no aparelho, padrão escuro). Área do globo, player e avisos ficam escuros nos dois temas.
- Anúncios NÃO são atualizados sozinhos nem colocados em iframe (políticas do AdSense).

## Parte 13 — Painel de anúncios (PC) e reestruturação mobile
- PC: painel lateral usa a altura toda; AdSense em cima, carrossel (fundo desfocado) embaixo. Opcional `adsSlots.locResp` para bloco AdSense responsivo maior.
- Mobile: barra do globo em grade 2x2, zoom +/− sobre o globo, nada escondido atrás da gaveta de cidade. 264 testes ok.

## Parte 14 — Viagem por qualquer cidade
- Botão Viagem: "Para onde você quer viajar?" com autocomplete (cidades locais + geocodificação Open-Meteo, sem chave).
- Destino separado de estação: rádios da cidade; senão por proximidade 10/30/75/150 km, com aviso e "X km do destino".
- Rota entre duas cidades continua, dentro de "Ou faça uma viagem de avião".
- Pendente da proposta: bottom sheet 3 alturas, mini-player expansível, histórico, saúde dos streams, URLs/SEO por cidade, marcador duplo (destino x rádio).

## Parte 15 — Evolução completa (etapas 1–4)
- Celular: menu de cidade com 3 alturas (alça: toque/arraste), cards de rádio padronizados (nome, local/distância, gênero, codec discreto, botão tocar), mini-player expande ao tocar no nome.
- PC: painel lateral mostra estações da cidade antes do anúncio; anúncios com espaço reservado.
- Histórico: "Cidades visitadas" (neste aparelho) além de recentes/favoritos.
- Rádio fora do ar: troca sozinha por outra da lista (até 3 tentativas), tempo de espera 7 s.
- Globo: modo leve em aparelhos fracos (menos pontos de longe, sem halo, DPR 1.5; force com ?lite); segundo marcador verde pulsando = origem do áudio quando difere do destino.
- SEO: build gera /radios/<pais>/ e /radios/<pais>/<cidade>/ (238 países, 4.535 cidades) + sitemap; links ?c=br/cidade, ?r=<uuid da estação>, ?pais=BR abrem o contexto; o endereço acompanha a cidade/estação.
- Pendente: testar tudo em celular real, Open-Meteo/Radio Browser no ar, enviar sitemap no Search Console.

## Parte 16 — Viagem estilo mapa
- Diálogo com campos "De" e "Para" (busca de qualquer cidade do mundo, botão "minha localização", inverter). Partida já vem com a cidade atual; sem partida vai direto ao destino.

## Parte 17 — Idiomas, filtros, globo
- Idiomas PT/EN/ES (seletor no topo; escolha salva; padrão pelo idioma do navegador). Países traduzidos via Intl. Páginas legais continuam em português.
- Filtros: +3 religiões (espírita, judaica, budista) e +12 gêneros/estilos.
- Celular: banner AdSense no topo (slot 'mtop', espaço reservado); carrossel de imagens só no PC.
- Globo: sombra de dia/noite em tempo real, cidades acesas à noite, estrelas, brilho de atmosfera, pulsos de atividade (só PC, desligam no modo leve), feixe de luz na cidade escolhida. Opção "Dia e noite no globo".
- Cidades: suporte a assets/cities-extra.json; `node scripts/importar-geonames.mjs cities15000.txt` gera o arquivo (GeoNames, CC BY 4.0).

## Parte 18 — 35 mil cidades
- assets/cities-extra.json gerado do GeoNames cities15000 (30.667 cidades novas; total 35.202). Globo mostra por níveis (base + populosas de longe; todas ao aproximar). Halo desligado com base grande.
- Páginas de SEO continuam só para as 4.535 da base + países (limite de arquivos da Vercel: ~4,8 mil arquivos no deploy).
- Créditos GeoNames (CC BY 4.0) e Open-Meteo na página Sobre.

## Parte 19 — Repositório enxuto
- Páginas /radios/... agora são geradas por api/radios.js (cache de CDN), sem milhares de arquivos. Deploy ~40 arquivos / 4,6 MB. Sitemap continua com ~4,8 mil URLs.
- Para o Git: use wave-global-raiz.zip (só código-fonte; a Vercel roda `node scripts/build.mjs`). wave-global-pronto.zip = pacote já construído (sem build).

## Parte 20 — Zoom estilo mapa
- Zoom máximo 7× → 60×. Desagrupamento por grade de tela (1 ponto por célula de 8 px; principais primeiro; todos aparecem ao aproximar). Nomes das cidades sem sobreposição quando o zoom é alto. Clique/hover usam os pontos visíveis; clique no vazio só pega cidade muito próxima conforme o zoom.

## Parte 21 — Um só zoom e tema claro com estrelas
- Removidos os botões − + da barra (ficam só os do globo, à direita). Tema claro: palco em céu azul-lavanda suave, com estrelas.

## Parte 22 — Globo mais realista e fundo claro sem branco
- Shader do globo: saturação/contraste ajustados, brilho especular no oceano (máscara pela cor da textura), nuvens procedurais (fbm, deriva lenta; desligadas no modo lite), atmosfera Fresnel mais marcada.
- Textura: carrega a rápida primeiro e troca em segundo plano por versão de maior resolução (NASA 5400x2700 ou three.js 2048), até 4096 px na GPU. Se falhar, mantém a atual.
- Tema claro: fundo do palco agora azul-crepúsculo suave (sem o halo branco); brilho do globo mais discreto; textos do palco em tom claro.
- Não testável no sandbox (sem rede): textura real. Testar em aparelho real.

## Parte 23 — Mapa em blocos (tiles) no zoom alto
- Quando a imagem única não tem mais resolução (2πR > largura da textura ×1,15), o globo cola um mosaico de blocos 8×8 (4×4 no modo lite) sobre a textura, direto no shader (projeção Mercator), com borda suave. Recarrega ao parar de mover.
- Padrão: NASA GIBS Blue Marble relevo+batimetria, nível 8 (~600 m/pixel, domínio público, sem chave). Crédito no Sobre.
- Outro provedor (mais detalhe, ex. MapTiler satélite): variáveis TILE_URL (com {z}/{x}/{y}) e TILE_MAXZ no Vercel. Chaves de provedor ficam só nas variáveis, restritas ao domínio.
- Não testável no sandbox com tiles reais (sem rede): validado com blocos sintéticos numerados (alinhamento correto).

## Parte 24 — Painel só de publicidade + cidade em pop-up
- Coluna lateral do PC agora só tem publicidade (#adPanel): duas "páginas" (AdSense e carrossel de imagens) que se alternam a cada 30 s apenas trocando visibilidade (sem recarregar nem atualizar o anúncio: política do AdSense proíbe atualização forçada). Se só uma existir, fica fixa.
- Informações da cidade (relógio, estações) viraram pop-up no PC e no celular (#loc): abre ao tocar numa cidade do globo; fecha com Fechar, clique fora ou Esc; botão "Estações" na barra do globo reabre. Sem gaveta inferior no celular (topo do celular continua com o banner AdSense).
- Testes: 289 ok.

## Parte 25 — Divisas no globo (países e estados, só linhas)
- assets/js/borders.js: desenha por cima do globo fronteiras de países (a partir de ~1×) e limites de estados/províncias (a partir de ~1,5×, mais visíveis com o zoom). Sem nomes. Projeção sem trigonometria por ponto (vetores unitários), com corte de linhas fora da vista.
- Dados Natural Earth (domínio público) carregados sob demanda: 50m (países e estados); a 10m de estados (completa, arquivo grande) só em zoom ≥ 8, fora do modo lite e sem "economia de dados".
- Ordem de busca: /assets/geo/<nome>.geojson (se você colocar o arquivo no projeto) e depois CDN jsDelivr. Se falhar, o globo segue sem as linhas.
- Não testável no sandbox com os dados reais (sem rede): validado com linhas de teste. Testes: 290 ok.

## Parte 26 — Celular (<=767px) em tela cheia só com o globo
- Mobile: globo 100vw×100dvh (sem rolagem, touch-action none, zoom só por pinça, globo maior: R=97% da meia-largura), topo só com a marca e a lupa (campo de busca em overlay; ao escolher, fecha e voa), player flutuante com nome (1 linha), play/pause e pular.
- Escondidos no celular: textos de introdução, Viagem, Estações, Cidade aleatória, Perto de mim, país, painel/pop-up da cidade, zoom +/-, idioma, tema, menu, anúncios (AdSense não monta mais no celular), mensagens do player, seções de baixo e rodapé. Aviso de cookies continua (compacto, acima do player).
- Pular (celular): tenta até 3 estações da cidade (4 s cada); se falhar ou acabar, vai em silêncio para outra cidade da base com estação no ar (até 6 tentativas).
- Desktop inalterado. Testes: 256 ok (testes de layout antigo do celular removidos; novos testes do celular adicionados).

## Parte 27 — Info no desktop, zoom até nível de rua, correção do celular
- Desktop: cartão de informações no topo da coluna direita (bandeira, cidade, país, hora local grande, data/fuso, dia/noite e rádio no ar) acima do espaço de publicidade. Sem filtros nem outras estações (estações seguem no pop-up "Estações").
- Zoom máximo de 60× para 3000× (botões +/− 1,5× por clique). Acima do nível 8 da NASA entra a camada de ruas do OpenStreetMap (até nível 17), com crédito "© Colaboradores do OpenStreetMap" visível e na página Sobre. Nuvens e brilho do oceano somem sob o mapa detalhado. Se TILE_URL estiver definida, ela substitui tudo (sem OSM).
- Celular: "Cidades visitadas" e demais blocos agora escondidos (apareciam atrás do globo).
- Testes: 257 ok.

## Parte 28 — AdSense: "Anúncios veiculados pelo Google em telas sem conteúdo do editor"
- Aviso do AdSense (Requer atenção, 29/11/2026): a tela do app (globo, player, listas) não é conteúdo editorial.
- Correção: nenhum anúncio do Google é montado no app (ADS_IN_APP=1 reativa). O script adsbygoogle deixou de ser carregado no <head> (só a meta google-adsense-account de verificação), para o Google não colocar anúncios automáticos. O painel lateral do desktop fica com o cartão de informações e o carrossel de imagens próprio (não é do Google).
- No AdSense: desativar Anúncios automáticos para o site e pedir nova análise no Centro de políticas.
- Testes: 257 ok.

## Parte 29 — Vercel Web Analytics
- Site estático (sem React/Next): usado o snippet HTML do Vercel (window.va + /_vercel/insights/script.js) em todas as páginas (via __ADS_HEAD__ do build) e nas páginas /radios (api/_lib/radios.js). Sem pacote npm. Sem cookies; citado em privacidade.html.
- Ativar: Vercel > projeto > Analytics > Enable (uma vez), depois novo deploy. Dados aparecem em ~30 s (bloqueadores de anúncio podem esconder visitas).
- Testes: 257 ok.

## Parte 30 — Nome GLOBO SOUND, domínio globosound.com, ads.txt e segurança
- Marca renomeada de WAVE GLOBAL para GLOBO SOUND em todo o projeto (páginas, i18n, manifest, SEO, worker, testes). Chaves internas de armazenamento (wg.*) mantidas para não perder dados dos usuários.
- Domínio: SITE_URL padrão agora https://globosound.com (canonical, Open Graph, sitemap, robots). Falta no Vercel: adicionar o domínio e apontar o DNS (ver passos no chat).
- ads.txt: arquivo na raiz do projeto + gerado no build: google.com, pub-6760898010595076, DIRECT, f08c47fec0942fa0.
- Pop-up da cidade não abre mais sozinho ao tocar numa cidade; só pelo botão "Estações".
- Segurança: removido 'unsafe-eval' do CSP; Permissions-Policy mais restrita; worker de streams passou a seguir redirecionamentos um a um com as mesmas regras e bloqueia IP em decimal/hex; pasta src/ antiga removida.
- Testes: 257 ok.

## Parte 31 — Menu e favoritas no celular
- Celular (≤767px): coração (favoritar) volta ao player; botão ☰ no topo abre uma tela cheia com abas **Descobrir** (filtros), **Favoritas** e **Mais** (Sobre, Contato, Privacidade, Cookies, Termos, tema e idioma).
- Botão voltar do Android/Esc fecham o menu (history.pushState). Player continua visível por cima.
- Desktop inalterado. Testes novos em tests/smoke.cjs.

## Parte 32 — SEO multilíngue e ícone da aba animado
- index.html: title/description PT+EN+ES, meta keywords (PT/EN/ES/FR/DE/IT), hreflang x-default, og:locale:alternate, JSON-LD com inLanguage/keywords/featureList, parágrafo trilíngue visível no rodapé.
- assets/js/favicon.js: ícone da aba vira equalizador animado (canvas, 220 ms) enquanto toca; volta ao ícone normal ao pausar; respeita prefers-reduced-motion. (GIF não anima na aba do Chrome/Safari, por isso canvas.)

## Parte 33 — Pular no celular vai para longe
- skipMobile sorteia um país a mais de 2.500 km da cidade atual (antes sorteava qualquer cidade e caía perto). Teste novo.

## Parte 34 — Pular no celular (correção 2)
- Causa: Pular percorria a fila inteira de estações da região (modo near/country) antes de trocar de cidade. Agora só fica na cidade se as estações forem dela (modo city) e no máx. 2 trocas; senão salta para um país a >2.500 km.

## Parte 35 — Páginas de texto traduzidas
- Sobre, Contato, Privacidade, Cookies e Termos agora traduzem para EN/ES (dicionário DOC_EN/DOC_ES em i18n.js, por trecho de texto, já que links dividem os parágrafos). Título 'Como as sugestões funcionam' virou 'Créditos e fontes de dados'. Teste novo verifica que não sobra português.

## Parte 36 — Aba Mais do celular organizada
- Páginas em cartão com ícones e setas; Preferências: tema, idioma em botões PT/EN/ES e Preferências de anúncios. Tocar numa página fecha o menu e abre a página.
