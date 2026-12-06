const GROUPS = ['3ESO A', '3ESO B', '3ESO C', '3ESO D', '3ESO E', '3ESO F', '3ESOPDC'];

const REWARDS = [
  { xp: 0, title: 'Novato Digital', badge: '🌱' },
  { xp: 200, title: 'Explorador TIC', badge: '🧭' },
  { xp: 500, title: 'Hacker Ético', badge: '🛡️' },
  { xp: 900, title: 'Maestro Multimedia', badge: '🎨' },
  { xp: 1400, title: 'Leyenda 3º ESO', badge: '🏆' }
];

const COURSE_UNITS = [
  {
    id: 'u0',
    code: 'PRESENTACIÓ',
    title: 'Presentació i Recursos del Curs',
    icon: '🚀',
    color: '#ffca3a',
    description: 'Benvinguda al Taller d\'Aprofundiment 3r ESO (2026-2027), horaris, captures de pantalla i ús d\'Aules.',
    study: {
      theory: [
        'Professor: Alfonso Muñoz Carralero (a.munozcarralero@edu.gva.es).',
        'Horari de classe: Dilluns 12:10–13:05 i Dimecres 13:05–14:00. Atenció famílies: Dimecres 12:10–13:05.',
        'Captura de pantalla ràpida: en Windows usa Win + Majús + S per retallar una zona i enganxar-la amb Ctrl + V.'
      ],
      instructions: [
        '1. Comprova el teu perfil i correu en Aules.',
        '2. Practica fer una captura de pantalla amb el simulador abans de començar les pràctiques.'
      ],
      simId: 'sim-screenshot'
    },
    challenges: [
      {
        id: 'u0-c1',
        title: 'Repte 0.1: Domina la Captura de Pantalla',
        xp: 80,
        badge: '📸',
        desc: 'Aprèn la drecera Win+Majús+S i retalla una zona de la pantalla.',
        statement: 'Realitza una captura de pantalla d\'una zona concreta del teu escriptori (no de tota la pantalla) i enganxa-la en un document de text.',
        helpSteps: [
          'Prem les tecles Windows + Majúscules (Shift) + S alhora.',
          'Selecciona amb el ratolí l\'àrea rectangular que vols capturar.',
          'Obri Word o LibreOffice Writer i prem Ctrl + V per enganxar la imatge.'
        ]
      },
      {
        id: 'u0-c2',
        title: 'Repte 0.2: Guia Ràpida d\'Aules (Proposta)',
        xp: 70,
        badge: '🧭',
        desc: 'Localitza on es consulten les qualificacions i com s\'entreguen tasques.',
        statement: 'Entra en el teu curs d\'Aules, localitza l\'apartat de Qualificacions i comprova el teu correu electrònic en el perfil.',
        helpSteps: [
          'Fes clic en la teua foto o inicials a la cantonada superior dreta d\'Aules.',
          'Entra en "Perfil" i verifica que el teu correu siga el correcte.',
          'Torna al curs i obri la pestanya "Qualificacions" per veure el teu progrés.'
        ]
      }
    ]
  },
  {
    id: 'u1',
    code: 'UNITAT 1',
    title: 'Entorn Col·laboratiu Microsoft 365',
    icon: '☁️',
    color: '#00bbf9',
    description: 'Identitat digital, correu electrònic Outlook, OneDrive, Word (formats, sagnia, graelles, tabuladors) i Netiqueta.',
    study: {
      theory: [
        'Identitat Digital: tot allò que fem i publiquem a Internet construeix la nostra petjada digital.',
        'Correu electrònic i Netiqueta: saluda formalment, escriu un assumpte clar, evita MAJÚSCULES (sembla que crides) i acomiada\'t.',
        'Microsoft Word i OneDrive: organitza carpetes al núvol i aplica estils, alineació, sagnia, graelles i tabuladors.'
      ],
      instructions: [
        '1. Configura el teu perfil en Aules i connecta\'l amb Microsoft 365.',
        '2. Crea carpetes en OneDrive i puja imatges.',
        '3. En Word, practica alineació, sagnia, tabuladors i taules/graelles.'
      ],
      simId: 'sim-netiqueta'
    },
    challenges: [
      {
        id: 'u1-c1',
        title: 'Repte 1.1: Document amb Captures',
        xp: 100,
        badge: '📄',
        desc: 'Pràctica 1-1: Crea un document Word amb captures ben retallades.',
        statement: 'Crea un document en Word amb el títol "Les meues captures", afegeix 2 captures retallades i guarda\'l en PDF.',
        helpSteps: [
          'Obri Microsoft Word i escriu el títol centrat en negreta.',
          'Fes 2 captures amb Win + Majús + S i enganxa-les amb Ctrl + V.',
          'Ves a Fitxer -> Anomena i desa -> tria format PDF.'
        ]
      },
      {
        id: 'u1-c2',
        title: 'Repte 1.2: Perfil Aules + Avatar',
        xp: 120,
        badge: '🧑‍🎨',
        desc: 'Pràctiques 1-3 i 1-9: Actualitza el teu perfil i crea el teu avatar.',
        statement: 'Dissenya un avatar personalitzat i puja\'l com a imatge de perfil en Aules.',
        helpSteps: [
          'Crea el teu avatar en un generador d\'avatars o dibuixa\'l.',
          'Descarrega la imatge en format PNG o JPG.',
          'En Aules, ves a Perfil -> Edita el perfil -> Imatge de l\'usuari i puja-la.'
        ]
      },
      {
        id: 'u1-c3',
        title: 'Repte 1.3: Mestre de OneDrive i Formats',
        xp: 130,
        badge: '🗂️',
        desc: 'Pràctiques 1-4, 1-5 i 1-6: Carpetes al núvol, textos, alineació i sagnia.',
        statement: 'Crea una carpeta "3ESO_Taller" en OneDrive i puja un document Word amb text justificat i sagnia de primera línia.',
        helpSteps: [
          'Accedeix a OneDrive amb el teu compte Microsoft 365.',
          'Prem "+ Nou" -> "Carpeta" i anomena-la 3ESO_Taller.',
          'En Word, selecciona el paràgraf, aplica alineació Justificada i sagnia de 1,5 cm.'
        ]
      },
      {
        id: 'u1-c4',
        title: 'Repte 1.4: Graelles, Tabuladors i Netiqueta',
        xp: 150,
        badge: '✉️',
        desc: 'Pràctiques 1-7, 1-10, 1-11 i 1-12: Taules, tabuladors i correu educat.',
        statement: 'Dissenya el teu horari escolar amb una taula en Word i envia un correu formal al professor aplicant les normes de Netiqueta.',
        helpSteps: [
          'En Word, ves a Insereix -> Taula i crea una graella de 6 columnes i 7 files.',
          'Ompli els dies i assignatures aplicant colors suaus.',
          'En Outlook, escriu un correu amb assumpte clar, salutació, cos breu i comiat.'
        ]
      },
      {
        id: 'u1-c5',
        title: 'Repte 1.5: Horari amb Tabuladors (Proposta)',
        xp: 110,
        badge: '📐',
        desc: 'Practica l\'alineació amb tabuladors sense usar taules.',
        statement: 'Crea una llista de 5 pel·lícules amb el seu any i puntuació alineats usant tabuladors drets i esquerres.',
        helpSteps: [
          'Activa el regle en Word (Vista -> Regle).',
          'Fes clic al regle en 8 cm i 14 cm per posar marques de tabulació.',
          'Escriu el títol, prem Tab, escriu l\'any, prem Tab i escriu la nota.'
        ]
      }
    ]
  },
  {
    id: 'u2',
    code: 'UNITAT 2',
    title: 'Conceptes Bàsics d\'Informàtica',
    icon: '💻',
    color: '#ff70a6',
    description: 'Maquinari (Hardware), Programari (Software), perifèrics, codificació binària i unitats de mesura d\'informació.',
    study: {
      theory: [
        'Maquinari (Hardware): components físics (CPU, RAM, disc dur, placa base, perifèrics d\'entrada/sortida).',
        'Programari (Software): sistema operatiu i aplicacions que fan funcionar l\'ordinador.',
        'Codificació binària: els ordinadors treballen amb 0 i 1 (bits). 1 Byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB.'
      ],
      instructions: [
        '1. Classifica dispositius en entrada, sortida o emmagatzematge.',
        '2. Usa el simulador binari i de conversió d\'unitats per comprovar els càlculs.'
      ],
      simId: 'sim-binary'
    },
    challenges: [
      {
        id: 'u2-c1',
        title: 'Repte 2.1: Hardware vs Software',
        xp: 110,
        badge: '🔧',
        desc: 'Classifica components i perifèrics d\'entrada/sortida.',
        statement: 'Elabora una taula comparativa amb 5 exemples de Hardware (indicant si és entrada, sortida o intern) i 5 de Software.',
        helpSteps: [
          'Repassa la teoria de Maquinari i Programari.',
          'Distingeix entre perifèrics d\'entrada (teclat, ratolí) i sortida (monitor, impressora).',
          'Inclou exemples de Sistemes Operatius i aplicacions en Software.'
        ]
      },
      {
        id: 'u2-c2',
        title: 'Repte 2.2: Desxifra el Binari i Unitats',
        xp: 140,
        badge: '🔢',
        desc: 'Tasques 2.2 i 2.3: Converteix bits, Bytes, MB i GB.',
        statement: 'Converteix els números 25, 64 i 150 a binari, i calcula quants MB són 4 GB.',
        helpSteps: [
          'Usa el simulador binari de la pestanya Estudi per comprovar cada resultat.',
          'Recorda que 1 GB = 1024 MB, per tant multiplica 4 × 1024.',
          'Anota els passos del càlcul en el teu lliurament.'
        ]
      },
      {
        id: 'u2-c3',
        title: 'Repte 2.3: Projecte Dispositius Digitals',
        xp: 160,
        badge: '🖥️',
        desc: 'B2 Reptes 1-4: Estructura, Hardware, Software i Xarxes.',
        statement: 'Prepara una presentació curta sobre un ordinador ideal indicant CPU, RAM, emmagatzematge i sistema operatiu.',
        helpSteps: [
          'Tria l\'ús de l\'ordinador (oficina, disseny o gaming).',
          'Detalla la memòria RAM (mínim 16 GB recomanat) i disc SSD.',
          'Explica quin sistema operatiu instal·laries i per què.'
        ]
      }
    ]
  },
  {
    id: 'u3',
    code: 'UNITAT 3',
    title: 'Full de Càlcul (Calc / Excel)',
    icon: '📊',
    color: '#8ac926',
    description: 'Taules de multiplicar, operacions bàsiques, fórmules, referències relatives i absolutes ($), funcions, pressupost i gràfics.',
    study: {
      theory: [
        'Tota fórmula comença pel signe igual (=). Exemple: =A1+B1 o =SUMA(A1:A5).',
        'Referència relativa (A1): canvia en arrossegar. Referència absoluta ($A$1): queda fixa en arrossegar.',
        'Funcions clau: =SUMA(), =MITJANA() / =PROMEDIO(), =MAX(), =MIN(), =SI().'
      ],
      instructions: [
        '1. Prova les fórmules al simulador de full de càlcul.',
        '2. Prepara el teu pressupost i el càlcul de nota mitjana amb gràfics.'
      ],
      simId: 'sim-calc'
    },
    challenges: [
      {
        id: 'u3-c1',
        title: 'Repte 3.1: Taules de Multiplicar ($)',
        xp: 120,
        badge: '✖️',
        desc: 'Tasca 3.1: Usa referències absolutes i relatives.',
        statement: 'Crea una taula de multiplicar del 1 al 10 usant una única fórmula amb referència absoluta ($) que pugues arrossegar.',
        helpSteps: [
          'Escriu el número de la taula en la cel·la B1 (per exemple, 7).',
          'En la columna A escriu els números de l\'1 al 10.',
          'En B3 escriu =A3*$B$1 i arrossega cap avall.'
        ]
      },
      {
        id: 'u3-c2',
        title: 'Repte 3.2: Pressupost Intel·ligent',
        xp: 140,
        badge: '💰',
        desc: 'Tasques 3.2, 3.3 i 3.4: Operacions, fórmules i pressupost.',
        statement: 'Dissenya un pressupost per a una festa de classe amb quantitat, preu unitari, subtotal i total amb =SUMA().',
        helpSteps: [
          'Crea columnes: Producte, Quantitat, Preu Unitari i Subtotal.',
          'En Subtotal multiplica Quantitat * Preu Unitari.',
          'Al final usa =SUMA(D2:D10) per obtindre el cost total.'
        ]
      },
      {
        id: 'u3-c3',
        title: 'Repte 3.3: Nota Mitjana i Gràfics',
        xp: 160,
        badge: '📈',
        desc: 'Tasca 3.5 i Final: Calcula mitjanes i genera gràfics.',
        statement: 'Calcula la nota mitjana de 5 assignatures amb =MITJANA() i insereix un gràfic de barres.',
        helpSteps: [
          'Introdueix les 5 assignatures i les seues notes.',
          'Aplica =MITJANA(B2:B6) per calcular la mitjana.',
          'Selecciona les dades i ves a Insereix -> Gràfic -> Columnes.'
        ]
      }
    ]
  },
  {
    id: 'u4',
    code: 'UNITAT 4',
    title: 'Xarxes Socials i Identitat Digital',
    icon: '📱',
    color: '#ff595e',
    description: 'Internet segura, contrasenyes robustes, privacitat, reputació en línia i prevenció de riscos en xarxes socials.',
    study: {
      theory: [
        'Contrasenya segura: mínim 12 caràcters combinant majúscules, minúscules, números i símbols.',
        'Privacitat i reputació: allò que puges pot quedar-se per sempre. Configura els teus perfils en privat.',
        'Riscos: ciberassetjament, suplantació d\'identitat, grooming i dependència del "postureig".'
      ],
      instructions: [
        '1. Comprova la fortalesa de les teues contrasenyes al simulador.',
        '2. Analitza la configuració de privacitat d\'un perfil social.'
      ],
      simId: 'sim-password'
    },
    challenges: [
      {
        id: 'u4-c1',
        title: 'Repte 4.1: Escut de Contrasenyes',
        xp: 120,
        badge: '🔐',
        desc: 'P1 Contrasenyes: Crea una clau indesxifrable.',
        statement: 'Inventa 3 contrasenyes segures usant una regla mnemotècnica (sense dades personals) i verifica-les al simulador.',
        helpSteps: [
          'Tria una frase que recordes, per exemple: "M\'agrada molt el taller de 3r ESO!".',
          'Agafa les inicials i substitueix lletres per números o símbols.',
          'Comprova en el simulador que obtens 4/4 criteris (Indesxifrable).'
        ]
      },
      {
        id: 'u4-c2',
        title: 'Repte 4.2: Detectiu de Privacitat',
        xp: 140,
        badge: '🕵️',
        desc: 'P2, P3 i P4: Audita la teua identitat digital i el postureig.',
        statement: 'Revisa 5 ajustos de privacitat d\'una xarxa social (compte privat, ubicació, etiquetatge) i explica com protegir-los.',
        helpSteps: [
          'Obre la configuració de privacitat d\'una app (o simula-la).',
          'Comprova qui pot veure les teues històries i qui et pot etiquetar.',
          'Desactiva la ubicació en temps real en les publicacions.'
        ]
      },
      {
        id: 'u4-c3',
        title: 'Repte 4.3: Internet amb Responsabilitat',
        xp: 150,
        badge: '🌐',
        desc: 'P5 i P6: Supera els riscos en xarxes socials.',
        statement: 'Redacta un decàleg de 5 normes d\'or per a evitar el ciberassetjament i protegir la reputació en línia.',
        helpSteps: [
          'Pensa abans de publicar una foto d\'altres persones.',
          'Explica què fer si reps un missatge ofensiu (bloquejar, guardar proves, avisar un adult).',
          'Presenta-ho de forma visual i clara.'
        ]
      }
    ]
  },
  {
    id: 'u5',
    code: 'UNITAT 5',
    title: 'Internet i Seguretat Informàtica',
    icon: '🛡️',
    color: '#6a4c93',
    description: 'Protecció en Internet, virus i tipus de malware, Internet de les Coses (IoT) i detecció de Phishing.',
    study: {
      theory: [
        'Malware: Virus, Troians, Cucs (Worms), Ransomware (segresta dades) i Spyware.',
        'Phishing: correus o missatges falsos que imiten bancs o empreses per robar-te les claus.',
        'IoT (Internet de les Coses): rellotges, bombetes o càmeres connectades que també s\'han de protegir.'
      ],
      instructions: [
        '1. Analitza els correus del simulador anti-phishing i detecta les pistes falses.',
        '2. Repassa els tipus de malware abans del qüestionari.'
      ],
      simId: 'sim-phishing'
    },
    challenges: [
      {
        id: 'u5-c1',
        title: 'Repte 5.1: Caçador de Malware',
        xp: 130,
        badge: '🦠',
        desc: 'P1 Els virus informàtics: Identifica cada tipus d\'amenaça.',
        statement: 'Descriu la diferència entre Virus, Troià, Ransomware i Spyware, i posa un exemple de com prevenir-los.',
        helpSteps: [
          'Recorda: el Troià es disfressa d\'programa útil; el Ransomware xifra els teus fitxers.',
          'Explica la importància de tindre antivirus i còpies de seguretat.',
          'No descarregues programes de pàgines desconegudes.'
        ]
      },
      {
        id: 'u5-c2',
        title: 'Repte 5.2: Alerta Phishing!',
        xp: 150,
        badge: '🎣',
        desc: 'P2 Phishing: Detecta correus fraudulents sense caure en la trampa.',
        statement: 'Supera el simulador Anti-Phishing i llista 4 senyals que delaten un correu fraudulent.',
        helpSteps: [
          'Fixa\'t en l\'adreça del remitent (dominis rars com .xyz).',
          'Desconfia dels missatges amb urgència extrema ("et bloquejarem en 2 hores").',
          'Passa el ratolí per damunt de l\'enllaç sense fer clic per veure la URL real.'
        ]
      }
    ]
  },
  {
    id: 'u6',
    code: 'UNITAT 6',
    title: 'GIMP. Edició d\'Imatges',
    icon: '🎨',
    color: '#1982c4',
    description: 'Entorn de GIMP, pinzell/llapis, selecció, transformació, clonat/sanejat, menú Colors, filtres i reptes d\'ampliació.',
    study: {
      theory: [
        'Capes: permeten editar elements per separat sense destruir la imatge original.',
        'Eines bàsiques: Selecció difusa (vareta màgica), Tisores, Escala, Gir, Clonat i Sanejat.',
        'Colors i Filtres: ajusta brillantor, contrast, to/saturació i aplica efectes artístics.'
      ],
      instructions: [
        '1. Experimenta amb el simulador de filtres i colors tipus GIMP.',
        '2. Exporta sempre en PNG o JPG quan acabes (i guarda en .XCF per conservar capes).'
      ],
      simId: 'sim-gimp'
    },
    challenges: [
      {
        id: 'u6-c1',
        title: 'Repte 6.1: Primeres Pinzellades',
        xp: 120,
        badge: '🖌️',
        desc: 'P0 i 6.1: Configura GIMP, pinzell i llapis.',
        statement: 'Crea un llenç nou en GIMP de 800x600 px, dibuixa un paisatge senzill usant capes i exporta\'l en PNG.',
        helpSteps: [
          'Ves a Fitxer -> Nou (800x600 px).',
          'Crea una capa per al fons i una altra per als detalls.',
          'Usa Fitxer -> Exporta com... per guardar-ho en .PNG.'
        ]
      },
      {
        id: 'u6-c2',
        title: 'Repte 6.2: Muntatge i Clonat Pro',
        xp: 150,
        badge: '🪄',
        desc: 'Pràctiques 6.2–6.5: Selecció, transformació i eliminar objectes.',
        statement: 'Retalla un personatge amb les tisores o selecció difusa, col·loca\'l en un altre fons i elimina un objecte sobrant amb el Clonat.',
        helpSteps: [
          'Obri la imatge i afegeix canal alfa (Capa -> Transparència -> Afegeix canal alfa).',
          'Selecciona el fons amb la Vareta Màgica i prem Supr.',
          'Usa l\'eina Clonat (Ctrl + clic per agafar mostra) per esborrar imperfeccions.'
        ]
      },
      {
        id: 'u6-c3',
        title: 'Repte 6.3: Colors, Filtres i Caricatura',
        xp: 180,
        badge: '🌟',
        desc: 'Pràctiques 6.6, 6.7 i Ampliació (Son Goku / Caricatura).',
        statement: 'Canvia el color d\'ulls o cabell d\'un retrat usant capes i aplica un filtre artístic.',
        helpSteps: [
          'Duplica la capa original.',
          'Ves a Colors -> To i saturació per modificar el color seleccionat.',
          'Prova Filtres -> Artístics -> Còmic o Pintura a l\'oli.'
        ]
      }
    ]
  },
  {
    id: 'u7',
    code: 'EL BLOG',
    title: 'El Blog i Ferramentes de Treball',
    icon: '✍️',
    color: '#ff9f1c',
    description: 'Creació del teu propi blog, bones pràctiques, format d\'entrades, comentaris i eines com CamScanner.',
    study: {
      theory: [
        'Un blog ordena les publicacions cronològicament i permet interactuar mitjançant comentaris.',
        'Bones pràctiques: títols atractius, paràgrafs curts, imatges lliures de drets i respecte als comentaris.',
        'Ferramentes útils: CamScanner per convertir fotos en PDF i ús eficient d\'Aules.'
      ],
      instructions: [
        '1. Dissenya l\'estructura de la teua primera entrada.',
        '2. Comenta amb respecte les entrades dels teus companys.'
      ],
      simId: 'sim-blog'
    },
    challenges: [
      {
        id: 'u7-c1',
        title: 'Repte 7.1: Llança el teu Blog',
        xp: 140,
        badge: '📝',
        desc: 'Crea el teu blog, publica l\'entrada de contrasenyes i dóna-li format.',
        statement: 'Crea el teu blog, publica una entrada sobre "Com crear contrasenyes segures" amb imatge i enllaços, i comenta l\'entrada d\'un company.',
        helpSteps: [
          'Tria un títol clar i estructura l\'entrada amb subtítols.',
          'Afegeix una imatge lliure de drets.',
          'Publica i escriu un comentari constructiu a un company de classe.'
        ]
      }
    ]
  }
];
