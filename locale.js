window.ARCHIVE_LOCALE_READY = (async () => {
  const select = document.getElementById('language-select');
  const requested = new URL(location.href).searchParams.get('lang');
  const supported = ['pt', 'en', 'es'];
  let saved;
  try { saved = localStorage.getItem('archive-language'); } catch {}
  select.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    try {
      if (select.value === 'auto') localStorage.removeItem('archive-language');
      else localStorage.setItem('archive-language', select.value);
    } catch {}
    if (select.value !== 'auto') url.searchParams.set('lang', select.value);
    location.href = url.href;
  });
  let language = supported.includes(requested) ? requested : supported.includes(saved) ? saved : null;
  const automatic = !language;
  if (!language) {
    let country;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);
    try {
      const response = await fetch('/api/locale', {signal: controller.signal});
      if (response.ok) country = (await response.json()).country;
    } catch {} finally { clearTimeout(timeout); }
    const portuguese = 'BR PT AO MZ CV GW ST TL'.split(' ');
    const spanish = 'ES MX AR BO CL CO CR CU DO EC SV GQ GT HN NI PA PY PE PR UY VE'.split(' ');
    const english = 'US GB CA AU NZ IE'.split(' ');
    const browser = navigator.language.toLowerCase().split('-')[0];
    language = portuguese.includes(country) ? 'pt' : spanish.includes(country) ? 'es' :
      english.includes(country) ? 'en' : supported.includes(browser) ? browser : 'en';
  }
  select.value = automatic ? 'auto' : language;
  if (language === 'pt') return;
  document.documentElement.lang = 'en';

  const films = [
    ['Captain America: Civil War','THE FIRST MISSION','Tony Stark recruits Peter Parker for a confrontation between heroes. The young Spider-Man impresses his allies and returns home still learning about the world he has entered.',['Peter meets Tony and agrees to help him.','The young hero joins the confrontation at Leipzig airport.','Tony gives Peter an advanced suit and a chance to make a difference.'],'Meeting Tony begins Peter’s journey alongside the Avengers and establishes a mentor relationship.','Homecoming follows Peter as he tries to prove he is ready for bigger challenges.'],
    ['Spider-Man: Homecoming','THE NEIGHBORHOOD HERO','Back in Queens, Peter balances school and patrols while waiting for another chance to prove himself. Adrian Toomes tests his independence and redefines what being a hero means.',['Peter tries to protect his neighborhood in Queens.','Adrian Toomes sells technology recovered from battles.','Peter chooses to protect his neighbors even without his advanced suit.'],'Peter matures, protects his community and turns down an immediate Avengers position, choosing to grow at his own pace.','Thanos raises the stakes in Infinity War.'],
    ['Avengers: Infinity War','THE SNAP','Thanos’s search for the Infinity Stones brings heroes together on several fronts. Peter follows Tony and Stephen Strange into space to face an unprecedented threat.',['Peter follows Tony onto Ebony Maw’s ship.','He joins the battle on Titan.','Thanos’s snap erases half of all life, including Peter.'],'Losing Peter deeply affects Tony and motivates his efforts to reverse the snap.','Endgame follows the attempt to bring everyone back.'],
    ['Avengers: Endgame','FIVE YEARS LATER','Five years later, the remaining heroes find a chance to undo the snap. Peter returns during the final battle and reunites with Tony Stark.',['The Avengers plan a time journey to recover the Stones.','Peter returns when the snap is reversed.','Tony uses the Stones to defeat Thanos and sacrifices himself.'],'Tony’s death leaves Peter without his mentor. The world must rebuild after billions return.','In Far From Home, Peter struggles with Tony’s legacy on a school trip.'],
    ['Spider-Man: Far From Home','TONY’S LEGACY','Eight months after Endgame, Peter travels across Europe with his class. Nick Fury recruits him to investigate elemental threats while Mysterio presents a convincing and dangerous story.',['Peter receives Tony’s glasses and access to EDITH.','Mysterio manipulates Peter and creates illusory attacks.','Mysterio publicly reveals Peter’s identity.'],'Peter loses his privacy and faces public and legal consequences.','The revelation sets up No Way Home.'],
    ['Spider-Man: No Way Home','THE RUPTURE','With his identity exposed, Peter asks Doctor Strange for help. An interrupted spell breaks barriers between universes, bringing visitors from other realities. Peter must decide what kind of hero he wants to be.',['Peter asks for a spell that makes everyone forget his identity.','Visitors from other realities cross the rupture.','Peter makes the sacrifice that seals the breaches and erases everyone’s memory of him.'],'MJ, Ned and Peter’s loved ones forget him. He starts over with his own suit and a new chapter.','Peter’s future and his connection to upcoming events remain unconfirmed.'],
    ['Avengers: Doomsday','CINEMATIC EVENT','An Avengers film scheduled for December 18, 2026. Robert Downey Jr. plays Victor von Doom. The official synopsis describes heroes from three universes on a collision course.',['Disney confirmed the December 18, 2026 release.','Robert Downey Jr. plays Victor von Doom.','The sources consulted have no official confirmation of Peter Parker’s participation.'],'This chapter was announced as an MCU event. Specific connections to Peter remain unknown.','Follow Marvel Studios announcements for updates.']
  ];
  window.ARCHIVE_DATA.films.forEach((film, i) => {
    const [title, tag, synopsis, events, consequences, next] = (language === 'es' ? window.ARCHIVE_ES.films : films)[i];
    Object.assign(film, {title, tag, synopsis, events, consequences, next});
  });
  const profiles = [
    ['Civil War (2016)','A Queens student who turns extraordinary abilities into responsibility. His journey includes Tony Stark’s mentorship, personal losses and a life-changing choice.','Enhanced strength and agility, spider-sense, wall crawling and web shooters.'],
    ['Iron Man (2008)','An inventor and Avenger who recruits Peter and mentors him in his early days.','Engineering, strategic intelligence and high-tech armor.'],
    ['Doctor Strange (2016)','A master of the mystic arts. His attempt to help Peter has unexpected consequences for the barriers between universes.','Magic, portals, astral projection and mystical artifacts.'],
    ['Iron Man (2008)','A strategist and agent who recruits Peter for a mission during his trip through Europe.','Intelligence, leadership and operational coordination.'],
    ['Homecoming (2017)','Peter’s observant classmate and partner. She shows courage and attention to detail at decisive moments.','Observation, critical thinking and courage.'],
    ['Homecoming (2017)','Peter’s best friend, a technology enthusiast and a trusted confidant.','Technical knowledge, loyalty and improvisation.'],
    ['Iron Man (2008)','Tony Stark’s former security chief, who helps Peter handle the responsibilities his mentor left behind.','Security, logistics and access to Stark Industries resources.'],
    ['Spider-Man 2 (2004)','A scientist from another reality whose mechanical arms begin acting outside his control. He crosses paths with Peter after the multiversal rupture.','Advanced mechanical arms and scientific knowledge.'],
    ['Spider-Man (2002)','A businessman and scientist from another reality whose dangerous identity challenges Peter to act with compassion.','Enhanced strength, a glider and experimental equipment.'],
    ['The Amazing Spider-Man 2 (2014)','A man with electrical powers from another reality. His arrival expands the multiversal crisis.','Electrical manipulation and energy absorption.'],
    ['Avengers: Doomsday (2026)','Victor von Doom is played by Robert Downey Jr., as announced by Marvel Studios. Details of his story depend on official information.','To be determined from official film information.']
  ];
  window.ARCHIVE_DATA.characters.forEach((character, i) => {
    [character.first, character.about, character.skills] = (language === 'es' ? window.ARCHIVE_ES.profiles : profiles)[i];
  });
  const theories = [
    ['PETER AND THE NEXT CRISIS','HIGH SPECULATION','Peter’s experience with dimensional ruptures could make him relevant in a future crisis. His participation in Doomsday has no official confirmation.','Based on No Way Home. A thematic connection does not confirm an appearance.'],
    ['DOOM AND THE INCURSIONS','MEDIUM SPECULATION','A threat bringing teams from different universes together could involve collisions between realities. The comics explore this idea, but the film’s plot remains unconfirmed.','Based on MCU multiverse concepts and comics. The film may take a different direction.'],
    ['A NEW MEETING OF VARIANTS','HIGH SPECULATION','Spider-Man variants leave open the possibility of other meetings. No specific reunion is confirmed without an official announcement.','Based on No Way Home. A past appearance does not confirm a return.']
  ];
  window.ARCHIVE_DATA.theories.forEach((t, i) => {
    [t.title, t.badge, t.text, t.evidence] = (language === 'es' ? window.ARCHIVE_ES.theories : theories)[i];
  });

  const labels = {
    'INÍCIO':'HOME','CRONOLOGIA':'TIMELINE','PERSONAGENS':'CHARACTERS','ELENCO & EQUIPE':'CAST & CREW','MULTIVERSO':'MULTIVERSE','CONEXÕES':'CONNECTIONS','ARQUIVO':'ARCHIVE',
    'SISTEMA ONLINE':'SYSTEM ONLINE','MODO CINEMA':'CINEMA MODE','SAIR DO CINEMA':'EXIT CINEMA',
    'ARQUIVO MULTIVERSAL':'MULTIVERSE ARCHIVE','ACESSO AUTORIZADO':'ACCESS GRANTED','UMA AMEAÇA SE APROXIMA':'A THREAT APPROACHES',
    'TODA HISTÓRIA TEM UM COMEÇO.':'EVERY STORY HAS A BEGINNING.','TODO UNIVERSO TEM UM FIM.':'EVERY UNIVERSE HAS AN END.',
    'A jornada de Peter Parker cruza uma rede de escolhas, perdas e realidades. Explore os registros que moldaram o herói — e encare o que sabemos sobre o próximo grande evento.':'Peter Parker’s journey crosses a network of choices, losses and realities. Explore the records that shaped the hero and what we know about the next major event.',
    'EXPLORAR A LINHA DO TEMPO':'EXPLORE THE TIMELINE','CONHECER O MULTIVERSO':'EXPLORE THE MULTIVERSE','CAPÍTULOS DE PETER':'PETER’S CHAPTERS','REALIDADES ARQUIVADAS':'ARCHIVED REALITIES','NÍVEL 05':'LEVEL 05','ALERTA MULTIVERSAL':'MULTIVERSE ALERT',
    'DESLIZE PARA INVESTIGAR':'SCROLL TO EXPLORE','01 — VISÃO GERAL':'01 — OVERVIEW','O ARQUIVO ESTÁ ABERTO':'THE ARCHIVE IS OPEN','UM HERÓI.':'ONE HERO.','MUITAS REALIDADES.':'MANY REALITIES.',
    'Peter Parker começou como um jovem tentando equilibrar a vida comum e a responsabilidade de ser herói. A cada encontro, seu mundo cresceu até que as fronteiras entre universos começaram a ceder.':'Peter Parker began as a young person balancing everyday life and the responsibility of being a hero. With each encounter, his world grew until the boundaries between universes began to give way.',
    'Este arquivo organiza os acontecimentos, personagens e conexões em uma experiência interativa. Fatos confirmados e teorias aparecem sempre identificados.':'This archive organizes events, characters and connections in an interactive experience. Confirmed facts and theories are clearly identified.',
    'INICIAR INVESTIGAÇÃO':'START EXPLORING','02 — LINHA DO TEMPO':'02 — TIMELINE','O CORAÇÃO DO ARQUIVO':'THE HEART OF THE ARCHIVE','SEIS CAPÍTULOS · UMA JORNADA':'SIX CHAPTERS · ONE JOURNEY',
    'Da primeira aliança ao feitiço que abriu as portas do multiverso.':'From the first alliance to the spell that opened the multiverse.','Selecione um registro para acessar o dossiê completo.':'Select a record to open its full dossier.',
    'FILTRAR REGISTROS':'FILTER RECORDS','PERSONAGEM':'CHARACTER','PERÍODO':'PERIOD','Todos os anos':'All years','Todos':'All','LIMPAR':'CLEAR','REGISTROS':'RECORDS','CAPÍTULO':'CHAPTER','LANÇAMENTO':'RELEASE','PERÍODO NO MCU':'MCU PERIOD','ABRIR DOSSIÊ':'OPEN DOSSIER','Abrir dossiê':'Open dossier',
    'NENHUM REGISTRO ENCONTRADO. AJUSTE OS FILTROS.':'NO RECORDS FOUND. ADJUST THE FILTERS.','FIM DOS REGISTROS HISTÓRICOS':'END OF HISTORICAL RECORDS','PRÓXIMO ARQUIVO: DOOMSDAY':'NEXT ARCHIVE: DOOMSDAY',
    '03 — BANCO DE DADOS':'03 — DATABASE','IDENTIDADES EM ARQUIVO':'ARCHIVED IDENTITIES','ARQUIVO DE PERSONAGENS':'CHARACTER ARCHIVE','ROSTOS DA':'FACES OF THE','HISTÓRIA':'STORY','Aliados, rivais e variantes que mudaram o curso da jornada de Peter.':'Allies, rivals and variants who changed the course of Peter’s journey.',
    'PERFIS DISPONÍVEIS':'AVAILABLE PROFILES','BUSCAR PERSONAGEM':'SEARCH CHARACTERS','Buscar personagem':'Search characters','PERFIL':'PROFILE','INTERPRETADO POR':'PLAYED BY','NENHUM PERFIL CORRESPONDE À BUSCA.':'NO PROFILES MATCH YOUR SEARCH.',
    '04 — ELENCO E EQUIPE':'04 — CAST AND CREW','ROSTOS · CRÉDITOS · FILMOGRAFIA':'FACES · CREDITS · FILMOGRAPHY','QUEM DEU VIDA À HISTÓRIA':'THE PEOPLE BEHIND THE STORY','ELENCO':'CAST','REALIZAÇÃO':'FILMMAKING','DIREÇÃO':'DIRECTING','ROTEIRO':'WRITING','PRODUÇÃO':'PRODUCTION','TODOS':'ALL','FONTE / PERFIL':'SOURCE / PROFILE',
    'Retratos de atores, diretores, roteiristas e produtores ligados aos capítulos desta cronologia. Abra a fonte de cada perfil para conferir os créditos.':'Portraits of actors, directors, writers and producers connected to this timeline. Open each profile source to check credits.',
    'Pôsteres e retratos são servidos por Wikimedia/Wikipedia e podem depender de conexão com a internet. Consulte as páginas de origem para os créditos e licenças das imagens.':'Posters and portraits are served by Wikimedia/Wikipedia and require an internet connection. Consult the source pages for image credits and licenses.',
    '05 — CARTOGRAFIA':'05 — CARTOGRAPHY','REALIDADES ALTERNATIVAS':'ALTERNATE REALITIES','MÚLTIPLAS TERRAS · UM PONTO DE CONVERGÊNCIA':'MULTIPLE EARTHS · ONE POINT OF CONVERGENCE','O MULTIVERSO':'THE MULTIVERSE',
    'Realidades alternativas coexistem. Quando suas fronteiras enfraquecem, pessoas e acontecimentos podem atravessá-las.':'Alternate realities coexist. When their boundaries weaken, people and events can cross between them.',
    'REALIDADE PRINCIPAL':'MAIN REALITY','REALIDADE ALTERNATIVA':'ALTERNATE REALITY','EVENTO DE':'CONVERGENCE','CONVERGÊNCIA':'CONVERGENCE','ESTÁVEL':'STABLE','CONECTADO':'CONNECTED','FRATURA DIMENSIONAL':'DIMENSIONAL FRACTURE',
    'O QUE É UMA VARIANTE?':'WHAT IS A VARIANT?','Uma versão de um indivíduo que existe em outra realidade, com experiências e escolhas próprias.':'A version of an individual in another reality, with their own experiences and choices.',
    'O PONTO DE RUPTURA':'THE BREAKING POINT','Em Sem Volta Para Casa, um feitiço comprometido permite que visitantes de outros universos cheguem à realidade de Peter.':'In No Way Home, a compromised spell allows visitors from other universes to reach Peter’s reality.',
    'O QUE SABEMOS':'WHAT WE KNOW','As conexões entre universos são parte da história do MCU. O papel de Peter no próximo evento permanece sem confirmação oficial.':'Connections between universes are part of MCU history. Peter’s role in the next event remains officially unconfirmed.',
    '06 — ARQUIVO DE AMEAÇA':'06 — THREAT ARCHIVE','PROTOCOLO DOOMSDAY':'DOOMSDAY PROTOCOL','AVENGERS / EVENTO CINEMATOGRÁFICO':'AVENGERS / CINEMATIC EVENT','QUANDO O DESTINO DE UM UNIVERSO ENTRA EM JOGO.':'WHEN THE FATE OF A UNIVERSE IS AT STAKE.',
    'INFORMAÇÃO OFICIAL':'OFFICIAL INFORMATION','ATUALIZADO · 2026':'UPDATED · 2026','Robert Downey Jr. interpreta Victor von Doom. A Disney informa estreia nos cinemas em 18 de dezembro de 2026. A sinopse oficial descreve heróis de três universos colocados em rota de colisão diante de uma ameaça existencial.':'Robert Downey Jr. plays Victor von Doom. Disney lists the theatrical release as December 18, 2026. The official synopsis describes heroes from three universes on a collision course against an existential threat.',
    'ESTREIA OFICIAL':'OFFICIAL RELEASE','18 DE DEZEMBRO DE 2026':'DECEMBER 18, 2026','EQUIPES CONFIRMADAS':'CONFIRMED TEAMS','VINGADORES · X-MEN · QUARTETO FANTÁSTICO · OUTRAS':'AVENGERS · X-MEN · FANTASTIC FOUR · OTHERS','PARTICIPAÇÃO NÃO CONFIRMADA OFICIALMENTE':'PARTICIPATION NOT OFFICIALLY CONFIRMED','PERSONAGENS CONFIRMADOS':'CONFIRMED CHARACTERS','REGISTRO DE PRECISÃO':'ACCURACY NOTE',
    'O arquivo não atribui a Peter um papel no filme sem anúncio oficial. Atualizações podem alterar este registro.':'The archive does not assign Peter a role without an official announcement. Updates may change this record.',
    'ASSISTIR AOS TRAILERS':'WATCH TRAILERS','CONSULTAR FONTE OFICIAL':'VIEW OFFICIAL SOURCE','OFICIAL':'OFFICIAL','NÃO CONFIRMADO':'UNCONFIRMED','TEORIA':'THEORY','Fatos publicados pela Marvel / Disney':'Facts published by Marvel / Disney','Informações sem anúncio oficial':'Information without an official announcement','Interpretação de fãs, sem confirmação':'Unconfirmed fan interpretation',
    'TRAILERS E REFERÊNCIAS':'TRAILERS AND REFERENCES','FONTES OFICIAIS':'OFFICIAL SOURCES','ASSISTA AOS':'WATCH THE','AVANÇOS':'PREVIEWS','Trailers e teasers publicados pela Marvel. Os vídeos abrem no YouTube; o trailer oficial também pode ser assistido aqui.':'Trailers and teasers published by Marvel. Videos open on YouTube; the official trailer can also be watched here.',
    'TRAILER OFICIAL':'OFFICIAL TRAILER','TEASER · STEVE ROGERS WILL RETURN':'TEASER · STEVE ROGERS WILL RETURN','ABRIR NO YOUTUBE':'OPEN ON YOUTUBE','REFERÊNCIAS DO ARQUIVO':'ARCHIVE REFERENCES',
    '07 — REDE DE EVENTOS':'07 — EVENT NETWORK','CAUSA · EFEITO · CONSEQUÊNCIA':'CAUSE · EFFECT · CONSEQUENCE','TUDO ESTÁ CONECTADO':'EVERYTHING IS CONNECTED','LINHAS DE':'LINES OF','CONVERGÊNCIA':'CONVERGENCE',
    'Uma decisão cria uma consequência. Uma consequência pode abrir um novo caminho.':'A decision creates a consequence. A consequence can open a new path.',
    'As ligações mostram eventos apresentados nos filmes; qualquer relação com Doomsday permanece especulativa até confirmação oficial.':'These links show events in the films. Any connection to Doomsday remains speculative until officially confirmed.',
    '08 — ARQUIVO CONFIDENCIAL':'08 — CONFIDENTIAL ARCHIVE','ESPECULAÇÃO SINALIZADA':'SPECULATION LABELLED','HIPÓTESES EM ANÁLISE':'HYPOTHESES UNDER REVIEW','TEORIAS':'THEORIES','DA COMUNIDADE':'FROM THE COMMUNITY','Ideias para explorar, nunca fatos confirmados. A classificação indica o nível de especulação.':'Ideas to explore, never confirmed facts. The classification indicates the level of speculation.',
    '09 — REFERÊNCIAS VISUAIS':'09 — VISUAL REFERENCES','ARTES ORIGINAIS EM CSS':'ORIGINAL CSS ART','Direção visual criada com CSS e SVG local. O projeto não depende de imagens externas; os blocos estão preparados para receber artes licenciadas.':'Visual direction created with local CSS and SVG. These illustrations are ready for licensed artwork.',
    'Projeto de fã, sem afiliação oficial com Marvel Studios ou Disney.':'A fan project with no official affiliation with Marvel Studios or Disney.','CLASSIFICAÇÃO DO ARQUIVO: PÚBLICO':'ARCHIVE CLASSIFICATION: PUBLIC','TODO UNIVERSO TEM UM FIM.':'EVERY UNIVERSE HAS AN END.','VOLTAR AO TOPO':'BACK TO TOP',
    'SINOPSE':'SYNOPSIS','ACONTECIMENTOS REGISTRADOS':'RECORDED EVENTS','CONSEQUÊNCIAS':'CONSEQUENCES','CONEXÃO SEGUINTE':'NEXT CONNECTION','FICHA TÉCNICA PRINCIPAL':'MAIN CREW CREDITS','FONTE DO PÔSTER E DO FILME':'POSTER AND FILM SOURCE','BANCO DE DADOS':'DATABASE','IDENTIDADE':'IDENTITY','PRIMEIRA APARIÇÃO':'FIRST APPEARANCE','HABILIDADES':'ABILITIES','PARTICIPAÇÕES':'APPEARANCES','RELAÇÕES':'RELATIONSHIPS','EVIDÊNCIAS E LIMITES':'EVIDENCE AND LIMITS','DOSSIÊ':'DOSSIER',
    'HOMEM-ARANHA':'SPIDER-MAN','HOMEM DE FERRO':'IRON MAN','DOUTOR ESTRANHO':'DOCTOR STRANGE','DOUTOR DESTINO':'DOCTOR DOOM','Doutor Destino':'Doctor Doom','Doutor Octopus':'Doctor Octopus','Duende Verde':'Green Goblin','PROTAGONISTA':'PROTAGONIST','ALIADO':'ALLY','ALIADA':'ALLY','VARIANTE':'VARIANT','AMEAÇA':'THREAT','A confirmar':'To be confirmed',
    'Capitão América: Guerra Civil':'Captain America: Civil War','Homem-Aranha: De Volta ao Lar':'Spider-Man: Homecoming','Vingadores: Guerra Infinita':'Avengers: Infinity War','Vingadores: Ultimato':'Avengers: Endgame','Homem-Aranha: Longe de Casa':'Spider-Man: Far From Home','Homem-Aranha: Sem Volta Para Casa':'Spider-Man: No Way Home',
    'Guerra Civil':'Civil War','De Volta ao Lar':'Homecoming','Guerra Infinita':'Infinity War','Ultimato':'Endgame','Longe de Casa':'Far From Home','Sem Volta Para Casa':'No Way Home','Homem de Ferro':'Iron Man','Doutor Estranho':'Doctor Strange','Diretor':'Director','Roteirista':'Writer','Produtor':'Producer','Elenco confirmado':'Confirmed cast','Retrato de':'Portrait of','Abrir menu':'Open menu'
  };
  Object.assign(labels, {
    'VISÃO GERAL':'OVERVIEW','PROJECT DOOMSDAY':'PROJECT DOOMSDAY','O HERÓI DE VIZINHANÇA':'THE NEIGHBORHOOD HERO',
    'A PRIMEIRA MISSÃO':'THE FIRST MISSION','O ESTALO':'THE SNAP','CINCO ANOS DEPOIS':'FIVE YEARS LATER','O LEGADO DE TONY':'TONY’S LEGACY','A RUPTURA':'THE RUPTURE','EVENTO CINEMATOGRÁFICO':'CINEMATIC EVENT',
    'DIRETOR DA S.H.I.E.L.D.':'DIRECTOR OF S.H.I.E.L.D.','AMIGO E CONFIDENTE':'FRIEND AND CONFIDANT',
    'ORIGEM':'ORIGIN','ESCOLHA':'CHOICE','RUPTURA':'RUPTURE','CONSEQUÊNCIA':'CONSEQUENCE','CONSEQUÊNCIA':'CONSEQUENCE','CONVERGÊNCIA':'CONVERGENCE',
    'Mentor · legado':'Mentor · legacy','Herói · Earth-616':'Hero · Earth-616','Perda · retorno':'Loss · return','Identidade exposta':'Identity exposed','Universos em contato':'Universes in contact',
    'ARQUIVO VISUAL':'VISUAL ARCHIVE','FIG. 01 — PETER PARKER / VARIANTE 001':'FIG. 01 — PETER PARKER / VARIANT 001','INSTÁVEL':'UNSTABLE',
    'Doomsday — trailer oficial da Marvel':'Doomsday — official Marvel trailer','teaser oficial de':'official teaser for','Página oficial de':'Official page for','Elenco e personagens confirmados':'Confirmed cast and characters','Referências':'References',
    'Homem-Aranha':'Spider-Man','Homem de Ferro':'Iron Man','Doutor Estranho':'Doctor Strange','Capitão América':'Captain America','Homem-Formiga':'Ant-Man','Pantera Negra':'Black Panther','Máquina de Combate':'War Machine','Gavião Arqueiro':'Hawkeye','Viúva Negra':'Black Widow','Soldado Invernal':'Winter Soldier','Senhor Fantástico':'Mr. Fantastic','Mulher Invisível':'Invisible Woman','O Coisa':'The Thing','Agente Americano':'U.S. Agent','Tocha Humana':'Human Torch','Guardião Vermelho':'Red Guardian','Sentinela':'Sentry','Fera':'Beast','Falcão':'Falcon','Noturno':'Nightcrawler','Fantasma':'Ghost','Mística':'Mystique','Produtora':'Producer','Filmes do MCU':'MCU films','Trilogia do Homem-Aranha (MCU)':'Spider-Man trilogy (MCU)'
  });
  if (language === 'es') {
    for (const key of Object.keys(labels)) labels[key] = window.ARCHIVE_ES.labels[labels[key]] || labels[key];
    document.documentElement.lang = 'es';
  }
  const keys = Object.keys(labels).sort((a,b) => b.length-a.length);
  const pattern = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
  const translate = value => value.replace(pattern, match => labels[match]);
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest('script,style,#language-select')) return;
      const value = translate(node.nodeValue);
      if (value !== node.nodeValue) node.nodeValue = value;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (const attr of ['aria-label','alt','placeholder','title']) {
        if (node.hasAttribute(attr)) node.setAttribute(attr, translate(node.getAttribute(attr)));
      }
      node.childNodes.forEach(translateNode);
    }
  }
  translateNode(document.body);
  new MutationObserver(records => records.forEach(record => {
    if (record.type === 'characterData') translateNode(record.target);
    else record.addedNodes.forEach(translateNode);
  })).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
