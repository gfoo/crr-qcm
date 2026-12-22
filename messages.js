// Whole messages to compare, for the free-practice test. Same entry format as questions.js: the
// first entry of `a` is the correct answer and `p` is the manual page of the structure tested.
// The vessels are made up. Kept apart from questions.js so that the path and its percentages
// do not depend on this test.
window.CRR_MESSAGES = [
  {
    q: "Le feu ravage le navire OCÉANE. Quel est son appel de détresse ?",
    a: [
      "MAYDAY (3 fois), Ici OCÉANE (3 fois), Foxtrot, Golf, Alfa, Bravo",
      "MAYDAY (1 fois), Ici OCÉANE (3 fois), Foxtrot, Golf, Alfa, Bravo",
      "MAYDAY (3 fois), Ici OCÉANE (1 fois), Foxtrot, Golf, Alfa, Bravo",
      "PAN PAN (3 fois), À tous (3 fois), Ici OCÉANE (3 fois), Foxtrot, Golf, Alfa, Bravo",
    ],
    why: "MAYDAY ×3, ICI, nom ×3, indicatif ×1. Le feu à bord est une détresse, pas une urgence.",
    p: 20, part: 2,
  },
  {
    q: "OCÉANE vient de lancer son appel de détresse. Quel message enchaîne-t-il ?",
    a: [
      "MAYDAY OCÉANE, Foxtrot, Golf, Alfa, Bravo, 2 milles Ouest Quiberon, Feu à bord, Demandons assistance immédiate, 4 personnes à bord, À vous",
      "REÇU MAYDAY OCÉANE, Foxtrot, Golf, Alfa, Bravo, 2 milles Ouest Quiberon, Feu à bord, Demandons assistance immédiate, 4 personnes à bord, À vous",
      "MAYDAY OCÉANE, Foxtrot, Golf, Alfa, Bravo, 2 milles Ouest Quiberon, Feu à bord, Demandons assistance immédiate, 4 personnes à bord, Terminé",
      "MAYDAY OCÉANE, Foxtrot, Golf, Alfa, Bravo, Feu à bord, Demandons assistance immédiate, 4 personnes à bord, À vous",
    ],
    why: "MAYDAY, nom et indicatif, position, nature, assistance, personnes à bord, « À vous ». « Reçu » accuse réception, « Terminé » n’attend pas de réponse, et sans position personne ne peut venir.",
    p: 20, part: 2,
  },
  {
    q: "Le navire TITOUAN a une importante voie d’eau et coule. Quel est son appel en anglais ?",
    a: [
      "MAYDAY (3 fois), This is TITOUAN (3 fois), Foxtrot, Hotel, Kilo, Lima, puis le message : Flooding, Require immediate assistance, Over",
      "PAN PAN (3 fois), All stations (3 fois), This is TITOUAN (3 fois), Foxtrot, Hotel, Kilo, Lima, puis le message : Flooding, Require immediate assistance, Over",
      "DISTRESS (3 fois), This is TITOUAN (3 fois), Foxtrot, Hotel, Kilo, Lima, puis le message : Flooding, Require immediate assistance, Over",
    ],
    why: "Flooding = voie d’eau. Danger grave et imminent : MAYDAY. « DISTRESS » est une touche de la VHF ASN, pas un signal parlé.",
    p: 20, part: 2,
  },
  {
    q: "Le navire MÉLUSINE relaie la détresse du navire GOÉLAND. Comment commence son message ?",
    a: [
      "MAYDAY RELAY (3 fois), À tous (3 fois), Ici MÉLUSINE (3 fois), Foxtrot, Mike, Papa, Sierra, MAYDAY GOÉLAND, Foxtrot, Delta, Echo, Tango, Voie d’eau",
      "MAYDAY RELAY (3 fois), À tous (3 fois), Ici GOÉLAND (3 fois), Foxtrot, Delta, Echo, Tango, MAYDAY MÉLUSINE, Foxtrot, Mike, Papa, Sierra, Voie d’eau",
      "MAYDAY (3 fois), À tous (3 fois), Ici MÉLUSINE (3 fois), Foxtrot, Mike, Papa, Sierra, RELAY GOÉLAND, Foxtrot, Delta, Echo, Tango, Voie d’eau",
      "MAYDAY RELAY (3 fois), À tous (3 fois), Ici MÉLUSINE (3 fois), Foxtrot, Mike, Papa, Sierra, REÇU MAYDAY GOÉLAND, Foxtrot, Delta, Echo, Tango, Voie d’eau",
    ],
    why: "Après « Ici », c’est celui qui parle : MÉLUSINE. Vient ensuite MAYDAY et le navire en détresse. « Reçu MAYDAY » accuse réception, il ne relaie pas.",
    p: 21, part: 2,
  },
  {
    q: "En anglais, comment MÉLUSINE relaie-t-elle la détresse de GOÉLAND ?",
    a: [
      "MAYDAY RELAY (3 fois), All stations (3 fois), This is MÉLUSINE (3 fois), Foxtrot, Mike, Papa, Sierra, MAYDAY GOÉLAND",
      "RELAY MAYDAY (3 fois), All stations (3 fois), This is MÉLUSINE (3 fois), Foxtrot, Mike, Papa, Sierra, MAYDAY GOÉLAND",
      "MAYDAY RELAY (3 fois), All stations (3 fois), This is MÉLUSINE (3 fois), Foxtrot, Mike, Papa, Sierra, RECEIVED MAYDAY GOÉLAND",
    ],
    why: "MAYDAY RELAY, dans cet ordre et identique dans les deux langues. « Received MAYDAY » est un accusé de réception.",
    p: 21, part: 2,
  },
  {
    q: "Le navire ARMOR accuse réception de la détresse du navire GOÉLAND. Que dit-il ?",
    a: [
      "MAYDAY, GOÉLAND, Foxtrot, Delta, Echo, Tango, Ici ARMOR, Foxtrot, Alfa, Romeo, Mike, REÇU MAYDAY",
      "MAYDAY, ARMOR, Foxtrot, Alfa, Romeo, Mike, Ici GOÉLAND, Foxtrot, Delta, Echo, Tango, REÇU MAYDAY",
      "MAYDAY RELAY (3 fois), GOÉLAND, Foxtrot, Delta, Echo, Tango, Ici ARMOR, Foxtrot, Alfa, Romeo, Mike",
      "MAYDAY, GOÉLAND, Foxtrot, Delta, Echo, Tango, Ici ARMOR, Foxtrot, Alfa, Romeo, Mike, SILENCE MAYDAY",
    ],
    why: "MAYDAY une seule fois, le navire en détresse, ICI, celui qui répond, REÇU MAYDAY. « Silence MAYDAY » est imposé par la station qui coordonne le sauvetage.",
    p: 21, part: 2,
  },
  {
    q: "En anglais, comment ARMOR accuse-t-il réception de la détresse de GOÉLAND ?",
    a: [
      "MAYDAY, GOÉLAND, Foxtrot, Delta, Echo, Tango, This is ARMOR, Foxtrot, Alfa, Romeo, Mike, RECEIVED MAYDAY",
      "MAYDAY, GOÉLAND, Foxtrot, Delta, Echo, Tango, This is ARMOR, Foxtrot, Alfa, Romeo, Mike, MAYDAY RELAY",
      "MAYDAY, ARMOR, Foxtrot, Alfa, Romeo, Mike, This is GOÉLAND, Foxtrot, Delta, Echo, Tango, RECEIVED MAYDAY",
    ],
    why: "« This is » introduit celui qui parle, ARMOR. REÇU MAYDAY se dit RECEIVED MAYDAY.",
    p: 21, part: 2,
  },
  {
    q: "Gouvernail cassé, le navire LIBERTÉ dérive au large, sans danger immédiat. Quel est son message ?",
    a: [
      "PAN PAN (3 fois), À tous (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, 10 milles Ouest Penmarc’h, Gouvernail cassé, Demandons remorquage, À vous",
      "MAYDAY (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, 10 milles Ouest Penmarc’h, Gouvernail cassé, Demandons remorquage, À vous",
      "SÉCURITÉ (3 fois), À tous (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, 10 milles Ouest Penmarc’h, Gouvernail cassé, Demandons remorquage, À vous",
      "PAN PAN (1 fois), À tous (1 fois), Ici LIBERTÉ (1 fois), Foxtrot, Victor, Uniform, Yankee, 10 milles Ouest Penmarc’h, Gouvernail cassé, Demandons remorquage, À vous",
    ],
    why: "Remorquage sans danger imminent : c’est l’urgence. PAN PAN ×3, À TOUS ×3, ICI, nom ×3, indicatif ×1.",
    p: 22, part: 2,
  },
  {
    q: "Un équipier de LIBERTÉ est malade et a besoin d’un avis médical. Quel est le message ?",
    a: [
      "PAN PAN (3 fois), À tous (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, position, Demandons consultation radiomédicale, À vous",
      "MAYDAY (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, position, Demandons consultation radiomédicale, À vous",
      "SÉCURITÉ (3 fois), À tous (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, position, Demandons consultation radiomédicale, À vous",
      "MEDICAL (3 fois), À tous (3 fois), Ici LIBERTÉ (3 fois), Foxtrot, Victor, Uniform, Yankee, position, Demandons consultation radiomédicale, À vous",
    ],
    why: "La consultation radiomédicale se demande par un message d’urgence : PAN PAN.",
    p: 23, part: 2,
  },
  {
    q: "Moteur en panne, le navire ZÉPHYR dérive sans danger immédiat. Quel est son message en anglais ?",
    a: [
      "PAN PAN (3 fois), All stations (3 fois), This is ZÉPHYR (3 fois), Foxtrot, Quebec, X-ray, Zulu, position, I have problems with engine, Require tow, Over",
      "MAYDAY (3 fois), All stations (3 fois), This is ZÉPHYR (3 fois), Foxtrot, Quebec, X-ray, Zulu, position, I have problems with engine, Require tow, Over",
      "URGENCY (3 fois), All stations (3 fois), This is ZÉPHYR (3 fois), Foxtrot, Quebec, X-ray, Zulu, position, I have problems with engine, Require tow, Over",
    ],
    why: "Require tow = demandons remorquage. Le signal d’urgence est PAN PAN dans toutes les langues ; « Urgency » n’est pas un signal parlé.",
    p: 22, part: 2,
  },
  {
    q: "Le navire MARSOUIN signale un conteneur à la dérive. Quel est son message ?",
    a: [
      "SÉCURITÉ (3 fois), À tous (3 fois), Ici MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Conteneur à la dérive, 3 milles Sud Belle-Île, Terminé",
      "PAN PAN (3 fois), À tous (3 fois), Ici MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Conteneur à la dérive, 3 milles Sud Belle-Île, Terminé",
      "SÉCURITÉ (3 fois), Ici À tous (3 fois), MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Conteneur à la dérive, 3 milles Sud Belle-Île, Terminé",
      "MAYDAY (3 fois), À tous (3 fois), Ici MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Conteneur à la dérive, 3 milles Sud Belle-Île, Terminé",
    ],
    why: "Danger pour la navigation des autres : SÉCURITÉ. À TOUS vient avant ICI, et ICI juste avant le nom de celui qui parle.",
    p: 23, part: 2,
  },
  {
    q: "MARSOUIN signale une bouée éteinte. Quel est son message en anglais ?",
    a: [
      "SÉCURITÉ (3 fois), All stations (3 fois), This is MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Unlit buoy, position, Out",
      "SAFETY (3 fois), All stations (3 fois), This is MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Unlit buoy, position, Out",
      "PAN PAN (3 fois), All stations (3 fois), This is MARSOUIN (3 fois), Foxtrot, India, November, Oscar, Unlit buoy, position, Out",
    ],
    why: "Le signal reste SÉCURITÉ, même en anglais : on ne dit jamais « Safety ». Unlit buoy = bouée éteinte, Out = Terminé.",
    p: 23, part: 2,
  },
  {
    q: "MARSOUIN signale au CROSS Corsen un phare éteint. Comment commence son message ?",
    a: [
      "SÉCURITÉ (3 fois), CROSS Corsen (3 fois), Ici MARSOUIN (3 fois), Foxtrot, India, November, Oscar",
      "PAN PAN (3 fois), CROSS Corsen (3 fois), Ici MARSOUIN (3 fois), Foxtrot, India, November, Oscar",
      "CROSS Corsen (3 fois), Ici MARSOUIN (3 fois), Foxtrot, India, November, Oscar, SÉCURITÉ (3 fois)",
      "SÉCURITÉ (3 fois), MARSOUIN (3 fois), Ici CROSS Corsen (3 fois), Foxtrot, India, November, Oscar",
    ],
    why: "Un phare éteint est un danger pour la navigation : SÉCURITÉ, toujours en premier. Le nom de la station appelée prend la place de « À tous ».",
    p: 23, part: 2,
  },
  {
    q: "Le navire CORALINE a déclenché par erreur une alerte de détresse ASN. Que dit-il sur la voie 16 ?",
    a: [
      "À tous (3 fois), Ici CORALINE (3 fois), Foxtrot, Charlie, Lima, November, MMSI, Veuillez annuler mon alerte de détresse du 12 mai, 14 h 05 UTC",
      "MAYDAY (3 fois), Ici CORALINE (3 fois), Foxtrot, Charlie, Lima, November, MMSI, Veuillez annuler mon alerte de détresse du 12 mai, 14 h 05 UTC",
      "À tous (3 fois), Ici CORALINE (3 fois), Foxtrot, Charlie, Lima, November, MMSI, SILENCE FINI",
      "À tous (3 fois), Ici CORALINE (3 fois), Foxtrot, Charlie, Lima, November, MMSI, Veuillez annuler mon alerte de détresse du 12 mai, 14 h 05 heure locale",
    ],
    why: "L’annulation commence par À TOUS, sans MAYDAY, et donne la date et l’heure UTC de l’alerte.",
    p: 37, part: 3,
  },
  {
    q: "Le navire ALIZÉ veut joindre le navire MARIE, sans rendez-vous. Que dit-il sur la voie 16 ?",
    a: [
      "MARIE, MARIE, Ici ALIZÉ, ALIZÉ, Me recevez-vous ? À vous",
      "ALIZÉ, ALIZÉ, Ici MARIE, MARIE, Me recevez-vous ? À vous",
      "PAN PAN (3 fois), MARIE, MARIE, Ici ALIZÉ, ALIZÉ, Me recevez-vous ? À vous",
      "MARIE, MARIE, Ici ALIZÉ, ALIZÉ, Me recevez-vous ? Terminé",
    ],
    why: "Le navire appelé d’abord, puis ICI et celui qui appelle. On attend une réponse : « À vous ». Un appel de routine n’a pas de signal.",
    p: 24, part: 2,
  },
  {
    q: "MARIE répond à ALIZÉ sur la voie 16 pour une conversation de routine. Que dit-elle ?",
    a: [
      "ALIZÉ, Ici MARIE, Dégagez voie 72, À vous",
      "ALIZÉ, Ici MARIE, Dégagez voie 70, À vous",
      "ALIZÉ, Ici MARIE, Restez voie 16, À vous",
      "ALIZÉ, Ici MARIE, Dégagez voie 75, À vous",
    ],
    why: "Entre navires : 6, 8, 72 ou 77. La 70 est réservée à l’ASN, la 75 est une voie de garde, et la 16 doit rester libre.",
    p: 24, part: 2,
  },
  {
    q: "Quelle épellation du nom BRETAGNE est correcte ?",
    a: [
      "Bravo Romeo Echo Tango Alfa Golf November Echo",
      "Bravo Romeo Europa Tango Alfa Golf November Europa",
      "Bravo Romeo Echo Tango Alfa Gamma November Echo",
      "Bravo Rodeo Echo Tango Alfa Golf Niagara Echo",
    ],
    why: "Les intrus : Europa (Echo), Gamma (Golf), Rodeo (Romeo) et Niagara (November).",
    p: 17, part: 1,
  },
  {
    q: "Quelle épellation du nom HORIZON est correcte ?",
    a: [
      "Hotel Oscar Romeo India Zulu Oscar November",
      "Hotel Oscar Romeo Indigo Zulu Oscar November",
      "Hotel Oscar Romeo India Zebra Oscar November",
      "Havana Oscar Romeo India Zulu Oscar November",
    ],
    why: "Les intrus : Indigo (India), Zebra (Zulu) et Havana (Hotel).",
    p: 17, part: 1,
  },
  {
    q: "Quelle épellation du nom JUPITER est correcte ?",
    a: [
      "Juliett Uniform Papa India Tango Echo Romeo",
      "Juliett Union Papa India Tango Echo Romeo",
      "Juliett Uniform Papa India Tempo Echo Romeo",
      "Jupiter Uniform Papa India Tango Echo Romeo",
    ],
    why: "Les intrus : Union (Uniform), Tempo (Tango) et Jupiter (Juliett).",
    p: 17, part: 1,
  },
  {
    q: "Quelle épellation du nom SYLVIA est correcte ?",
    a: [
      "Sierra Yankee Lima Victor India Alfa",
      "Sierra Yankee Lima Victoria India Alfa",
      "Siesta Yankee Lima Victor India Alfa",
      "Sierra Yoga Lima Victor India Alfa",
    ],
    why: "Les intrus : Victoria (Victor), Siesta (Sierra) et Yoga (Yankee).",
    p: 17, part: 1,
  },
  {
    q: "Quelle épellation du nom QUICKDOW est correcte ?",
    a: [
      "Quebec Uniform India Charlie Kilo Delta Oscar Whiskey",
      "Quebec Uniform India Charlie Kilo Delta Oscar Winston",
      "Quebec Uniform India Chicago Kilo Delta Oscar Whiskey",
      "Quebec Uniform India Charlie Karaté Delta Oscar Whiskey",
    ],
    why: "Les intrus : Winston (Whiskey), Chicago (Charlie) et Karaté (Kilo).",
    p: 17, part: 1,
  },
];
