import type { ImageMetadata } from 'astro';
import type { Lang } from './content';

import lyfiaPainel from '../assets/projects/lyfia/painel.png';
import lyfiaMetodo from '../assets/projects/lyfia/metodo.png';
import lyfiaDados from '../assets/projects/lyfia/dados.png';
import lyfiaMobile from '../assets/projects/lyfia/mobile.png';
import recHome from '../assets/projects/recuperavc/home.png';
import recFala from '../assets/projects/recuperavc/fala.jpg';
import recPreferencias from '../assets/projects/recuperavc/preferencias.jpg';
import recRelatorio from '../assets/projects/recuperavc/relatorio.jpg';
import btReport from '../assets/projects/bintriage/report.png';
import btGraph from '../assets/projects/bintriage/callgraph.png';

export type Slug = 'lyfia' | 'bintriage' | 'recuperavc';

type Link = { label: string; href: string; kind: 'web' | 'play' | 'github' };
type Shot = { src: ImageMetadata; alt: string; caption?: string };
type Section = { heading: string; body: string[]; shot?: Shot };

export type Project = {
  slug: Slug;
  name: string;
  field: 'petrol' | 'ink' | 'paper';
  kind: string;
  lead: string;
  facts: string[];
  links: Link[];
  cover: Shot;
  secondary: Shot[];
  qr?: { url: string; label: string };
  meta: { label: string; value: string }[];
  sections: Section[];
};

const lyfiaLinks: Record<Lang, Link[]> = {
  pt: [
    { label: 'Abrir o painel', href: 'https://lyfia.pages.dev', kind: 'web' },
    { label: 'Ler o resumo (DOI)', href: 'https://doi.org/10.51161/vi-conbrasp/94497', kind: 'web' },
  ],
  en: [
    { label: 'Open the dashboard', href: 'https://lyfia.pages.dev', kind: 'web' },
    { label: 'Read the abstract (DOI)', href: 'https://doi.org/10.51161/vi-conbrasp/94497', kind: 'web' },
  ],
};

const btLinks: Record<Lang, Link[]> = {
  pt: [{ label: 'Código no GitHub', href: 'https://github.com/FellipeGabriel/bintriage', kind: 'github' }],
  en: [{ label: 'Code on GitHub', href: 'https://github.com/FellipeGabriel/bintriage', kind: 'github' }],
};

const recLinks: Record<Lang, Link[]> = {
  pt: [
    { label: 'Ver na Google Play', href: 'https://play.google.com/store/apps/details?id=com.recuperavc', kind: 'play' },
    { label: 'Código no GitHub', href: 'https://github.com/PauloBayer/recuperavc', kind: 'github' },
    { label: 'Ler o artigo (DOI)', href: 'https://doi.org/10.59681/2175-4411.v18.iEspecial.2026.1808', kind: 'web' },
  ],
  en: [
    { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.recuperavc', kind: 'play' },
    { label: 'Code on GitHub', href: 'https://github.com/PauloBayer/recuperavc', kind: 'github' },
    { label: 'Read the paper (DOI)', href: 'https://doi.org/10.59681/2175-4411.v18.iEspecial.2026.1808', kind: 'web' },
  ],
};

export const projects: Record<Lang, Project[]> = {
  pt: [
    {
      slug: 'lyfia',
      name: 'Lyfia',
      field: 'petrol',
      kind: 'Pesquisa e painel público, 2026',
      lead: 'Mede, para cada região de saúde do Brasil, quantas máquinas de hemodiálise do SUS estão ao alcance por 100 mil moradores, de 2017 a 2024.',
      facts: [
        'Pipeline reprodutível em R, com dados do DATASUS e do IBGE e rotas do OpenRouteService',
        'Painel em React 19 e TypeScript, com o mapa desenhado em Canvas 2D',
        'Resumo expandido publicado nos anais do CONBRASP 2026',
      ],
      links: lyfiaLinks.pt,
      cover: { src: lyfiaPainel, alt: 'Tela do painel Lyfia: mapa do Brasil com os municípios sem hemodiálise do SUS a até 60 km marcados em vermelho e as regiões sem nenhuma máquina hachuradas, ao lado do resumo nacional de 2024.' },
      secondary: [
        { src: lyfiaMobile, alt: 'O painel Lyfia aberto num celular, com o mapa e a série de municípios sem serviço de 2017 a 2024.' },
      ],
      meta: [
        { label: 'Ano', value: '2026' },
        { label: 'Tipo', value: 'Pesquisa na UFPR' },
        { label: 'Meu papel', value: 'Pipeline de dados, análise e painel' },
        { label: 'Stack', value: 'R, targets, renv, SQLite, React 19, TypeScript, Canvas 2D, Playwright' },
        { label: 'Código', value: 'Repositório privado' },
      ],
      sections: [
        {
          heading: 'O problema',
          body: [
            'Quem faz hemodiálise vai à clínica várias vezes por semana, então a distância até o serviço pesa no tratamento. Os dados para medir isso existem, mas ficam espalhados entre o DATASUS, o IBGE e outras bases.',
            'O Lyfia junta essas fontes e calcula, para cada região de saúde, quantas máquinas do SUS estão ao alcance por 100 mil moradores e como isso mudou de 2017 a 2024.',
          ],
        },
        {
          heading: 'Os dados',
          body: [
            'Montei o pipeline em R com targets, que refaz só as etapas afetadas quando algo muda, e fixei as dependências com renv para que outra pessoa rode e chegue ao mesmo resultado.',
            'As ingestões gravam em SQLite e podem rodar de novo sem duplicar nada. Entram CNES, SIA/SUS, SIGTAP, IBGE, RIPSA e as rotas do OpenRouteService, cobrindo os 5.570 municípios.',
          ],
          shot: { src: lyfiaDados, alt: 'Aba Dados do Lyfia: lista de arquivos CSV para baixar, com nível, anos, tamanho, licença e hash SHA-256 de cada um.', caption: 'A aba Dados publica as tabelas usadas no painel, com licença e hash de cada arquivo.' },
        },
        {
          heading: 'A análise',
          body: [
            'O índice é o E2SFCA, uma razão entre oferta e demanda ponderada pela distância. Comparei a distância em linha reta com a distância e o tempo rodoviários e rodei análises de sensibilidade de raio, decaimento e demanda ponderada por idade.',
            'Para saber se as regiões sem acesso se concentram no mapa, usei Moran global e LISA nas 450 regiões de saúde, com 99.999 permutações e correção de Benjamini-Hochberg.',
            'Na validação, o índice tem correlação de Spearman de −0,60 com o atendimento feito fora da região: onde o acesso é pior, mais gente se trata longe de casa.',
          ],
          shot: { src: lyfiaMetodo, alt: 'Aba Método do Lyfia: explicação do indicador E2SFCA com a fórmula da primeira etapa e o índice das seções.', caption: 'A aba Método explica o cálculo do índice, as fontes, os testes de sensibilidade e as limitações.' },
        },
        {
          heading: 'O painel',
          body: [
            'O painel é em React 19 e TypeScript. Comecei com o MapLibre e troquei por um renderizador próprio em Canvas 2D: o JavaScript inicial caiu de 369 KB para 95 KB (gzip) e o zoom roda a 60 fps sem GPU.',
            'As tabelas são virtualizadas com TanStack e o estado fica na URL com Zustand, então dá para mandar o link de uma visão específica. Os testes e2e com Playwright e axe checam acessibilidade, inclusive com simulação de daltonismo.',
            'O recálculo do índice no navegador bate com o do R, com erro máximo de 10⁻⁷. O site está no Cloudflare Pages, com CSP e conferência de SHA-256 dos arquivos.',
          ],
        },
      ],
    },
    {
      slug: 'recuperavc',
      name: 'RecuperAVC',
      field: 'ink',
      kind: 'App Android, TCC, 2025–2026',
      lead: 'Testes de fala, linguagem e coordenação motora para acompanhar a reabilitação depois de um AVC. A fala é transcrita no próprio celular, sem internet.',
      facts: [
        'Kotlin e Jetpack Compose, com Room guardando o histórico no aparelho',
        'Whisper.cpp integrado via JNI e compilado com o NDK',
        'Artigo publicado no Journal of Health Informatics (CBIS 2026)',
      ],
      links: recLinks.pt,
      cover: { src: recHome, alt: 'Tela inicial do RecuperAVC com os três testes: raciocínio, reconhecimento de voz e coordenação motora.' },
      secondary: [
        { src: recFala, alt: 'Teste de fala durante a gravação: a frase a pronunciar e o botão para cancelar.' },
        { src: recPreferencias, alt: 'Preferências do app no modo escuro: alto contraste, modo escuro e tamanho do texto.' },
      ],
      qr: { url: 'https://play.google.com/store/apps/details?id=com.recuperavc', label: 'Aponte a câmera para abrir na Google Play.' },
      meta: [
        { label: 'Ano', value: '2025–2026' },
        { label: 'Tipo', value: 'TCC na UFPR' },
        { label: 'Meu papel', value: 'Desenvolvimento do app e publicação na Google Play' },
        { label: 'Stack', value: 'Kotlin, Jetpack Compose, MVVM, Room, Whisper.cpp, JNI, NDK' },
        { label: 'Código', value: 'github.com/PauloBayer/recuperavc' },
      ],
      sections: [
        {
          heading: 'O problema',
          body: [
            'Depois de um AVC, a reabilitação depende de acompanhar a fala, a linguagem e a coordenação motora ao longo de semanas.',
            'O RecuperAVC aplica testes curtos no celular e guarda o histórico para o paciente e para a equipe que acompanha o tratamento.',
          ],
        },
        {
          heading: 'Os testes',
          body: [
            'No teste de fala, a pessoa lê uma frase em voz alta e o app calcula palavras por minuto e taxa de erro.',
            'No de linguagem, ela reorganiza as palavras de uma frase embaralhada, e o app mede o tempo e os erros. No de coordenação motora, ela toca um botão o máximo de vezes que conseguir, com o botão parado ou mudando de lugar.',
          ],
          shot: { src: recRelatorio, alt: 'Tela de relatórios do RecuperAVC com filtros por período, mão utilizada e mão dominante.', caption: 'Os relatórios mostram a evolução de cada teste por período, com filtro pela mão usada.' },
        },
        {
          heading: 'Transcrição sem internet',
          body: [
            'A transcrição usa o Whisper.cpp, escrito em C/C++, chamado a partir do Kotlin via JNI. O áudio não sai do aparelho.',
            'Para rodar em celulares comuns, ajustei os parâmetros de decodificação, compilei a biblioteca com -O3 no NDK e escrevi a detecção de silêncio.',
          ],
        },
        {
          heading: 'O app',
          body: [
            'O app segue a arquitetura MVVM em Kotlin com Jetpack Compose e salva o histórico no aparelho com Room.',
            'Tem modo claro, escuro e de alto contraste, ajuste do tamanho da fonte e relatórios em PDF com gráficos.',
          ],
          shot: { src: recPreferencias, alt: 'Preferências do RecuperAVC no modo escuro, com opções de alto contraste, modo escuro e tamanho do texto.', caption: 'As preferências ajustam contraste, tema e tamanho do texto, com uma prévia na própria tela.' },
        },
        {
          heading: 'Na loja',
          body: [
            'Publiquei o app na Google Play e cuido do Play Console, das versões e das exigências da loja, como a API 36.',
          ],
        },
      ],
    },
    {
      slug: 'bintriage',
      name: 'bintriage',
      field: 'paper',
      kind: 'CLI em C++20, projeto pessoal, 2026',
      lead: 'Ferramenta de linha de comando para a triagem estática de executáveis Windows e Linux: imports, mitigações de segurança, funções e grafo de chamadas, sem executar o arquivo.',
      facts: [
        'C++20 com LIEF e Capstone, para binários PE e ELF x86_64',
        'Descoberta de funções com F1 de 0,80 sem usar metadados',
        'Testado com ASan, UBSan e 269 entradas malformadas',
      ],
      links: btLinks.pt,
      cover: { src: btReport, alt: 'Início do relatório do bintriage no terminal para o /bin/ls: formato, ponto de entrada, mitigações de segurança, seções com entropia e primeiras funções.' },
      secondary: [
        { src: btGraph, alt: 'Grafo de chamadas do /bin/ls no terminal, do ponto de entrada até as funções internas e os imports da libc.' },
      ],
      meta: [
        { label: 'Ano', value: '2026' },
        { label: 'Tipo', value: 'Projeto pessoal' },
        { label: 'Formatos', value: 'PE e ELF, x86_64' },
        { label: 'Stack', value: 'C++20, CMake, vcpkg, LIEF, Capstone, Python' },
        { label: 'Código', value: 'github.com/FellipeGabriel/bintriage' },
      ],
      sections: [
        {
          heading: 'Para que serve',
          body: [
            'Antes de abrir um executável desconhecido num disassembler completo, vale ter uma leitura rápida da estrutura dele: o que importa, quais mitigações estão ativas e como o código se organiza. O bintriage entrega essa triagem no terminal, em milissegundos na maioria dos binários.',
            'Todo arquivo é tratado como entrada não confiável. O loader confere cabeçalhos e limites em cada conversão de endereço e nunca carrega, mapeia ou executa o binário.',
          ],
        },
        {
          heading: 'Descoberta de funções e CFG',
          body: [
            'Cada função é desmontada por descida recursiva com o Capstone e vira um grafo de fluxo de controle (CFG) em blocos básicos. A análise segue desvios condicionais, resolve tabelas de salto de switch, separa tail calls de saltos internos e acompanha registradores para resolver chamadas indiretas.',
            'Quando existem, os metadados do binário servem de ponto de partida: a tabela de exceções .pdata, exports e callbacks TLS no Windows; .symtab, .dynsym e um parser próprio de .eh_frame no Linux. O que sobra é coberto por uma busca de prólogos de função, confirmada pela decodificação das primeiras instruções.',
          ],
          shot: { src: btGraph, alt: 'Grafo de chamadas do /bin/ls no terminal, com funções internas, chamadas resolvidas e imports da libc agrupados.', caption: 'Grafo de chamadas a partir do ponto de entrada: endereços são funções internas, nomes com uma biblioteca entre colchetes são imports, e chamadas repetidas aparecem agrupadas como xN.' },
        },
        {
          heading: 'Segurança e relatório',
          body: [
            'O relatório traz as mitigações do binário no estilo do checksec: PIE, NX, RELRO, canário de pilha e FORTIFY no Linux; ASLR, DEP, CFG, /GS e assinatura Authenticode no Windows.',
            'Cada seção recebe a entropia de Shannon e alertas de anomalia, como seção gravável e executável ao mesmo tempo, comum em código empacotado. Os imports viram pistas de capacidade, como rede, criptografia e injeção em outros processos, apresentadas como sinais de triagem.',
            'Os resultados saem no terminal, em JSON e em DOT para o Graphviz.',
          ],
          shot: { src: btReport, alt: 'Relatório do bintriage para o /bin/ls com mitigações de segurança, seções e entropia.', caption: 'Início do relatório: formato, ponto de entrada, mitigações de segurança, entropia por seção e primeiras funções.' },
        },
        {
          heading: 'Avaliação e testes',
          body: [
            'Avaliei a descoberta de funções em 39 binários reais de Linux e Windows, com 30.216 funções de referência. Com todos os metadados desligados, o F1 é de 0,80; no modo padrão, nos 10 binários em que a medição é independente, chega a 0,98. O script da avaliação está no repositório.',
            'A suíte roda no CTest com AddressSanitizer e UndefinedBehaviorSanitizer e cobre testes unitários, programas de laboratório (switch, tail calls, vtables, exceções) e 269 entradas malformadas ou corrompidas. A análise do notepad.exe leva cerca de 57 ms, e a da ntdll.dll, com cerca de 7 mil funções, 466 ms.',
          ],
        },
      ],
    },
  ],
  en: [
    {
      slug: 'lyfia',
      name: 'Lyfia',
      field: 'petrol',
      kind: 'Research and public dashboard, 2026',
      lead: "Measures, for each of Brazil's health regions, how many public hemodialysis machines are within reach per 100,000 residents, from 2017 to 2024.",
      facts: [
        'Reproducible R pipeline using public health data (DATASUS), census data (IBGE), and OpenRouteService routes',
        'Dashboard in React 19 and TypeScript, with the map drawn in Canvas 2D',
        'Extended abstract published in the CONBRASP 2026 proceedings',
      ],
      links: lyfiaLinks.en,
      cover: { src: lyfiaPainel, alt: 'The Lyfia dashboard: a map of Brazil with municipalities lacking public hemodialysis within 60 km marked in red and regions with no machine at all hatched, next to the 2024 national summary.' },
      secondary: [
        { src: lyfiaMobile, alt: 'The Lyfia dashboard on a phone, showing the map and the 2017 to 2024 count of municipalities without a service.' },
      ],
      meta: [
        { label: 'Year', value: '2026' },
        { label: 'Type', value: 'Research at UFPR' },
        { label: 'My role', value: 'Data pipeline, analysis, and dashboard' },
        { label: 'Stack', value: 'R, targets, renv, SQLite, React 19, TypeScript, Canvas 2D, Playwright' },
        { label: 'Code', value: 'Private repository' },
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            "Hemodialysis patients go to a clinic several times a week, so the distance to the nearest service shapes their treatment. The data to measure this exists, but it's spread across DATASUS, IBGE, and other sources.",
            'Lyfia combines those sources and calculates, for each health region, how many public machines are within reach per 100,000 residents and how that changed from 2017 to 2024.',
          ],
        },
        {
          heading: 'The data',
          body: [
            'I built the pipeline in R with targets, which only reruns the steps affected by a change, and pinned the dependencies with renv so someone else can run it and get the same result.',
            'Ingestion writes to SQLite and can run again without duplicating anything. Sources are CNES, SIA/SUS, SIGTAP, IBGE, RIPSA, and OpenRouteService routes, covering all 5,570 municipalities.',
          ],
          shot: { src: lyfiaDados, alt: "Lyfia's Data tab: a list of downloadable CSV files with level, years, size, license, and SHA-256 hash for each.", caption: 'The Data tab publishes the tables behind the dashboard, with a license and hash for each file.' },
        },
        {
          heading: 'The analysis',
          body: [
            'The index is E2SFCA, a distance-weighted ratio of supply to demand. I compared straight-line distance with road distance and travel time, and ran sensitivity analyses on catchment radius, distance decay, and age-weighted demand.',
            "To check whether regions without access cluster on the map, I used global Moran's I and LISA across the 450 health regions, with 99,999 permutations and Benjamini-Hochberg correction.",
            'For validation, the index has a Spearman correlation of −0.60 with care received outside the region: where access is worse, more people travel away from home for treatment.',
          ],
          shot: { src: lyfiaMetodo, alt: "Lyfia's Method tab: an explanation of the E2SFCA indicator with the first-step formula and the section index.", caption: 'The Method tab explains the index calculation, data sources, sensitivity tests, and limitations.' },
        },
        {
          heading: 'The dashboard',
          body: [
            'The dashboard is React 19 and TypeScript. I started with MapLibre and replaced it with my own Canvas 2D renderer: initial JavaScript dropped from 369 KB to 95 KB (gzip), and zooming runs at 60 fps without a GPU.',
            'Tables are virtualized with TanStack, and state lives in the URL through Zustand, so you can share a link to a specific view. End-to-end tests with Playwright and axe check accessibility, including color blindness simulation.',
            "The in-browser recalculation of the index matches R's output within 10⁻⁷. The site runs on Cloudflare Pages with a CSP and SHA-256 checks on the published files.",
          ],
        },
      ],
    },
    {
      slug: 'recuperavc',
      name: 'RecuperAVC',
      field: 'ink',
      kind: 'Android app, capstone project, 2025–2026',
      lead: 'Speech, language, and motor coordination tests to track rehabilitation after a stroke. Speech is transcribed on the phone itself, with no internet connection.',
      facts: [
        'Kotlin and Jetpack Compose, with Room keeping the history on the device',
        'Whisper.cpp integrated through JNI and built with the NDK',
        'Paper published in the Journal of Health Informatics (CBIS 2026)',
      ],
      links: recLinks.en,
      cover: { src: recHome, alt: 'RecuperAVC home screen with the three tests: reasoning, speech recognition, and motor coordination.' },
      secondary: [
        { src: recFala, alt: 'Speech test while recording: the sentence to read and the cancel button.' },
        { src: recPreferencias, alt: 'App preferences in dark mode: high contrast, dark mode, and text size.' },
      ],
      qr: { url: 'https://play.google.com/store/apps/details?id=com.recuperavc', label: 'Scan to open it on Google Play.' },
      meta: [
        { label: 'Year', value: '2025–2026' },
        { label: 'Type', value: 'Capstone project at UFPR' },
        { label: 'My role', value: 'App development and Google Play release' },
        { label: 'Stack', value: 'Kotlin, Jetpack Compose, MVVM, Room, Whisper.cpp, JNI, NDK' },
        { label: 'Code', value: 'github.com/PauloBayer/recuperavc' },
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'After a stroke, rehabilitation depends on tracking speech, language, and motor coordination over weeks.',
            'RecuperAVC runs short tests on a phone and keeps the history for the patient and for the team following the treatment.',
          ],
        },
        {
          heading: 'The tests',
          body: [
            'In the speech test, the person reads a sentence aloud and the app computes words per minute and word error rate.',
            'In the language test, they put the words of a shuffled sentence back in order, and the app measures time and errors. In the motor test, they tap a button as many times as they can, with the button either fixed or moving around the screen.',
          ],
          shot: { src: recRelatorio, alt: 'RecuperAVC reports screen with filters for period, hand used, and dominant hand.', caption: 'Reports show how each test changes over time, filtered by the hand used.' },
        },
        {
          heading: 'Offline transcription',
          body: [
            "Transcription uses Whisper.cpp, written in C/C++, called from Kotlin through JNI. Audio never leaves the device.",
            'To make it run on mid-range phones, I tuned the decoding parameters, built the library with -O3 through the NDK, and wrote the silence detection.',
          ],
        },
        {
          heading: 'The app',
          body: [
            'The app follows an MVVM architecture in Kotlin with Jetpack Compose and keeps the test history on the device with Room.',
            'It has light, dark, and high-contrast themes, adjustable font size, and PDF reports with charts.',
          ],
          shot: { src: recPreferencias, alt: 'RecuperAVC preferences in dark mode, with high contrast, dark mode, and text size options.', caption: 'Preferences adjust contrast, theme, and text size, with a live preview on the same screen.' },
        },
        {
          heading: 'On Google Play',
          body: [
            'I published the app on Google Play and handle the Play Console, releases, and store requirements such as targeting API 36.',
          ],
        },
      ],
    },
    {
      slug: 'bintriage',
      name: 'bintriage',
      field: 'paper',
      kind: 'C++20 CLI, personal project, 2026',
      lead: 'Command-line tool for static triage of Windows and Linux executables: imports, security mitigations, functions, and call graph, without running the file.',
      facts: [
        'C++20 with LIEF and Capstone, for x86_64 PE and ELF binaries',
        'Function discovery at 0.80 F1 with no metadata',
        'Tested under ASan, UBSan, and 269 malformed inputs',
      ],
      links: btLinks.en,
      cover: { src: btReport, alt: 'Top of the bintriage terminal report for /bin/ls: format, entry point, security mitigations, sections with entropy, and the first functions.' },
      secondary: [
        { src: btGraph, alt: 'Call graph of /bin/ls in the terminal, from the entry point down to internal functions and libc imports.' },
      ],
      meta: [
        { label: 'Year', value: '2026' },
        { label: 'Type', value: 'Personal project' },
        { label: 'Formats', value: 'PE and ELF, x86_64' },
        { label: 'Stack', value: 'C++20, CMake, vcpkg, LIEF, Capstone, Python' },
        { label: 'Code', value: 'github.com/FellipeGabriel/bintriage' },
      ],
      sections: [
        {
          heading: 'What it is for',
          body: [
            'Before opening an unknown executable in a full disassembler, it pays to get a quick read of its structure: what it imports, which mitigations are enabled, and how its code is laid out. bintriage produces that triage in the terminal, in milliseconds on most binaries.',
            'Every file is treated as untrusted input. The loader checks headers and bounds on every address conversion and never loads, maps, or executes the binary.',
          ],
        },
        {
          heading: 'Function discovery and CFG',
          body: [
            'Each function is disassembled by recursive descent with Capstone and turned into a basic-block control-flow graph (CFG). The analysis follows conditional branches, resolves switch jump tables, tells tail calls apart from internal jumps, and tracks registers to resolve indirect calls.',
            'When the binary carries metadata, it seeds the search: the .pdata exception table, exports, and TLS callbacks on Windows; .symtab, .dynsym, and a custom .eh_frame parser on Linux. Whatever is left is covered by a scan for function prologues, confirmed by decoding the first instructions.',
          ],
          shot: { src: btGraph, alt: 'Call graph of /bin/ls in the terminal, with internal functions, resolved calls, and merged libc imports.', caption: 'Call tree from the entry point: addresses are internal functions, names followed by a bracketed library are imports, and repeated calls are merged as xN.' },
        },
        {
          heading: 'Security and reporting',
          body: [
            'The report lists binary mitigations in the style of checksec: PIE, NX, RELRO, stack canaries, and FORTIFY on Linux; ASLR, DEP, CFG, /GS, and Authenticode signatures on Windows.',
            'Each section gets its Shannon entropy and anomaly flags, such as sections that are both writable and executable, common in packed code. Imports are mapped to capability hints, such as networking, cryptography, and injection into other processes, presented as triage signals.',
            'Output goes to the terminal, to JSON, and to DOT for Graphviz.',
          ],
          shot: { src: btReport, alt: 'bintriage report for /bin/ls with security mitigations, sections, and entropy.', caption: 'Top of the report: format, entry point, security mitigations, per-section entropy, and the first functions.' },
        },
        {
          heading: 'Evaluation and testing',
          body: [
            'I evaluated function discovery on 39 real Linux and Windows binaries, against 30,216 reference functions. With all metadata turned off, F1 is 0.80; in default mode, on the 10 binaries where the measurement is independent, it reaches 0.98. The evaluation script is in the repository.',
            'The suite runs in CTest under AddressSanitizer and UndefinedBehaviorSanitizer and covers unit tests, lab programs (switches, tail calls, vtables, exceptions), and 269 malformed or corrupted inputs. Analyzing notepad.exe takes about 57 ms, and ntdll.dll, with about 7,000 functions, 466 ms.',
          ],
        },
      ],
    },
  ],
};

export const nextSlug = (slug: Slug): Slug => {
  const order = projects.pt.map((x) => x.slug);
  return order[(order.indexOf(slug) + 1) % order.length];
};
