const WHATSAPP_NUMBER = "393518356180";

const CALENDAR_DAYS = [
  {
    day: 5,
    title: "L'inizio della nostra magia",
    photo: "foto/giorno5.jpeg",
    story: `Buon 5 dicembre, amore mio.

Se stai leggendo queste righe significa che il nostro piccolo conto alla rovescia verso il Natale è ufficialmente iniziato. Ho voluto creare questo posto segreto, lontano da tutto il resto, solo per te: venti caselle, una per ogni giorno fino alla Vigilia, per ricordarti quanto sei diventata fondamentale nella mia vita.

Guardo questa nostra foto e penso a quanto sia stato naturale stringerti tra le mie braccia e sentire che, ovunque siamo, il mio posto preferito resta sempre accanto a te. Preparati, Cate: nei prossimi giorni ci saranno ricordi che porto nel cuore, piccoli segreti, sfide per metterti alla prova e qualche sorpresa speciale. Questo è solo il primo passo.`
  },
  {
    day: 6,
    title: "Dove tutto ha preso davvero vita",
    story: `Ci sono luoghi che all'apparenza sembrano uguali a tanti altri, ma che da un preciso istante in poi smettono di essere semplici posti e diventano parte della tua storia.

Prima di sbloccare la prima sorpresa di questo calendario, voglio vedere se la tua memoria è infallibile quanto la mia quando si tratta di noi due...`,
    quiz: {
      question: "Dove ci siamo dati il nostro primo, indimenticabile bacio?",
      options: [
        "Su una panchina di fronte al Castello Sforzesco",
        "Fuori dalla discoteca a fine serata",
        "Davanti al Duomo sotto la pioggia"
      ],
      correctIndex: 0,
      wrongMessage: "Mmh, riprova amore! Pensa a quel momento magico davanti a un castello...",
      successMessage: "Esatto! Su quella panchina di fronte al Castello Sforzesco il tempo si è fermato. Ecco il tuo primo regalo!"
    },
    coupon: {
      title: "Colazione a Letto da Regina",
      description: "Valido per una mattina a tua scelta: non dovrai alzare un dito, penserò io a portarti cornetto caldo, caffè e tutto quello che desideri direttamente sotto le coperte.",
      whatsappText: "Amore mio! Ho indovinato il quiz del 6 dicembre e riscatto il mio buono per la Colazione a Letto da Regina!"
    }
  },
  {
    day: 7,
    title: "Apri questa lettera quando...",
    story: `Oggi non c'è una foto e non c'è un quiz, ma c'è una promessa scritta che voglio che tu tenga sempre con te, soprattutto nelle giornate in cui ti senti stanca, pensierosa o semplicemente hai bisogno di sentirmi vicino.

Voglio che tu sappia che, qualunque cosa succeda là fuori, io sono dalla tua parte. Nei tuoi giorni migliori per festeggiare con te, e in quelli più complicati per stringerti la mano ancora più forte e ricordarti quanto vali. A volte basta un tuo messaggio o il suono della tua voce per rimettere in ordine tutta la mia giornata. Non dimenticarlo mai, Cate: sei la parte più bella del mio presente.`
  },
  {
    day: 8,
    title: "Quella sera a cena con te",
    photo: "foto/giorno8.jpeg",
    story: `Ho scelto questa foto perché racconta perfettamente una delle cose che amo di più di noi: la semplicità con cui anche una cena normale diventa una serata indimenticabile.

Ti guardavo dall'altra parte del tavolo, con quel sorriso dolce e gli occhi che brillavano sotto le luci della strada, e pensavo a quanto fossi bellissima. Tu forse eri concentrata sul tuo piatto, ma io in quel momento stavo semplicemente ringraziando di averti lì davanti a me, tutta per me.`
  },
  {
    day: 9,
    title: "I dettagli che mi fanno innamorare",
    story: `Se dovessi spiegare a qualcuno perché sono così perso di te, non partirei dalle grandi cose. Partirei dai dettagli che noto ogni giorno quando siamo insieme.

Amo il modo in cui ti illumini quando parli di qualcosa che ti appassiona, la dolcezza con cui cerchi la mia mano anche senza pensarci, e quella tua capacità unica di farmi sentire a casa in pochi secondi. Ogni giorno scopro una sfumatura nuova di te, e ogni volta finisco per innamorarmi un po' di più.`
  },
  {
    day: 10,
    title: "Una questione di gusto (e d'amore)",
    story: `Si dice che si prenda per la gola, e con me hai decisamente trovato la formula segreta. Ci sono sapori che ormai associo automaticamente a te e alle nostre serate insieme.

Vediamo se indovini qual è il piatto che mi fa perdere la testa ogni volta che lo prepari tu...`,
    quiz: {
      question: "Qual è il mio piatto preferito in assoluto quando siamo insieme?",
      options: [
        "Il risotto alla milanese",
        "La tua pasta con pancetta e zucchine",
        "La pizza con patatine e würstel"
      ],
      correctIndex: 1,
      wrongMessage: "Quasi, ma c'è un piatto cucinato da te che batte tutti!",
      successMessage: "Bravissima! La tua pasta con pancetta e zucchine è imbattibile. Hai sbloccato il secondo coupon!"
    },
    coupon: {
      title: "Cena Romantica a Tua Scelta",
      description: "Che sia nel tuo ristorante preferito o una serata speciale preparata interamente da me a lume di candela, decidi tu ogni singolo dettaglio!",
      whatsappText: "Amore! Ho superato il quiz del 10 dicembre e riscatto il mio buono per una Cena Romantica!"
    }
  },
  {
    day: 11,
    title: "Noi due senza filtri",
    photo: "foto/giorno11.jpeg",
    story: `Tra tutte le foto serie e romantiche che abbiamo, questa in ascensore resta una delle mie preferite in assoluto.

Perché l'amore vero non è fatto solo di frasi perfette, ma soprattutto della libertà di fare gli scemi insieme, di ridere fino alle lacrime per una linguaccia allo specchio e di sentirsi completamente se stessi senza dover mai fingere. Con te ogni momento, anche un viaggio di dieci secondi in ascensore, diventa un ricordo da conservare.`
  },
  {
    day: 12,
    title: "Una piccola missione segreta per te",
    story: `Siamo arrivati esattamente a metà del nostro viaggio verso il Natale, e oggi voglio rompere gli schemi con una piccola sfida in tempo reale.

Appena finisci di leggere questo messaggio, prendi il telefono e mandami una foto di quello che stai facendo in questo preciso istante (o un vocale di dieci secondi per dirmi cosa stai pensando). Il premio? Un bacio lunghissimo extra appena ci vediamo — e non sono ammessi ritardi!`
  },
  {
    day: 13,
    title: "La data che ha cambiato tutto",
    story: `Ci sono giorni sul calendario che sembrano normali finché non diventano l'inizio di una storia bellissima. Da quel momento in poi, ogni mese ha avuto un sapore completamente diverso.

Mettiamo alla prova la tua memoria sulla data in cui è iniziato ufficialmente il nostro "noi"...`,
    quiz: {
      question: "In che giorno è iniziata ufficialmente la nostra storia?",
      options: [
        "14 maggio 2026",
        "24 giugno 2026",
        "10 luglio 2026"
      ],
      correctIndex: 1,
      wrongMessage: "Noo amore, ripensaci bene! Era giugno...",
      successMessage: "24 giugno 2026! Una data incisa nel cuore. Ecco il tuo meritato premio relax!"
    },
    coupon: {
      title: "Serata Film + Massaggio Illimitato",
      description: "Scegli tu il film, i pop-corn li porto io e per tutta la serata avrai diritto a un massaggio rilassante senza limiti di tempo.",
      whatsappText: "Amore mio! Ho indovinato la nostra data (24 giugno!) e riscatto il buono Serata Film + Massaggio!"
    }
  },
  {
    day: 14,
    title: "Prima del primo bacio",
    photo: "foto/giorno14.jpeg",
    story: `Guarda bene questa foto, Cate. Eravamo in discoteca insieme, parlavamo vicinissimi in mezzo alla musica e alla gente, eppure dentro di me c'era un silenzio pieno di batticuore.

In quel preciso istante non avevamo ancora avuto il coraggio di darci il nostro primo bacio, ma la tensione dolce tra di noi si sentiva nell'aria. Ti guardavo sorridere mentre mi parlavi e pensavo solo: "Non voglio più andarmene da qui". Se solo avessimo saputo tutto quello che sarebbe nato da quegli sguardi...`
  },
  {
    day: 15,
    title: "Caccia al tesoro nella vita reale",
    story: `Oggi il calendario esce dallo schermo del telefono e arriva direttamente nella realtà.

Ho nascosto un piccolo pensiero dolce per te (un cioccolatino o un bigliettino scritto a mano) in un posto dove passi spesso senza farci troppo caso — controlla bene nella tasca del tuo cappotto, nella borsa o vicino al tuo cuscino la prossima volta che ci vediamo! A volte le sorprese più belle sono quelle che non ti aspetti.`
  },
  {
    day: 16,
    title: "Il tuo superpotere segreto",
    story: `Ogni persona ha un lato del carattere che la rende irresistibile agli occhi di chi la ama. Tu ne hai tantissimi, ma ce n'è uno in particolare che riesce a disarmarmi ogni singola volta, anche quando provo a fare il serio.

Indovina cos'è che mi fa impazzire più di tutto di te...`,
    quiz: {
      question: "Qual è la cosa che mi fa impazzire di più del tuo carattere?",
      options: [
        "Quando fai finta di essere arrabbiata per cinque secondi",
        "Quando diventi super cute e inizi a baciarmi senza fermarti",
        "Quando ti addormenti ovunque"
      ],
      correctIndex: 1,
      wrongMessage: "Anche quello è vero, ma c'è una cosa che mi scioglie completamente!",
      successMessage: "Sì! Quando diventi super cute e inizi a baciarmi senza fermarti non capisco più niente. Hai vinto il Buono Jolly!"
    },
    coupon: {
      title: "Buono Jolly Tuttofare",
      description: "Valido una volta per qualsiasi cosa: saltare una commissione noiosa, farti perdonare un piccolo ritardo o ottenere un favore immediato senza domande!",
      whatsappText: "Amore! Ho sbloccato il Buono Jolly del 16 dicembre... tieniti pronto!"
    }
  },
  {
    day: 17,
    title: "Il nostro sogno sotto le luci di Parigi",
    photo: "foto/giorno17.jpg",
    story: `Chiudi gli occhi per un secondo e immaginaci lì, mano nella mano, con la Torre Eiffel illuminata davanti a noi e l'aria frizzante della sera.

Parigi è il nostro grande sogno nel cassetto, e voglio che questa casella sia una promessa scritta nero su bianco: prima o poi prenderemo quell'aereo, cammineremo lungo la Senna e trasformeremo questa foto in un nostro selfie reale. Perché con te ogni posto del mondo diventa ancora più magico.`
  },
  {
    day: 18,
    title: "L'unico desiderio che conta",
    story: `Manca meno di una settimana a Natale, e intorno a noi tutti corrono a cercare regali, pacchetti e liste dei desideri.

La verità, però, è che mentre tutti cercano qualcosa da mettere sotto l'albero, io sento di aver già ricevuto il regalo più grande mesi fa. Se potessi esprimere un solo desiderio per questo Natale e per tutti quelli che verranno, chiederei soltanto di continuare a svegliarmi sapendo che ci sei tu nella mia vita.`
  },
  {
    day: 19,
    title: "Chi ha ceduto per primo?",
    story: `C'è sempre un momento preciso in cui due parole smettono di restare chiuse dentro e chiedono di uscire ad alta voce: "Ti amo".

Vediamo se ti ricordi chi tra noi due ha avuto il coraggio di dirlo per primo...`,
    quiz: {
      question: "Chi dei due ha ceduto per primo e ha detto 'Ti amo'?",
      options: [
        "Io (il tuo ragazzo!)",
        "Tu (Cate!)",
        "L'abbiamo detto esattamente nello stesso secondo"
      ],
      correctIndex: 0,
      wrongMessage: "Eh no, ammettilo che ho fatto io il primo passo!",
      successMessage: "Esatto, l'ho detto prima io — ed è stata la cosa più vera che abbia mai detto. Ecco un dolce premio per te!"
    },
    coupon: {
      title: "Aperitivo o Dolcetto Offerti",
      description: "Valido per un aperitivo speciale o una pausa dolce nel tuo locale preferito, tutto rigorosamente offerto da me.",
      whatsappText: "Amore! Ho indovinato il quiz del 19 dicembre e riscatto il buono per Aperitivo / Dolcetto offerto!"
    }
  },
  {
    day: 20,
    title: "Noi due a Londra",
    photo: "foto/giorno20.jpeg",
    story: `Dopo aver sognato Parigi qualche giorno fa, oggi torno a uno dei ricordi più belli che abbiamo già vissuto insieme: noi due a Londra, sul ponte di Westminster con il Big Ben alle nostre spalle.

Guardo questa foto e rivedo tutta la felicità di quei giorni. Essere lì con te, perderci tra le strade della città e scattare foto insieme mi ha fatto capire che non importa la meta: sei tu la mia avventura preferita.`
  },
  {
    day: 21,
    title: "Nella notte più lunga dell'anno",
    story: `Oggi è il 21 dicembre, il solstizio d'inverno: la notte più lunga dell'anno, quella da cui pian piano ricomincia a crescere la luce.

Mi piace pensare a tutto quello che abbiamo costruito in questo 2026: dal primo sguardo in discoteca, al bacio davanti al Castello Sforzesco, fino al nostro 24 giugno e ai viaggi insieme. Ogni giorno passato con te ha portato nuova luce nella mia vita. Grazie per essere la mia complice, la mia migliore amica e l'amore più bello che potessi desiderare.`
  },
  {
    day: 22,
    title: "Verso il gran finale...",
    story: `Mancano ormai pochissimi giorni a Natale e l'attesa inizia a farsi sentire davvero. Prima di darti il primo indizio segreto sul regalo che troverai sotto l'albero, voglio farti un'ultima domanda sui nostri ricordi più belli...`,
    quiz: {
      question: "Qual è il mio ricordo preferito dell'estate appena passata?",
      options: [
        "Le serate a mangiare pizza e risotto",
        "Il nostro primo viaggio insieme da soli a Londra",
        "I pomeriggi al parco a chiacchierare"
      ],
      correctIndex: 1,
      wrongMessage: "Bello anche quello, ma c'è un viaggio che porto nel cuore sopra ogni cosa!",
      successMessage: "Esatto! Il nostro primo viaggio insieme da soli a Londra resta indimenticabile. Ecco il primo indizio sul tuo regalo di Natale!"
    },
    coupon: {
      title: "Indizio Regalo di Natale #1",
      description: "INDIZIO SEGRETO: È qualcosa che ti farà pensare a noi due ogni volta che lo guarderai o lo userai, e nasce da un dettaglio che avevo notato tempo fa... Scrivimi su WhatsApp per confermare che hai letto l'indizio!",
      whatsappText: "Amore! Ho sbloccato il Primo Indizio del regalo di Natale... ora sono curiosissima!"
    }
  },
  {
    day: 23,
    title: "La mia dormigliona preferita",
    photo: "foto/giorno23.jpeg",
    story: `Manca solo un giorno alla Vigilia, e oggi voglio dedicare questa casella a uno dei miei momenti preferiti in assoluto di quando stiamo insieme.

Guarda quanto sei tenera in questa foto: sei la mia dormigliona preferita, e non hai idea di quanto mi piaccia farti addormentare piano piano con i miei bacini, vedendoti rilassare tra le mie braccia finché non crolli dal sonno.

SECONDO INDIZIO SUL REGALO DI NATALE: Non è qualcosa che si mangia, ma è qualcosa che porterai con te nei nostri prossimi momenti speciali... Domani scoprirai tutto!`
  },
  {
    day: 24,
    title: "Buon Natale, amore mio! 🎄❤️",
    photo: "foto/giorno24.jpeg",
    story: `Siamo arrivati al 24 dicembre, l'ultima casella di questo nostro calendario dell'avvento.

Spero che in questi venti giorni ogni singola apertura ti abbia strappato un sorriso, fatto battere un po' più forte il cuore e ricordato quanto sei importante per me. Guardaci in questa foto in versione natalizia: tra risate, viaggi, pasta pancetta e zucchine, baci infiniti e sogni ancora da realizzare, non potrei chiedere compagnia migliore per questo Natale e per tutta la vita.

Auguri di Buon Natale, Cate. Ti amo da impazzire!`,
    coupon: {
      title: "Coupon Supremo di Natale: Un Desiderio Senza Limiti",
      description: "Il regalo finale del calendario: vale per un desiderio interamente a tua scelta (una giornata speciale, una gita fuori porta, una coccola extra o qualsiasi cosa ti venga in mente). Comandante per un giorno!",
      whatsappText: "Buon Natale amore mio!! Ho aperto l'ultima casella del 24 dicembre e riscatto il mio Coupon Supremo di Natale!"
    }
  }
];