(() => {
  'use strict';

  const STORAGE_KEY = 'uno_pokemon_companion_v1';

  /* ==========================================================================
     1. CATÁLOGO DE CARTAS Y DATOS POKÉDEX (Mattel GTH24-4D70-G1)
     ========================================================================== */
  const CARD_CATALOG = [
    {
      id: 'back',
      files: ['fondo (UNO EpEc).png', 'Fondo.png'],
      category: 'back',
      points: null,
      symbol: 'UNO',
      colorClass: 'color-back',
      pokedex: '#0025',
      name: { es: 'Reverso Espada y Escudo', en: 'Sword & Shield Back' },
      type: { es: 'Reverso oficial', en: 'Official Card Back' },
      rule: {
        es: 'Diseño oficial del reverso de la baraja Pokémon Espada y Escudo (Asia / Mattel GTH24-4D70-G1).',
        en: 'Official card back design for Pokémon Sword & Shield UNO (Asia / Mattel GTH24-4D70-G1).'
      },
      startRule: {
        es: 'No aplica en juego.',
        en: 'Not played face up.'
      },
      trivia: {
        es: 'Diseño inspirado en las versiones Pokémon Espada y Escudo (Galar) con Pikachu en la esquina inferior.',
        en: 'Design inspired by Pokémon Sword & Shield (Galar) featuring Pikachu in the bottom corner.'
      }
    },
    {
      id: '0',
      files: ['Picachu.png', '0 amarillo (UNO EpEc).png'],
      category: 'number',
      points: 0,
      symbol: '0',
      colorClass: 'color-yellow',
      pokedex: '#0025',
      name: { es: 'Pikachu (0)', en: 'Pikachu (0)' },
      type: { es: 'Eléctrico · Numérica', en: 'Electric · Number' },
      rule: {
        es: 'Carta numérica de valor 0. Se juega coincidiendo en color o número con la carta superior del descarte.',
        en: 'Number card worth 0 points. Match by color or number with the top discard card.'
      },
      startRule: {
        es: 'Si sale al inicio, el jugador a la izquierda del repartidor juega normalmente.',
        en: 'If flipped to start, the player to the dealer’s left takes a normal first turn.'
      },
      trivia: {
        es: 'Único número con solo 1 copia por color (4 en total). Mascota oficial de la franquicia.',
        en: 'The only number with just 1 copy per color (4 total in the deck). Official franchise mascot.'
      }
    },
    {
      id: '1',
      files: ['Grookey.png', '1 azul (UNO EpEc).png'],
      category: 'number',
      points: 1,
      symbol: '1',
      colorClass: 'color-blue',
      pokedex: '#0810',
      name: { es: 'Grookey (1)', en: 'Grookey (1)' },
      type: { es: 'Planta · Numérica', en: 'Grass · Number' },
      rule: {
        es: 'Carta numérica de valor 1. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 1 point. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Inicial de tipo Planta de la región de Galar (8.ª generación).',
        en: 'Grass-type starter Pokémon from the Galar region (Generation VIII).'
      }
    },
    {
      id: '2',
      files: ['Scorbunny.png', '2 rojo (UNO EpEc).png'],
      category: 'number',
      points: 2,
      symbol: '2',
      colorClass: 'color-red',
      pokedex: '#0813',
      name: { es: 'Scorbunny (2)', en: 'Scorbunny (2)' },
      type: { es: 'Fuego · Numérica', en: 'Fire · Number' },
      rule: {
        es: 'Carta numérica de valor 2. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 2 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Inicial de tipo Fuego de Galar; siempre corre lleno de energía.',
        en: 'Fire-type starter of Galar; always dashing around full of energy.'
      }
    },
    {
      id: '3',
      files: ['Sobble.png', '3 azul (UNO EpEc).png'],
      category: 'number',
      points: 3,
      symbol: '3',
      colorClass: 'color-blue',
      pokedex: '#0816',
      name: { es: 'Sobble (3)', en: 'Sobble (3)' },
      type: { es: 'Agua · Numérica', en: 'Water · Number' },
      rule: {
        es: 'Carta numérica de valor 3. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 3 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Inicial de tipo Agua de Galar; se camufla al entrar en contacto con el agua.',
        en: 'Water-type starter of Galar; camouflages itself when touching water.'
      }
    },
    {
      id: '4',
      files: ['Charizard.png', '4 rojo (UNO EpEc).png'],
      category: 'number',
      points: 4,
      symbol: '4',
      colorClass: 'color-red',
      pokedex: '#0006',
      name: { es: 'Charizard (4)', en: 'Charizard (4)' },
      type: { es: 'Fuego / Volador · Numérica', en: 'Fire / Flying · Number' },
      rule: {
        es: 'Carta numérica de valor 4. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 4 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Pokémon Llama de Kanto y compañero insignia del Campeón Lionel en Galar.',
        en: 'Flame Pokémon from Kanto and the signature partner of Champion Leon in Galar.'
      }
    },
    {
      id: '5',
      files: ['Blastoise.png', '5 azul (UNO EpEc).png'],
      category: 'number',
      points: 5,
      symbol: '5',
      colorClass: 'color-blue',
      pokedex: '#0009',
      name: { es: 'Blastoise (5)', en: 'Blastoise (5)' },
      type: { es: 'Agua · Numérica', en: 'Water · Number' },
      rule: {
        es: 'Carta numérica de valor 5. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 5 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Pokémon Armazón de Kanto; sus cañones disparan agua a gran presión.',
        en: 'Shellfish Pokémon from Kanto; its pressurized water cannons pack massive force.'
      }
    },
    {
      id: '6',
      files: ['Venusaur.png', '6 verde (UNO EpEc).png'],
      category: 'number',
      points: 6,
      symbol: '6',
      colorClass: 'color-green',
      pokedex: '#0003',
      name: { es: 'Venusaur (6)', en: 'Venusaur (6)' },
      type: { es: 'Planta / Veneno · Numérica', en: 'Grass / Poison · Number' },
      rule: {
        es: 'Carta numérica de valor 6. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 6 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Pokémon Semilla de Kanto; completa el trío clásico de iniciales junto a 4 y 5.',
        en: 'Seed Pokémon from Kanto; completes the classic Kanto final trio with 4 and 5.'
      }
    },
    {
      id: '7',
      files: ['Zacian.png', '7 azul (UNO EpEc).png'],
      category: 'number',
      points: 7,
      symbol: '7',
      colorClass: 'color-blue',
      pokedex: '#0888',
      name: { es: 'Zacian (7)', en: 'Zacian (7)' },
      type: { es: 'Hada / Acero · Numérica', en: 'Fairy / Steel · Number' },
      rule: {
        es: 'Carta numérica de valor 7. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 7 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Pokémon legendario portada de Pokémon Espada, conocido como el héroe de la espada.',
        en: 'Box-art Legendary Pokémon of Pokémon Sword, known as the hero of the sword.'
      }
    },
    {
      id: '8',
      files: ['Zamazenta.png', '8 rojo (UNO EpEc).png'],
      category: 'number',
      points: 8,
      symbol: '8',
      colorClass: 'color-red',
      pokedex: '#0889',
      name: { es: 'Zamazenta (8)', en: 'Zamazenta (8)' },
      type: { es: 'Lucha / Acero · Numérica', en: 'Fighting / Steel · Number' },
      rule: {
        es: 'Carta numérica de valor 8. Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Number card worth 8 points. Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'Pokémon legendario portada de Pokémon Escudo, portador del escudo impenetrable.',
        en: 'Box-art Legendary Pokémon of Pokémon Shield, bearer of the impenetrable shield.'
      }
    },
    {
      id: '9',
      files: ['Mewtwo.png', '9 verde (UNO EpEc).png'],
      category: 'number',
      points: 9,
      symbol: '9',
      colorClass: 'color-green',
      pokedex: '#0150',
      name: { es: 'Mewtwo (9)', en: 'Mewtwo (9)' },
      type: { es: 'Psíquico · Numérica', en: 'Psychic · Number' },
      rule: {
        es: 'Carta numérica de mayor valor (9 pts). Coincide en color o número (2 copias por color, 8 en total).',
        en: 'Highest-value number card (9 pts). Match by color or number (2 copies per color, 8 total).'
      },
      startRule: {
        es: 'Sin efecto especial al inicio.',
        en: 'No special start-of-game effect.'
      },
      trivia: {
        es: 'La carta numérica de mayor valor (9 pts), protagonizada por el legendario Psíquico de Kanto.',
        en: 'The highest-scoring number card (9 pts), starring Kanto’s Psychic Legendary.'
      }
    },
    {
      id: 'skip',
      files: ['Unown.png', 'bloqueo amarillo (UNO EpEc).png'],
      category: 'action',
      points: 20,
      symbol: '⊘',
      colorClass: 'color-yellow',
      pokedex: '#0201',
      name: { es: 'Unown (Bloqueo)', en: 'Unown (Skip)' },
      type: { es: 'Psíquico · Acción (20 pts)', en: 'Psychic · Action (20 pts)' },
      rule: {
        es: 'El siguiente jugador en el orden de juego pierde su turno. Solo se juega sobre el mismo color u otro Bloqueo.',
        en: 'The next player in turn order loses their turn. Play on matching color or another Skip card.'
      },
      startRule: {
        es: 'Si sale al inicio de la partida: el jugador a la izquierda del repartidor pierde su turno; inicia el siguiente.',
        en: 'If flipped to start: the player to the dealer’s left is skipped; the next player goes first.'
      },
      trivia: {
        es: 'En la ilustración de la carta, los Unown forman literalmente la palabra "STOP".',
        en: 'In the card artwork, the Unown literally spell out the word "STOP".'
      }
    },
    {
      id: 'draw2',
      files: ['Victini.png', '+2 rojo (UNO EpEc).png'],
      category: 'action',
      points: 20,
      symbol: '+2',
      colorClass: 'color-red',
      pokedex: '#0494',
      name: { es: 'Victini (+2)', en: 'Victini (Draw Two)' },
      type: { es: 'Psíquico / Fuego · Acción (20 pts)', en: 'Psychic / Fire · Action (20 pts)' },
      rule: {
        es: 'El siguiente jugador roba 2 cartas del mazo y pierde su turno. Si es la última carta jugada para ganar, el siguiente jugador igual debe robar las 2 cartas antes de contar puntos.',
        en: 'The next player draws 2 cards and loses their turn. If played as the winning last card, the next player must still draw 2 before scoring.'
      },
      startRule: {
        es: 'Si sale al inicio de la partida: el jugador a la izquierda del repartidor roba 2 cartas y pierde su turno.',
        en: 'If flipped to start: the player to the dealer’s left draws 2 cards and loses their turn.'
      },
      trivia: {
        es: 'Pokémon singular de Teselia (Unova) que simboliza la victoria y genera energía infinita.',
        en: 'Mythical Pokémon from Unova that symbolizes victory and generates infinite energy.'
      }
    },
    {
      id: 'reverse',
      files: ['Meltan.png', 'Reversa amarillo (UNO EpEc).png'],
      category: 'action',
      points: 20,
      symbol: '⇄',
      colorClass: 'color-yellow',
      pokedex: '#0808',
      name: { es: 'Meltan (Reversa)', en: 'Meltan (Reverse)' },
      type: { es: 'Acero · Acción (20 pts)', en: 'Steel · Action (20 pts)' },
      rule: {
        es: 'Invierte el sentido del juego (izquierda ↔ derecha). En partidas de 2 jugadores actúa exactamente como un Bloqueo (vuelves a jugar tú).',
        en: 'Reverses direction of play (left ↔ right). In 2-player games, it acts like a Skip (you play again immediately).'
      },
      startRule: {
        es: 'Si sale al inicio de la partida: el repartidor juega primero y el sentido continúa hacia su derecha.',
        en: 'If flipped to start: the dealer goes first and play continues to the dealer’s right.'
      },
      trivia: {
        es: 'Pokémon singular de tipo Acero cuyo cuerpo está compuesto de metal líquido.',
        en: 'Mythical Steel-type Pokémon whose body is made of liquid metal.'
      }
    },
    {
      id: 'wild',
      files: ['Ditto.png', 'comodín (UNO EpEc).png'],
      category: 'wild',
      points: 50,
      symbol: '★',
      colorClass: 'color-wild',
      pokedex: '#0132',
      name: { es: 'Ditto (Comodín)', en: 'Ditto (Wild)' },
      type: { es: 'Normal · Comodín (50 pts)', en: 'Normal · Wild (50 pts)' },
      rule: {
        es: 'Se puede jugar sobre cualquier carta. Quien la juega elige el color en juego (puede elegir el mismo color actual). Puede jugarse incluso si tienes otras cartas jugables.',
        en: 'Playable on any card. The player declares the active color (including the current one). May be played even if holding playable cards.'
      },
      startRule: {
        es: 'Si sale al inicio de la partida: el jugador a la izquierda del repartidor elige el color inicial.',
        en: 'If flipped to start: the player to the dealer’s left chooses the starting color.'
      },
      trivia: {
        es: 'Su capacidad de transformarse en cualquier Pokémon representa el cambio a cualquier color.',
        en: 'Its ability to transform into any Pokémon represents shifting to any color.'
      }
    },
    {
      id: 'wild4',
      files: ['Eeveeluciones.png', '+4 (UNO EpEc).png'],
      category: 'wild',
      points: 50,
      symbol: '+4',
      colorClass: 'color-wild',
      pokedex: '#0133',
      name: { es: 'Eeveeluciones (+4)', en: 'Eeveelutions (Wild +4)' },
      type: { es: 'Evoluciones · Comodín (50 pts)', en: 'Evolutions · Wild (50 pts)' },
      rule: {
        es: 'Cambia el color y el siguiente jugador roba 4 cartas y pierde su turno. RESTRICCIÓN: solo puedes jugarlo si NO tienes cartas del mismo COLOR que el descarte (sí puedes si coincide en número o símbolo). Si el afectado desafía: Culpable (tenía el color) → quien lanzó +4 roba 4; Inocente (no tenía el color) → quien desafió roba 4 + 2 de penalización (6 total).',
        en: 'Changes color; next player draws 4 cards and skips their turn. RESTRICTION: may only be played if you hold NO cards matching the discard COLOR (matching number/symbol is allowed). If challenged: Guilty (held color) → player draws 4; Innocent → challenger draws 4 + 2 penalty (6 total).'
      },
      startRule: {
        es: 'Si sale al inicio de la partida: se devuelve al mazo, se baraja y se voltea una nueva carta.',
        en: 'If flipped to start: return it to the deck, shuffle, and flip a new starting card.'
      },
      trivia: {
        es: 'Muestra a Eevee y sus evoluciones elementales representando los 4 colores de la baraja.',
        en: 'Features Eevee and its elemental evolutions representing the 4 deck colors.'
      }
    },
    {
      id: 'snorlax',
      files: ['Snorlax.png', 'Snorlax (UNO EpEc).png'],
      category: 'wild',
      points: 50,
      symbol: 'Zzz',
      colorClass: 'color-wild',
      pokedex: '#0143',
      name: { es: 'Snorlax (Tráfico)', en: 'Snorlax (Traffic)' },
      type: { es: 'Normal · Comodín Exclusivo (50 pts)', en: 'Normal · Exclusive Wild (50 pts)' },
      rule: {
        es: 'Snorlax — Bloqueo de Tráfico\nSe puede jugar sobre cualquier carta.\nElige un color: Quien baja a Snorlax anuncia un color (ej. Azul).\nRoba 3 cartas: El siguiente jugador toma 3 cartas del mazo y las suma a su mano.\nDescarta al centro (opcional): Ese mismo jugador puede tirar a la pila de descarte (al centro de la mesa) todas las cartas de ese color que tenga en toda su mano (tanto las que ya tenía como las 3 que acaba de robar). Es totalmente opcional: puede descartar todas, solo algunas o quedarse con todas sin penalización.\nFin del turno: Haya descartado cartas o no, ahí termina su turno y sigue el próximo jugador.\nImportante en la mesa:\n• Las cartas descartadas por Snorlax caen como descarte simple (no se activan efectos de +2, Bloqueo o Reversa si descartas una de esas).\n• Nadie puede obligarlo a mostrar su mano si decide conservar cartas de ese color.',
        en: 'Snorlax — Traffic Roadblock\nPlayable on any card.\nChoose a color: The player announces a color (e.g. Blue).\nDraw 3 cards: The next player draws 3 cards and adds them to their hand.\nDiscard to center (optional): That same player may discard to the center discard pile all cards of that chosen color from their entire hand (both previously held cards and the 3 newly drawn cards). It is completely optional: they may discard all, some, or keep all without penalty.\nEnd of turn: Whether they discard cards or not, their turn ends immediately and play passes to the next player.\nTable notes:\n• Cards discarded via Snorlax are simple discards (Action effects like +2, Skip, or Reverse do not trigger).\n• Nobody can force them to reveal their hand if they choose to keep cards of that color.'
      },
      startRule: {
        es: 'Si sale como primera carta al voltear el mazo inicial, el primer jugador elige el color con el que empieza la partida.',
        en: 'If flipped as the first card at setup, the first player chooses the starting color.'
      },
      trivia: {
        es: 'Carta exclusiva inspirada en los bloqueos de caminos donde se requiere la Poké Flauta.',
        en: 'Exclusive card inspired by Snorlax roadblocks requiring the Poké Flute.'
      }
    },
    {
      id: 'greninja',
      files: ['Greninja.png', 'Greninja (UNO EpEc).png'],
      category: 'wild',
      points: 50,
      symbol: '✦',
      colorClass: 'color-wild',
      pokedex: '#0658',
      name: { es: 'Greninja (Fuerte Afecto)', en: 'Greninja (Battle Bond)' },
      type: { es: 'Agua / Siniestro · Comodín Exclusivo (50 pts)', en: 'Water / Dark · Exclusive Wild (50 pts)' },
      rule: {
        es: 'Se puede jugar sobre cualquier carta.\nElige un color: Quien baja a Greninja anuncia un color (ej. Rojo).\nRoba 1 o máximo 2 cartas: El siguiente jugador roba 1 carta del mazo. Si es del color elegido, se detiene (solo roba 1). Si NO es del color elegido, roba una segunda carta y ahí se detiene (no sigue robando hasta encontrar el color).\nConserva su turno: Después de robar esa 1 o 2 cartas, juega su turno normal (puede bajar una carta válida o pasar si no tiene).',
        en: 'Playable on any card.\nChoose a color: The player announces a color (e.g. Red).\nDraw 1 or at most 2 cards: The next player draws 1 card. If it matches the chosen color, they stop (1 card drawn). If it does NOT match, they draw a second card and stop (they do not keep drawing until finding the color).\nKeeps their turn: After drawing 1 or 2 cards, they take their normal turn (play a valid card or pass).'
      },
      startRule: {
        es: 'Si sale al inicio de la partida: el jugador a la izquierda del repartidor elige el color inicial.',
        en: 'If flipped to start: the player to the dealer’s left chooses the starting color.'
      },
      trivia: {
        es: 'Carta exclusiva inspirada en la habilidad Fuerte Afecto (Ash-Greninja).',
        en: 'Exclusive card inspired by the Battle Bond ability (Ash-Greninja).'
      }
    }
  ];

  /* ==========================================================================
     2. DICCIONARIO BILINGÜE (ES / EN)
     ========================================================================== */
  const I18N = {
    es: {
      'brand.subtitle': 'Espada y Escudo · Companion',
      'header.install': 'Instalar App',
      'header.installGuide': 'Instalar',
      'nav.scorekeeper': 'Marcador',
      'nav.pokedex': 'Pokédex',
      'nav.rules': 'Reglamento',
      'common.pts': 'pts',
      'common.cancel': 'Cancelar',
      'common.save': 'Guardar',
      'common.pointsWord': 'puntos',
      'setup.editionBadge': 'Edición Mattel GTH24-4D70-G1',
      'setup.title': 'Nueva Partida',
      'setup.description': 'Configura de 2 a 10 entrenadores, elige la modalidad de puntuación y define la meta de puntos.',
      'setup.modeTitle': 'Modalidad de Puntuación',
      'setup.modeStandard': 'Estándar (Al ganador)',
      'setup.officialTag': 'Oficial',
      'setup.modeStandardDesc': 'El ganador de cada ronda suma los puntos de las cartas restantes de los demás. Gana el primero en llegar a la meta.',
      'setup.modeInverse': 'Alternativo (Inverso)',
      'setup.survivalTag': 'Supervivencia',
      'setup.modeInverseDesc': 'Cada jugador suma los puntos de sus propias cartas restantes. Al alcanzar la meta, gana quien tenga menos puntos.',
      'setup.targetTitle': 'Meta de Puntos',
      'setup.presetQuick1v1': 'Rápida 1v1',
      'setup.presetQuick': 'Rápida / 2J',
      'setup.presetOfficial': 'Oficial',
      'setup.presetLong': 'Torneo',
      'setup.presetMarathon': 'Maratón',
      'setup.recommend2p': 'Sugerido 2J: 150 o 250 pts',
      'setup.recommendOfficial': 'Regla oficial: 500 pts',
      'setup.playersTitle': 'Entrenadores',
      'setup.addPlayer': 'Añadir',
      'setup.playerPlaceholder': 'Entrenador',
      'setup.startMatch': 'Iniciar Partida',
      'match.editTarget': 'Meta',
      'match.newMatch': 'Nueva',
      'match.confirmNew': '¿Terminar la partida actual y volver a configurar una nueva?',
      'match.registerRound': 'Registrar Fin de Ronda',
      'match.leaderboard': 'Marcador en Vivo',
      'match.history': 'Historial de Rondas',
      'match.undoRound': 'Deshacer última',
      'match.noHistory': 'Aún no hay rondas registradas. Al terminar una mano, pulsa "Registrar Fin de Ronda".',
      'match.roundLabel': 'Ronda',
      'match.modeStdShort': 'Estándar',
      'match.modeInvShort': 'Inverso (Menor gana)',
      'match.targetPrefix': 'Meta',
      'match.leaderStd': 'Mayor puntaje lidera',
      'match.leaderInv': 'Menor puntaje lidera',
      'match.winnerTag': 'Ganó ronda',
      'pokedex.title': 'Pokédex de Cartas',
      'pokedex.subtitle': 'Toca cualquier carta para ver su regla oficial, efecto al inicio de partida, puntuación y curiosidad.',
      'pokedex.searchPlaceholder': 'Buscar Pokémon, número, +4, Snorlax...',
      'pokedex.filterAll': 'Todas (18)',
      'pokedex.filterNumbers': 'Números (0-9)',
      'pokedex.filterAction': 'Acción (20 pts)',
      'pokedex.filterWild': 'Comodines (50 pts)',
      'pokedex.empty': 'No se encontraron cartas con ese filtro.',
      'detail.points': 'Valor en puntos',
      'detail.type': 'Clasificación',
      'detail.officialRule': 'Regla Oficial',
      'detail.startRule': 'Si sale al inicio de la partida',
      'detail.trivia': 'Dato Pokédex',
      'fab.quickHelp': '¿Duda con una carta?',
      'quickHelp.title': 'Asistente Rápido de Dudas',
      'quickHelp.subtitle': 'Consulta reglas al instante sin perder tu marcador.',
      'quickHelp.searchPlaceholder': 'Ej: Snorlax, +4, desafío, Greninja, inicio, UNO...',
      'roundModal.title': 'Registrar Fin de Ronda',
      'roundModal.selectWinner': '1. ¿Quién se quedó sin cartas (Ganador de la ronda)?',
      'roundModal.countCards': '2. Cartas restantes de cada oponente',
      'roundModal.countCardsInv': '2. Cartas restantes en mano de cada jugador',
      'roundModal.tabVisual': 'Calculadora Visual',
      'roundModal.tabDirect': 'Entrada Directa',
      'roundModal.directLabel': 'Total de puntos restantes:',
      'roundModal.groupNumbers': 'Números (0–9)',
      'roundModal.groupAction': 'Acción (20 pts)',
      'roundModal.groupWild': 'Comodines (50 pts)',
      'roundModal.confirm': 'Guardar Ronda',
      'roundModal.previewStd': 'El ganador suma:',
      'roundModal.previewInv': 'Total de la ronda:',
      'roundModal.subStd': 'Los puntos de los oponentes se sumarán al ganador.',
      'roundModal.subInv': 'Cada jugador acumula los puntos de sus propias cartas.',
      'winnerModal.title': '¡Tenemos Campeón!',
      'winnerModal.keepPlaying': 'Seguir viendo marcador',
      'winnerModal.rematch': 'Revancha (mismos jugadores)',
      'winnerModal.reachedStd': 'Alcanzó la meta de puntos en modalidad Estándar.',
      'winnerModal.reachedInv': 'Alguien alcanzó la meta y este entrenador tuvo el menor puntaje.',
      'editTargetModal.title': 'Cambiar Meta de Puntos',
      'installModal.title': 'Instalar como App (PWA)',
      'footer.attribution': 'Contenido y nombres de cartas basados en las reglas oficiales de Mattel Games (GTH24-4D70-G1) y documentación de WikiDex.net (licencia CC BY-SA). Pokémon y UNO son marcas registradas de Nintendo/Creatures Inc./GAME FREAK inc. y Mattel.'
    },
    en: {
      'brand.subtitle': 'Sword & Shield · Companion',
      'header.install': 'Install App',
      'header.installGuide': 'Install',
      'nav.scorekeeper': 'Scoreboard',
      'nav.pokedex': 'Pokédex',
      'nav.rules': 'Rules',
      'common.pts': 'pts',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.pointsWord': 'points',
      'setup.editionBadge': 'Mattel GTH24-4D70-G1 Edition',
      'setup.title': 'New Match',
      'setup.description': 'Set up 2 to 10 Trainers, choose the scoring mode, and set your target score.',
      'setup.modeTitle': 'Scoring Mode',
      'setup.modeStandard': 'Standard (Winner Scores)',
      'setup.officialTag': 'Official',
      'setup.modeStandardDesc': 'The round winner collects points from all opponents’ remaining hands. First to reach the target wins.',
      'setup.modeInverse': 'Alternative (Inverse)',
      'setup.survivalTag': 'Survival',
      'setup.modeInverseDesc': 'Each player adds the points left in their own hand. When anyone hits the target, the lowest score wins.',
      'setup.targetTitle': 'Target Score',
      'setup.presetQuick1v1': 'Quick 1v1',
      'setup.presetQuick': 'Quick / 2P',
      'setup.presetOfficial': 'Official',
      'setup.presetLong': 'Tournament',
      'setup.presetMarathon': 'Marathon',
      'setup.recommend2p': '2P tip: 150 or 250 pts',
      'setup.recommendOfficial': 'Official rule: 500 pts',
      'setup.playersTitle': 'Trainers',
      'setup.addPlayer': 'Add',
      'setup.playerPlaceholder': 'Trainer',
      'setup.startMatch': 'Start Match',
      'match.editTarget': 'Target',
      'match.newMatch': 'New',
      'match.confirmNew': 'End the current match and set up a new one?',
      'match.registerRound': 'Record Round End',
      'match.leaderboard': 'Live Standings',
      'match.history': 'Round History',
      'match.undoRound': 'Undo Last',
      'match.noHistory': 'No rounds recorded yet. When a hand ends, tap "Record Round End".',
      'match.roundLabel': 'Round',
      'match.modeStdShort': 'Standard',
      'match.modeInvShort': 'Inverse (Lowest wins)',
      'match.targetPrefix': 'Target',
      'match.leaderStd': 'Highest score leads',
      'match.leaderInv': 'Lowest score leads',
      'match.winnerTag': 'Won round',
      'pokedex.title': 'Card Pokédex',
      'pokedex.subtitle': 'Tap any card to inspect its official rule, start-of-game effect, point value, and trivia.',
      'pokedex.searchPlaceholder': 'Search Pokémon, number, +4, Snorlax...',
      'pokedex.filterAll': 'All (18)',
      'pokedex.filterNumbers': 'Numbers (0-9)',
      'pokedex.filterAction': 'Action (20 pts)',
      'pokedex.filterWild': 'Wilds (50 pts)',
      'pokedex.empty': 'No cards matched your filter.',
      'detail.points': 'Point Value',
      'detail.type': 'Category',
      'detail.officialRule': 'Official Rule',
      'detail.startRule': 'If Flipped to Start the Game',
      'detail.trivia': 'Pokédex Trivia',
      'fab.quickHelp': 'Card Doubt?',
      'quickHelp.title': 'Quick Rules Assistant',
      'quickHelp.subtitle': 'Look up rulings instantly without leaving your match.',
      'quickHelp.searchPlaceholder': 'e.g. Snorlax, +4, challenge, Greninja, start, UNO...',
      'roundModal.title': 'Record Round End',
      'roundModal.selectWinner': '1. Who went out (Round Winner)?',
      'roundModal.countCards': '2. Remaining cards for each opponent',
      'roundModal.countCardsInv': '2. Remaining cards in each player’s hand',
      'roundModal.tabVisual': 'Visual Calculator',
      'roundModal.tabDirect': 'Direct Entry',
      'roundModal.directLabel': 'Total remaining points:',
      'roundModal.groupNumbers': 'Numbers (0–9)',
      'roundModal.groupAction': 'Action (20 pts)',
      'roundModal.groupWild': 'Wilds (50 pts)',
      'roundModal.confirm': 'Save Round',
      'roundModal.previewStd': 'Winner earns:',
      'roundModal.previewInv': 'Round total:',
      'roundModal.subStd': 'Opponents’ remaining points are awarded to the round winner.',
      'roundModal.subInv': 'Each player accumulates points from their own remaining cards.',
      'winnerModal.title': 'We Have a Champion!',
      'winnerModal.keepPlaying': 'Back to Scoreboard',
      'winnerModal.rematch': 'Rematch (same players)',
      'winnerModal.reachedStd': 'Reached the target score in Standard mode.',
      'winnerModal.reachedInv': 'Target reached — this Trainer finished with the lowest score.',
      'editTargetModal.title': 'Edit Target Score',
      'installModal.title': 'Install as App (PWA)',
      'footer.attribution': 'Card names and rules based on official Mattel Games rules (GTH24-4D70-G1) and WikiDex.net documentation (CC BY-SA license). Pokémon and UNO are trademarks of Nintendo/Creatures Inc./GAME FREAK inc. and Mattel.'
    }
  };

  /* ==========================================================================
     3. ESTADO GLOBAL & PERSISTENCIA
     ========================================================================== */
  const defaultState = () => ({
    lang: 'es',
    activeView: 'scorekeeper',
    pokedexFilter: 'all',
    pokedexQuery: '',
    quickScenario: 'challenge4',
    setup: {
      mode: 'standard',
      targetScore: 500,
      playerNames: ['Entrenador 1', 'Entrenador 2']
    },
    match: null // { mode, targetScore, players: [{id, name, score}], rounds: [], winnerAnnounced: false }
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        setup: { ...defaultState().setup, ...(parsed.setup || {}) }
      };
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();
  let deferredInstallPrompt = null;
  let roundDraft = null; // Estado temporal del modal de ronda

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignora error si localStorage está restringido
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.es[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ==========================================================================
     4. RENDER RESILIENTE DE CARTAS (encodeURI + Fallback CSS automático)
     ========================================================================== */
  function buildFallbackCardHtml(card) {
    const label = escapeHtml(card.name[state.lang].split(' (')[0]);
    const cornerSym = card.id === 'back' ? 'UNO' : escapeHtml(card.symbol);
    return `
      <div class="uno-fallback-card ${card.colorClass}">
        <div class="uno-fallback-oval"></div>
        <span class="uno-fallback-corner tl">${cornerSym}</span>
        <div class="uno-fallback-center">
          <span class="uno-fallback-symbol">${escapeHtml(card.symbol)}</span>
          <span class="uno-fallback-label">${label}</span>
        </div>
        <span class="uno-fallback-corner br">${cornerSym}</span>
      </div>
    `;
  }

  function formatRuleHtml(text) {
    const lines = String(text)
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length <= 1) {
      return `<p>${escapeHtml(text)}</p>`;
    }

    return lines
      .map((line) => {
        if (line.startsWith('•')) {
          return `<p class="rule-rich-bullet">${escapeHtml(line)}</p>`;
        }
        const colonIdx = line.indexOf(':');
        if (colonIdx > 0 && colonIdx < 36) {
          const head = line.slice(0, colonIdx + 1);
          const rest = line.slice(colonIdx + 1);
          return `<p class="rule-rich-line"><strong>${escapeHtml(head)}</strong>${escapeHtml(rest)}</p>`;
        }
        return `<p class="rule-rich-line"><strong>${escapeHtml(line)}</strong></p>`;
      })
      .join('');
  }

  function createCardVisualElement(card, altText, eager = false) {
    const frame = document.createElement('div');
    frame.className = 'card-visual-frame';

    if (!card.files || card.files.length === 0) {
      frame.innerHTML = buildFallbackCardHtml(card);
      return frame;
    }

    let attempt = 0;
    const img = document.createElement('img');
    img.alt = altText || card.name[state.lang];
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';

    const tryNextSource = () => {
      if (attempt >= card.files.length) {
        frame.innerHTML = buildFallbackCardHtml(card);
        return;
      }
      const filename = card.files[attempt++];
      img.src = encodeURI(`./Cartas/${filename}`);
    };

    img.addEventListener('error', tryNextSource);
    tryNextSource();
    frame.appendChild(img);
    return frame;
  }

  /* ==========================================================================
     5. I18N & NAVEGACIÓN
     ========================================================================== */
  function applyI18n() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = t(key);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function setView(viewName) {
    state.activeView = viewName;
    saveState();

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.view === viewName);
    });
    document.querySelectorAll('.view').forEach((view) => {
      view.classList.toggle('active', view.id === `view-${viewName}`);
    });
  }

  /* ==========================================================================
     6. PILAR 1: REGLAMENTO OFICIAL Y POKÉDEX
     ========================================================================== */
  function renderPokedex() {
    const grid = document.getElementById('pokedex-grid');
    grid.innerHTML = '';

    const q = state.pokedexQuery.trim().toLowerCase();
    const filtered = CARD_CATALOG.filter((card) => {
      if (state.pokedexFilter !== 'all' && card.category !== state.pokedexFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        card.id,
        card.symbol,
        card.pokedex,
        card.name.es,
        card.name.en,
        card.rule.es,
        card.rule.en,
        card.trivia.es,
        card.trivia.en
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card-surface" style="grid-column: 1 / -1;"><p class="muted">${escapeHtml(t('pokedex.empty'))}</p></div>`;
      return;
    }

    filtered.forEach((card) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dex-card';
      btn.appendChild(createCardVisualElement(card, card.name[state.lang]));

      const meta = document.createElement('div');
      meta.className = 'dex-card-meta';
      const ptsLabel = card.points !== null ? `${card.points} ${t('common.pts')}` : '—';
      meta.innerHTML = `
        <div class="dex-card-top">
          <span>${escapeHtml(card.pokedex)}</span>
          <span class="dex-pts">${escapeHtml(ptsLabel)}</span>
        </div>
        <div class="dex-card-name">${escapeHtml(card.name[state.lang])}</div>
      `;
      btn.appendChild(meta);

      btn.addEventListener('click', () => openCardDetail(card.id));
      grid.appendChild(btn);
    });
  }

  function openCardDetail(cardId) {
    const card = CARD_CATALOG.find((c) => c.id === cardId);
    if (!card) return;

    document.getElementById('card-detail-dex').textContent = `${card.pokedex} · ${card.type[state.lang]}`;
    document.getElementById('card-detail-title').textContent = card.name[state.lang];

    const body = document.getElementById('card-detail-body');
    body.innerHTML = '';

    const layout = document.createElement('div');
    layout.className = 'detail-layout';

    const visualWrap = document.createElement('div');
    visualWrap.className = 'detail-visual';
    visualWrap.appendChild(createCardVisualElement(card, card.name[state.lang]));

    const info = document.createElement('div');
    info.className = 'detail-info';
    const ptsText = card.points !== null ? `${card.points} ${t('common.pointsWord')}` : '—';
    info.innerHTML = `
      <div class="detail-block">
        <h4>${escapeHtml(t('detail.points'))}</h4>
        <p><strong>${escapeHtml(ptsText)}</strong></p>
      </div>
      <div class="detail-block">
        <h4>${escapeHtml(t('detail.officialRule'))}</h4>
        <div class="rule-rich-wrap">${formatRuleHtml(card.rule[state.lang])}</div>
      </div>
      <div class="detail-block">
        <h4>${escapeHtml(t('detail.startRule'))}</h4>
        <p>${escapeHtml(card.startRule[state.lang])}</p>
      </div>
      <div class="detail-block">
        <h4>${escapeHtml(t('detail.trivia'))}</h4>
        <p>${escapeHtml(card.trivia[state.lang])}</p>
      </div>
    `;

    layout.appendChild(visualWrap);
    layout.appendChild(info);
    body.appendChild(layout);

    openModal('modal-card-detail');
  }

  function renderRulesView() {
    const container = document.getElementById('rules-container');
    const isEs = state.lang === 'es';
    const specialIds = ['skip', 'reverse', 'draw2', 'wild', 'wild4', 'snorlax', 'greninja'];

    const specialCardsHtml = specialIds
      .map((id) => {
        const c = CARD_CATALOG.find((item) => item.id === id);
        return `
          <div class="rule-mini-card">
            <div class="rule-mini-card-head">
              <strong>${escapeHtml(c.name[state.lang])}</strong>
              <span class="badge badge-yellow">${c.points} ${t('common.pts')}</span>
            </div>
            <div class="small-text muted rule-rich-wrap">${formatRuleHtml(c.rule[state.lang])}</div>
            <div class="rule-start-note">${escapeHtml(c.startRule[state.lang])}</div>
          </div>
        `;
      })
      .join('');

    if (isEs) {
      container.innerHTML = `
        <div class="card-surface hero-banner">
          <div class="hero-badge">Mattel GTH24-4D70-G1 · Edición Espada y Escudo</div>
          <h2>Reglamento Oficial UNO: Pokémon</h2>
          <p class="muted">Guía completa de preparación, turno, cartas especiales exclusivas y sistema oficial de puntuación.</p>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>🃏</span><h3>Composición del Mazo (112 Cartas)</h3></div>
          <ul class="rule-list">
            <li><strong>76 Cartas Numéricas (0 al 9):</strong> 19 Rojas, 19 Azules, 19 Verdes y 19 Amarillas (una copia del <code>0</code> por color; dos copias del <code>1</code> al <code>9</code> por color).</li>
            <li><strong>24 Cartas de Acción:</strong> 8 Bloqueo (Unown), 8 Roba Dos (Victini) y 8 Reversa (Meltan) — 2 de cada color.</li>
            <li><strong>12 Comodines:</strong> 4 Comodín (Ditto), 4 Comodín +4 (Eeveeluciones), 2 Comodín Tráfico (Snorlax) y 2 Comodín Fuerte Afecto (Greninja).</li>
          </ul>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>⚙️</span><h3>Preparación e Inicio (Setup)</h3></div>
          <ol class="rule-list">
            <li>Cada jugador roba una carta; quien saque el número más alto reparte (cartas con símbolo cuentan como <code>0</code>).</li>
            <li>Se reparten <strong>7 cartas</strong> a cada jugador (de 2 a 10 jugadores).</li>
            <li>El resto forma la pila para <strong>ROBAR</strong>. Se voltea la carta superior para iniciar la pila de <strong>DESCARTE</strong>.</li>
            <li>Inicia el jugador a la izquierda del repartidor.</li>
          </ol>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>🔄</span><h3>Flujo del Turno y Robo Voluntario</h3></div>
          <ul class="rule-list">
            <li>Debes coincidir con la carta superior del descarte en <strong>color, número o símbolo</strong>, o jugar un comodín.</li>
            <li><strong>Robo voluntario permitido:</strong> Incluso teniendo una carta jugable en tu mano, puedes decidir no jugarla y robar 1 carta del mazo.</li>
            <li>Si la carta robada es jugable, puedes bajarla en ese mismo turno, pero <strong>no puedes jugar ninguna otra carta de tu mano</strong> después de robar.</li>
          </ul>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>⚡</span><h3>Cartas de Acción, Comodines y Carta Inicial</h3></div>
          <div class="rule-cards-grid">${specialCardsHtml}</div>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>🏁</span><h3>Cierre de Ronda y Grito de "UNO"</h3></div>
          <ul class="rule-list">
            <li><strong>Grito de "UNO":</strong> Al jugar tu penúltima carta (quedando 1 en mano), debes decir "UNO". Si te atrapan antes de que inicie el turno del siguiente jugador, robas <strong>2 cartas</strong> de penalización.</li>
            <li><strong>Última carta de robo:</strong> Si la ronda termina jugándose un <code>+2</code> o un <code>+4</code>, el siguiente jugador igual debe robar esas 2 o 4 cartas antes de contar puntos.</li>
            <li><strong>Mazo agotado:</strong> Si se acaba la pila de robo, se baraja la pila de descarte (dejando la superior) y continúa la ronda.</li>
          </ul>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>📊</span><h3>Tabla Oficial de Puntuación</h3></div>
          <table class="scoring-table">
            <thead>
              <tr><th>Carta</th><th>Pokémon</th><th>Valor</th></tr>
            </thead>
            <tbody>
              <tr><td>Números 0 al 9</td><td>Pikachu (0) a Mewtwo (9)</td><td><strong>0 a 9 pts</strong></td></tr>
              <tr><td>Bloqueo / Reversa / +2</td><td>Unown, Meltan, Victini</td><td><strong>20 pts</strong></td></tr>
              <tr><td>Comodín / +4 / Snorlax / Greninja</td><td>Ditto, Eeveeluciones, Snorlax, Greninja</td><td><strong>50 pts</strong></td></tr>
            </tbody>
          </table>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="card-surface hero-banner">
          <div class="hero-badge">Mattel GTH24-4D70-G1 · Sword & Shield Edition</div>
          <h2>Official UNO: Pokémon Rules</h2>
          <p class="muted">Complete guide for setup, turn flow, exclusive action/wild cards, start-of-game flips, and scoring.</p>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>🃏</span><h3>Deck Composition (112 Cards)</h3></div>
          <ul class="rule-list">
            <li><strong>76 Number Cards (0–9):</strong> 19 Red, 19 Blue, 19 Green, 19 Yellow (one <code>0</code> per color; two of each <code>1</code>–<code>9</code> per color).</li>
            <li><strong>24 Action Cards:</strong> 8 Skip (Unown), 8 Draw Two (Victini), 8 Reverse (Meltan) — 2 per color.</li>
            <li><strong>12 Wild Cards:</strong> 4 Wild (Ditto), 4 Wild Draw Four (Eeveelutions), 2 Wild Snorlax Traffic, 2 Wild Greninja Battle Bond.</li>
          </ul>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>⚙️</span><h3>Setup</h3></div>
          <ol class="rule-list">
            <li>Each player draws a card; highest number deals (action/wild cards count as <code>0</code>).</li>
            <li>Deal <strong>7 cards</strong> to each player (2 to 10 players).</li>
            <li>Place remaining cards as the <strong>DRAW</strong> pile; flip the top card to start the <strong>DISCARD</strong> pile.</li>
            <li>Play starts with the player to the dealer’s left.</li>
          </ol>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>🔄</span><h3>Turn Flow & Voluntary Draw</h3></div>
          <ul class="rule-list">
            <li>Match the top discard card by <strong>color, number, or symbol</strong>, or play any Wild card.</li>
            <li><strong>Voluntary draw allowed:</strong> Even if you hold a playable card, you may choose to draw 1 card instead.</li>
            <li>If that drawn card is playable, you may play it immediately, but you <strong>cannot play any other card from your hand</strong> after drawing.</li>
          </ul>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>⚡</span><h3>Action, Wild & Start-of-Game Effects</h3></div>
          <div class="rule-cards-grid">${specialCardsHtml}</div>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>🏁</span><h3>Going Out & Calling "UNO!"</h3></div>
          <ul class="rule-list">
            <li><strong>Calling "UNO":</strong> When playing your second-to-last card (1 card left), call "UNO!". If caught before the next player begins their turn, draw <strong>2 penalty cards</strong>.</li>
            <li><strong>Final Draw card:</strong> If the round ends on a <code>+2</code> or <code>+4</code>, the next player must still draw those 2 or 4 cards before counting points.</li>
            <li><strong>Empty Draw pile:</strong> Shuffle the discard pile (keeping the top card) to form a new draw pile.</li>
          </ul>
        </div>

        <div class="card-surface">
          <div class="rule-section-header"><span>📊</span><h3>Official Scoring Table</h3></div>
          <table class="scoring-table">
            <thead>
              <tr><th>Card</th><th>Pokémon</th><th>Points</th></tr>
            </thead>
            <tbody>
              <tr><td>Numbers 0–9</td><td>Pikachu (0) to Mewtwo (9)</td><td><strong>0–9 pts</strong></td></tr>
              <tr><td>Skip / Reverse / +2</td><td>Unown, Meltan, Victini</td><td><strong>20 pts</strong></td></tr>
              <tr><td>Wild / +4 / Snorlax / Greninja</td><td>Ditto, Eeveelutions, Snorlax, Greninja</td><td><strong>50 pts</strong></td></tr>
            </tbody>
          </table>
        </div>
      `;
    }
  }

  /* ==========================================================================
     7. PILAR 2: ASISTENTE RÁPIDO DE DUDAS EN PARTIDA
     ========================================================================== */
  const QUICK_SCENARIOS = [
    {
      id: 'challenge4',
      label: { es: 'Desafío +4 (Eeveeluciones)', en: 'Wild +4 Challenge' },
      keywords: '+4 desafio challenge eeveeluciones culpable inocente wild4'
    },
    {
      id: 'snorlax',
      label: { es: 'Comodín Snorlax', en: 'Snorlax Wild' },
      keywords: 'snorlax trafico traffic 3 descartar'
    },
    {
      id: 'greninja',
      label: { es: 'Comodín Greninja', en: 'Greninja Wild' },
      keywords: 'greninja fuerte afecto battle bond'
    },
    {
      id: 'flipStart',
      label: { es: 'Carta volteada al inicio', en: 'Flipped at Start' },
      keywords: 'inicio start volteada primera carta setup'
    },
    {
      id: 'voluntaryDraw',
      label: { es: 'Robo voluntario', en: 'Voluntary Draw' },
      keywords: 'robar voluntario draw turno mazo'
    },
    {
      id: 'unoPenalty',
      label: { es: 'Grito "UNO" / Última +2/+4', en: '"UNO!" & Final +2/+4' },
      keywords: 'uno grito penalizacion ultima carta cierre'
    }
  ];

  function renderQuickHelp(query = '') {
    const scenariosEl = document.getElementById('quick-help-scenarios');
    const resultsEl = document.getElementById('quick-help-results');
    const isEs = state.lang === 'es';
    const q = query.trim().toLowerCase();

    scenariosEl.innerHTML = QUICK_SCENARIOS.map(
      (sc) => `
        <button type="button" class="scenario-chip ${!q && state.quickScenario === sc.id ? 'active' : ''}" data-scenario="${sc.id}">
          ${escapeHtml(sc.label[state.lang])}
        </button>
      `
    ).join('');

    scenariosEl.querySelectorAll('.scenario-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quickScenario = btn.dataset.scenario;
        document.getElementById('quick-help-search').value = '';
        renderQuickHelp('');
      });
    });

    resultsEl.innerHTML = '';

    // Bloque de respuesta del escenario activo (cuando no hay texto o coincide)
    const activeScenarioId = q
      ? (QUICK_SCENARIOS.find((s) => s.keywords.includes(q) || s.label[state.lang].toLowerCase().includes(q)) || {}).id
      : state.quickScenario;

    if (activeScenarioId) {
      const box = document.createElement('div');
      box.className = 'quick-answer-box';

      if (activeScenarioId === 'challenge4') {
        box.innerHTML = isEs
          ? `
            <strong>⚡ Desafío del Comodín +4 (Eeveeluciones)</strong>
            <p class="small-text">Solo puedes jugar un <code>+4</code> si <strong>NO tienes cartas del mismo COLOR</strong> que la pila de descarte (sí puedes tener el mismo número o símbolo). Si el siguiente jugador sospecha, puede desafiarte y revisar tu mano:</p>
            <div class="challenge-sim">
              <div class="challenge-outcome guilty">
                <strong>❌ Culpable (tenía el color):</strong><br>
                Quien lanzó el <code>+4</code> roba las <strong>4 cartas</strong>. El color elegido sigue vigente.
              </div>
              <div class="challenge-outcome innocent">
                <strong>✅ Inocente (no tenía el color):</strong><br>
                Quien desafió roba <strong>4 + 2 de penalización (6 cartas en total)</strong> y pierde su turno.
              </div>
            </div>
          `
          : `
            <strong>⚡ Wild Draw Four Challenge (Eeveelutions)</strong>
            <p class="small-text">You may only play a <code>+4</code> if you hold <strong>NO cards matching the discard COLOR</strong> (matching number/symbol is allowed). The next player may challenge and inspect your hand:</p>
            <div class="challenge-sim">
              <div class="challenge-outcome guilty">
                <strong>❌ Guilty (held matching color):</strong><br>
                The <code>+4</code> player draws <strong>4 cards</strong> instead.
              </div>
              <div class="challenge-outcome innocent">
                <strong>✅ Innocent (had no matching color):</strong><br>
                The challenger draws <strong>4 + 2 penalty (6 cards total)</strong> and loses their turn.
              </div>
            </div>
          `;
      } else if (activeScenarioId === 'snorlax') {
        const snorlaxCard = CARD_CATALOG.find((c) => c.id === 'snorlax');
        box.innerHTML = `<div class="small-text rule-rich-wrap">${formatRuleHtml(snorlaxCard.rule[state.lang])}</div><p class="small-text" style="color:#38BDF8;">${escapeHtml(snorlaxCard.startRule[state.lang])}</p>`;
      } else if (activeScenarioId === 'greninja') {
        const greninjaCard = CARD_CATALOG.find((c) => c.id === 'greninja');
        box.innerHTML = `<div class="small-text rule-rich-wrap">${formatRuleHtml(greninjaCard.rule[state.lang])}</div><p class="small-text" style="color:#38BDF8;">${escapeHtml(greninjaCard.startRule[state.lang])}</p>`;
      } else if (activeScenarioId === 'flipStart') {
        box.innerHTML = isEs
          ? `
            <strong>🃏 Si sale como primera carta al iniciar la partida:</strong>
            <ul class="rule-list small-text">
              <li><strong>Bloqueo (Unown):</strong> Izquierda del repartidor pierde turno; juega el siguiente.</li>
              <li><strong>Reversa (Meltan):</strong> El repartidor inicia y el juego va hacia su derecha.</li>
              <li><strong>+2 (Victini):</strong> Izquierda del repartidor roba 2 cartas y pierde turno.</li>
              <li><strong>Comodín / Snorlax / Greninja:</strong> Izquierda del repartidor elige el color inicial.</li>
              <li><strong>+4 (Eeveeluciones):</strong> Se devuelve al mazo, se baraja y se voltea otra carta.</li>
            </ul>
          `
          : `
            <strong>🃏 If flipped as the starting Discard card:</strong>
            <ul class="rule-list small-text">
              <li><strong>Skip (Unown):</strong> Player left of dealer is skipped; next player starts.</li>
              <li><strong>Reverse (Meltan):</strong> Dealer plays first and direction goes right.</li>
              <li><strong>Draw Two (Victini):</strong> Player left of dealer draws 2 and skips turn.</li>
              <li><strong>Wild / Snorlax / Greninja:</strong> Player left of dealer chooses the starting color.</li>
              <li><strong>Wild +4 (Eeveelutions):</strong> Return to deck, shuffle, and flip a new card.</li>
            </ul>
          `;
      } else if (activeScenarioId === 'voluntaryDraw') {
        box.innerHTML = isEs
          ? `<strong>✋ Robo Voluntario en Turno</strong><p class="small-text">Incluso si ya tienes una carta jugable en la mano, puedes elegir <strong>no jugarla</strong> y robar 1 carta del mazo. Si esa carta robada es jugable, puedes bajarla en ese instante, pero <strong>no puedes jugar ninguna otra carta de tu mano</strong> después de robar.</p>`
          : `<strong>✋ Voluntary Draw Rule</strong><p class="small-text">Even if you hold a playable card, you may choose <strong>not to play it</strong> and draw 1 card instead. If that drawn card is playable, you may play it immediately, but you <strong>cannot play any other card from your hand</strong> afterwards.</p>`;
      } else if (activeScenarioId === 'unoPenalty') {
        box.innerHTML = isEs
          ? `<strong>📢 Grito de "UNO" y Última Carta</strong><p class="small-text">Si te quedas con 1 carta y no dices "UNO" antes de que el siguiente jugador empiece su turno, robas <strong>2 cartas</strong>. Además, si ganas la ronda jugando un <code>+2</code> o <code>+4</code>, el siguiente jugador debe robar esas cartas antes de sumar puntos.</p>`
          : `<strong>📢 Calling "UNO!" & Final Draw Card</strong><p class="small-text">If you are left with 1 card and caught before the next player starts their turn without saying "UNO!", draw <strong>2 penalty cards</strong>. Also, if you win the round with a <code>+2</code> or <code>+4</code>, the next player must still draw those cards before scoring.</p>`;
      }

      resultsEl.appendChild(box);
    }

    // Cartas coincidentes o cartas especiales rápidas
    const matchingCards = CARD_CATALOG.filter((c) => {
      if (c.id === 'back') return false;
      if (!q) return c.category === 'action' || c.category === 'wild';
      const hay = `${c.id} ${c.symbol} ${c.name.es} ${c.name.en} ${c.rule.es} ${c.rule.en} ${c.startRule.es}`.toLowerCase();
      return hay.includes(q);
    });

    matchingCards.forEach((card) => {
      const item = document.createElement('div');
      item.className = 'quick-card-item';

      const thumb = document.createElement('div');
      thumb.className = 'quick-thumb';
      thumb.appendChild(createCardVisualElement(card, card.name[state.lang]));

      const info = document.createElement('div');
      info.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.25rem;">
          <strong>${escapeHtml(card.name[state.lang])}</strong>
          <span class="badge badge-yellow">${card.points} ${t('common.pts')}</span>
        </div>
        <div class="small-text muted rule-rich-wrap">${formatRuleHtml(card.rule[state.lang])}</div>
        <p class="small-text" style="margin-top:0.3rem;color:#38BDF8;">${escapeHtml(card.startRule[state.lang])}</p>
      `;

      item.appendChild(thumb);
      item.appendChild(info);
      resultsEl.appendChild(item);
    });
  }

  /* ==========================================================================
     8. PILAR 3: MARCADOR Y CALCULADORA VISUAL DE RONDAS
     ========================================================================== */
  function renderScorekeeper() {
    const setupPanel = document.getElementById('score-setup-panel');
    const activePanel = document.getElementById('score-active-panel');

    if (!state.match) {
      setupPanel.classList.remove('hidden');
      activePanel.classList.add('hidden');
      renderSetupPanel();
    } else {
      setupPanel.classList.add('hidden');
      activePanel.classList.remove('hidden');
      renderActiveMatch();
    }
  }

  function renderSetupPanel() {
    const { mode, targetScore, playerNames } = state.setup;

    document.querySelectorAll('.mode-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    const targetInput = document.getElementById('input-target-score');
    targetInput.value = targetScore;

    const isTwoPlayers = playerNames.length === 2;
    document.getElementById('target-recommendation-note').textContent = isTwoPlayers
      ? t('setup.recommend2p')
      : t('setup.recommendOfficial');

    document.querySelectorAll('#target-presets .preset-chip').forEach((chip) => {
      const val = Number(chip.dataset.target);
      chip.classList.toggle('active', val === Number(targetScore));
      chip.classList.toggle(
        'recommended',
        (isTwoPlayers && (val === 150 || val === 250)) || (!isTwoPlayers && val === 500)
      );
    });

    document.getElementById('player-count-badge').textContent = `${playerNames.length} / 10`;
    document.getElementById('btn-add-player').disabled = playerNames.length >= 10;

    const listEl = document.getElementById('setup-players-list');
    listEl.innerHTML = '';

    playerNames.forEach((name, idx) => {
      const row = document.createElement('div');
      row.className = 'player-setup-row';
      row.innerHTML = `
        <span class="player-num-badge">${idx + 1}</span>
        <input type="text" class="input-field" maxlength="24" value="${escapeHtml(name)}" placeholder="${escapeHtml(t('setup.playerPlaceholder'))} ${idx + 1}" aria-label="${escapeHtml(t('setup.playerPlaceholder'))} ${idx + 1}">
        <button type="button" class="btn-remove-player" ${playerNames.length <= 2 ? 'disabled' : ''} aria-label="Eliminar">✕</button>
      `;

      const input = row.querySelector('input');
      input.addEventListener('input', (e) => {
        state.setup.playerNames[idx] = e.target.value;
        saveState();
      });

      row.querySelector('.btn-remove-player').addEventListener('click', () => {
        if (state.setup.playerNames.length <= 2) return;
        state.setup.playerNames.splice(idx, 1);
        saveState();
        renderSetupPanel();
      });

      listEl.appendChild(row);
    });
  }

  function startMatch() {
    const names = state.setup.playerNames.map((n, i) => {
      const trimmed = (n || '').trim();
      return trimmed || `${t('setup.playerPlaceholder')} ${i + 1}`;
    });
    const target = Math.max(10, Number(document.getElementById('input-target-score').value) || 500);

    state.setup.targetScore = target;
    state.match = {
      mode: state.setup.mode,
      targetScore: target,
      players: names.map((name, i) => ({
        id: `p_${Date.now()}_${i}`,
        name,
        score: 0
      })),
      rounds: [],
      winnerAnnounced: false
    };
    saveState();
    renderScorekeeper();
  }

  function getSortedPlayers(match) {
    return [...match.players].sort((a, b) =>
      match.mode === 'standard' ? b.score - a.score : a.score - b.score
    );
  }

  function renderActiveMatch() {
    const m = state.match;
    const modeLabel = m.mode === 'standard' ? t('match.modeStdShort') : t('match.modeInvShort');

    const modeBadge = document.getElementById('match-mode-badge');
    modeBadge.textContent = modeLabel;
    modeBadge.className = `badge ${m.mode === 'standard' ? 'badge-cyan' : 'badge-magenta'}`;

    document.getElementById('match-target-badge').textContent = `${t('match.targetPrefix')}: ${m.targetScore} ${t('common.pts')}`;
    document.getElementById('match-round-badge').textContent = `${t('match.roundLabel')} ${m.rounds.length}`;
    document.getElementById('match-leader-hint').textContent =
      m.mode === 'standard' ? t('match.leaderStd') : t('match.leaderInv');

    const sorted = getSortedPlayers(m);
    const lbEl = document.getElementById('leaderboard-list');
    lbEl.innerHTML = '';

    sorted.forEach((player, index) => {
      const isLeader = index === 0 && m.rounds.length > 0;
      const pct = Math.min(100, Math.round((player.score / m.targetScore) * 100));
      const row = document.createElement('div');
      row.className = `leader-row ${isLeader ? 'is-leader' : ''}`;
      row.innerHTML = `
        <div class="leader-top">
          <div class="leader-identity">
            <span class="rank-badge">${isLeader ? '👑' : index + 1}</span>
            <span class="leader-name">${escapeHtml(player.name)}</span>
          </div>
          <div class="leader-score">${player.score} <span class="small-text muted">${escapeHtml(t('common.pts'))}</span></div>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${m.mode === 'inverse' && pct >= 75 ? 'danger-fill' : ''}" style="width: ${pct}%;"></div>
        </div>
      `;
      lbEl.appendChild(row);
    });

    // Historial
    const historyEl = document.getElementById('round-history-list');
    const undoBtn = document.getElementById('btn-undo-round');
    undoBtn.classList.toggle('hidden', m.rounds.length === 0);

    if (m.rounds.length === 0) {
      historyEl.innerHTML = `<p class="muted small-text">${escapeHtml(t('match.noHistory'))}</p>`;
    } else {
      historyEl.innerHTML = [...m.rounds]
        .reverse()
        .map((round) => {
          const winner = m.players.find((p) => p.id === round.winnerId);
          const deltasHtml = Object.entries(round.deltas)
            .filter(([, pts]) => pts > 0)
            .map(([pid, pts]) => {
              const p = m.players.find((pl) => pl.id === pid);
              return `<span class="delta-chip">${escapeHtml(p ? p.name : '?')}: +${pts}</span>`;
            })
            .join('');

          return `
            <div class="history-item">
              <div class="history-item-header">
                <strong>${escapeHtml(t('match.roundLabel'))} #${round.number}</strong>
                <span class="badge badge-yellow">🏆 ${escapeHtml(winner ? winner.name : '?')}</span>
              </div>
              <div class="history-deltas">${deltasHtml || '<span class="delta-chip">+0</span>'}</div>
            </div>
          `;
        })
        .join('');
    }
  }

  /* ==========================================================================
     9. CALCULADORA VISUAL DE RONDA + ENTRADA DIRECTA SINCRONIZADA
     ========================================================================== */
  const CALC_GROUPS = [
    {
      labelKey: 'roundModal.groupNumbers',
      cards: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    },
    {
      labelKey: 'roundModal.groupAction',
      cards: ['skip', 'reverse', 'draw2']
    },
    {
      labelKey: 'roundModal.groupWild',
      cards: ['wild', 'wild4', 'snorlax', 'greninja']
    }
  ];

  function createEmptyCounts() {
    const counts = {};
    CALC_GROUPS.forEach((g) => g.cards.forEach((id) => (counts[id] = 0)));
    return counts;
  }

  function sumVisualCounts(counts) {
    return Object.entries(counts).reduce((total, [id, qty]) => {
      const card = CARD_CATALOG.find((c) => c.id === id);
      return total + (card && card.points ? card.points * qty : 0);
    }, 0);
  }

  function openRoundModal() {
    if (!state.match) return;
    const m = state.match;

    const entries = {};
    m.players.forEach((p) => {
      entries[p.id] = {
        tab: 'visual',
        counts: createEmptyCounts(),
        directScore: 0
      };
    });

    roundDraft = {
      winnerId: m.players[0].id,
      entries
    };

    renderRoundModal();
    openModal('modal-round-score');
  }

  function getEntryPoints(entry) {
    return entry.tab === 'direct' ? Math.max(0, Number(entry.directScore) || 0) : sumVisualCounts(entry.counts);
  }

  function renderRoundModal() {
    if (!roundDraft || !state.match) return;
    const m = state.match;

    document.getElementById('round-modal-subtitle').textContent =
      m.mode === 'standard' ? t('roundModal.subStd') : t('roundModal.subInv');

    document.getElementById('round-opponents-heading').textContent =
      m.mode === 'standard' ? t('roundModal.countCards') : t('roundModal.countCardsInv');

    // Paso 1: selector de ganador
    const winnerEl = document.getElementById('round-winner-selector');
    winnerEl.innerHTML = m.players
      .map(
        (p) => `
          <button type="button" class="winner-pill ${p.id === roundDraft.winnerId ? 'active' : ''}" data-winner-id="${p.id}">
            ${p.id === roundDraft.winnerId ? '🏆 ' : ''}${escapeHtml(p.name)}
          </button>
        `
      )
      .join('');

    winnerEl.querySelectorAll('.winner-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        roundDraft.winnerId = btn.dataset.winnerId;
        renderRoundModal();
      });
    });

    // Paso 2: jugadores que suman cartas restantes
    const scoringEl = document.getElementById('round-players-scoring');
    scoringEl.innerHTML = '';

    const opponents = m.players.filter((p) => p.id !== roundDraft.winnerId);
    let totalRoundPts = 0;

    opponents.forEach((player) => {
      const entry = roundDraft.entries[player.id];
      const subtotal = getEntryPoints(entry);
      totalRoundPts += subtotal;

      const cardBox = document.createElement('div');
      cardBox.className = 'round-player-card';

      cardBox.innerHTML = `
        <div class="round-player-head">
          <strong>${escapeHtml(player.name)}</strong>
          <span class="round-player-subtotal" data-subtotal-for="${player.id}">${subtotal} ${escapeHtml(t('common.pts'))}</span>
        </div>
        <div class="calc-tabs">
          <button type="button" class="calc-tab-btn ${entry.tab === 'visual' ? 'active' : ''}" data-tab="visual">${escapeHtml(t('roundModal.tabVisual'))}</button>
          <button type="button" class="calc-tab-btn ${entry.tab === 'direct' ? 'active' : ''}" data-tab="direct">${escapeHtml(t('roundModal.tabDirect'))}</button>
        </div>
      `;

      // Cambio entre pestañas Visual <-> Directa sincronizadas
      cardBox.querySelectorAll('.calc-tab-btn').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const nextTab = tabBtn.dataset.tab;
          if (nextTab === 'direct' && entry.tab === 'visual') {
            entry.directScore = sumVisualCounts(entry.counts);
          }
          entry.tab = nextTab;
          renderRoundModal();
        });
      });

      if (entry.tab === 'visual') {
        CALC_GROUPS.forEach((group) => {
          const gLabel = document.createElement('div');
          gLabel.className = 'calc-group-label';
          gLabel.textContent = t(group.labelKey);
          cardBox.appendChild(gLabel);

          const grid = document.createElement('div');
          grid.className = 'calc-grid';

          group.cards.forEach((cid) => {
            const c = CARD_CATALOG.find((item) => item.id === cid);
            const count = entry.counts[cid] || 0;

            const tile = document.createElement('div');
            tile.className = `calc-tile ${count > 0 ? 'has-count' : ''}`;

            const tapBtn = document.createElement('button');
            tapBtn.type = 'button';
            tapBtn.className = 'calc-tile-tap';
            tapBtn.title = c.name[state.lang];
            tapBtn.setAttribute('aria-label', `${c.name[state.lang]} +${c.points}`);

            const thumbWrap = document.createElement('div');
            thumbWrap.className = 'calc-thumb-wrap';
            thumbWrap.appendChild(createCardVisualElement(c, c.name[state.lang], true));

            const qtyBadge = document.createElement('span');
            qtyBadge.className = `calc-qty-badge ${count > 0 ? '' : 'hidden'}`;
            qtyBadge.textContent = `×${count}`;
            thumbWrap.appendChild(qtyBadge);

            const ptsSpan = document.createElement('span');
            ptsSpan.className = 'calc-tile-pts';
            ptsSpan.textContent = `+${c.points} ${t('common.pts')}`;

            tapBtn.appendChild(thumbWrap);
            tapBtn.appendChild(ptsSpan);

            const controls = document.createElement('div');
            controls.className = 'calc-tile-controls';
            controls.innerHTML = `
              <button type="button" class="calc-minus-btn" ${count === 0 ? 'disabled' : ''} aria-label="-">−</button>
              <span class="calc-count-val">${count}</span>
              <button type="button" class="calc-plus-btn" aria-label="+">+</button>
            `;

            const minusBtn = controls.querySelector('.calc-minus-btn');
            const plusBtn = controls.querySelector('.calc-plus-btn');
            const countValEl = controls.querySelector('.calc-count-val');

            const syncTileAndTotals = () => {
              const newCount = entry.counts[cid] || 0;
              tile.classList.toggle('has-count', newCount > 0);
              qtyBadge.textContent = `×${newCount}`;
              qtyBadge.classList.toggle('hidden', newCount === 0);
              countValEl.textContent = String(newCount);
              minusBtn.disabled = newCount === 0;

              const newSub = sumVisualCounts(entry.counts);
              entry.directScore = newSub;
              const subEl = cardBox.querySelector(`[data-subtotal-for="${player.id}"]`);
              if (subEl) subEl.textContent = `${newSub} ${t('common.pts')}`;
              updateRoundPreviewTotal();
            };

            const increment = () => {
              entry.counts[cid] = (entry.counts[cid] || 0) + 1;
              syncTileAndTotals();
            };

            const decrement = () => {
              if ((entry.counts[cid] || 0) > 0) {
                entry.counts[cid] -= 1;
                syncTileAndTotals();
              }
            };

            tapBtn.addEventListener('click', increment);
            plusBtn.addEventListener('click', increment);
            minusBtn.addEventListener('click', decrement);

            tile.appendChild(tapBtn);
            tile.appendChild(controls);
            grid.appendChild(tile);
          });

          cardBox.appendChild(grid);
        });
      } else {
        const directWrap = document.createElement('div');
        directWrap.className = 'direct-entry-box';
        directWrap.innerHTML = `
          <label class="small-text muted">${escapeHtml(t('roundModal.directLabel'))}</label>
          <input type="number" class="input-field input-lg" min="0" max="5000" value="${entry.directScore}">
          <span class="unit-label">${escapeHtml(t('common.pts'))}</span>
        `;
        const numInput = directWrap.querySelector('input');
        numInput.addEventListener('input', (e) => {
          entry.directScore = Math.max(0, Number(e.target.value) || 0);
          updateRoundPreviewTotal();
          const subEl = cardBox.querySelector(`[data-subtotal-for="${player.id}"]`);
          if (subEl) subEl.textContent = `${entry.directScore} ${t('common.pts')}`;
        });
        cardBox.appendChild(directWrap);
      }

      scoringEl.appendChild(cardBox);
    });

    updateRoundPreviewTotal(totalRoundPts);
  }

  function updateRoundPreviewTotal(precomputed) {
    if (!roundDraft || !state.match) return;
    const m = state.match;
    const total =
      typeof precomputed === 'number'
        ? precomputed
        : m.players
            .filter((p) => p.id !== roundDraft.winnerId)
            .reduce((acc, p) => acc + getEntryPoints(roundDraft.entries[p.id]), 0);

    const prefix = m.mode === 'standard' ? t('roundModal.previewStd') : t('roundModal.previewInv');
    document.getElementById('round-total-preview').textContent = `${prefix} ${total} ${t('common.pts')}`;
  }

  function confirmRound() {
    if (!roundDraft || !state.match) return;
    const m = state.match;
    const winnerId = roundDraft.winnerId;
    const deltas = {};

    m.players.forEach((p) => (deltas[p.id] = 0));

    if (m.mode === 'standard') {
      let sum = 0;
      m.players.forEach((p) => {
        if (p.id !== winnerId) {
          sum += getEntryPoints(roundDraft.entries[p.id]);
        }
      });
      deltas[winnerId] = sum;
    } else {
      m.players.forEach((p) => {
        if (p.id !== winnerId) {
          deltas[p.id] = getEntryPoints(roundDraft.entries[p.id]);
        }
      });
    }

    m.players.forEach((p) => {
      p.score += deltas[p.id];
    });

    m.rounds.push({
      number: m.rounds.length + 1,
      winnerId,
      deltas
    });

    const targetReached = m.players.some((p) => p.score >= m.targetScore);
    closeModal('modal-round-score');
    roundDraft = null;

    if (targetReached && !m.winnerAnnounced) {
      m.winnerAnnounced = true;
      saveState();
      renderActiveMatch();
      showWinnerModal();
    } else {
      saveState();
      renderActiveMatch();
    }
  }

  function undoLastRound() {
    const m = state.match;
    if (!m || m.rounds.length === 0) return;
    const last = m.rounds.pop();
    m.players.forEach((p) => {
      p.score = Math.max(0, p.score - (last.deltas[p.id] || 0));
    });
    m.winnerAnnounced = false;
    saveState();
    renderActiveMatch();
  }

  function showWinnerModal() {
    const m = state.match;
    if (!m) return;
    const sorted = getSortedPlayers(m);
    const champion = sorted[0];

    const body = document.getElementById('winner-modal-body');
    body.innerHTML = `
      <div class="winner-banner">
        <div class="winner-trophy">🏆</div>
        <div class="winner-name">${escapeHtml(champion.name)}</div>
        <p class="muted small-text" style="margin-top:0.35rem;">
          ${escapeHtml(m.mode === 'standard' ? t('winnerModal.reachedStd') : t('winnerModal.reachedInv'))}
        </p>
        <p style="margin-top:0.5rem;"><strong>${champion.score} ${escapeHtml(t('common.pts'))}</strong></p>
      </div>
    `;
    openModal('modal-winner');
  }

  /* ==========================================================================
     10. MODALES & PWA INSTALL PROMPT
     ========================================================================== */
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function setupPwaInstall() {
    const installBtn = document.getElementById('btn-install-app');
    const iosBtn = document.getElementById('btn-ios-install');
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (!isStandalone) {
        installBtn.classList.remove('hidden');
        iosBtn.classList.add('hidden');
      }
    });

    installBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.classList.add('hidden');
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      installBtn.classList.add('hidden');
      iosBtn.classList.add('hidden');
    });

    // Mostrar botón de guía en iOS Safari o si no hay prompt nativo
    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    if (!isStandalone && isIos) {
      iosBtn.classList.remove('hidden');
    }

    iosBtn.addEventListener('click', () => {
      const body = document.getElementById('install-guide-body');
      body.innerHTML =
        state.lang === 'es'
          ? `
            <ol class="rule-list">
              <li>En <strong>Safari (iPhone/iPad)</strong>, toca el botón <strong>Compartir</strong> (cuadro con flecha hacia arriba).</li>
              <li>Desplázate y elige <strong>"Añadir a pantalla de inicio"</strong>.</li>
              <li>En <strong>Chrome / Edge</strong>, abre el menú ⋮ y selecciona <strong>"Instalar aplicación"</strong>.</li>
            </ol>
          `
          : `
            <ol class="rule-list">
              <li>On <strong>Safari (iPhone/iPad)</strong>, tap the <strong>Share</strong> icon.</li>
              <li>Scroll down and tap <strong>"Add to Home Screen"</strong>.</li>
              <li>On <strong>Chrome / Edge</strong>, open the ⋮ menu and tap <strong>"Install app"</strong>.</li>
            </ol>
          `;
      openModal('modal-install-guide');
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  /* ==========================================================================
     11. EVENTOS E INICIALIZACIÓN
     ========================================================================== */
  function bindEvents() {
    // Idioma ES / EN
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyI18n();
        renderScorekeeper();
        renderPokedex();
        renderRulesView();
        if (roundDraft) renderRoundModal();
      });
    });

    // Navegación
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => setView(tab.dataset.view));
    });

    // Setup de partida
    document.querySelectorAll('.mode-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.setup.mode = btn.dataset.mode;
        saveState();
        renderSetupPanel();
      });
    });

    document.getElementById('input-target-score').addEventListener('input', (e) => {
      state.setup.targetScore = Number(e.target.value) || 500;
      saveState();
      renderSetupPanel();
    });

    document.querySelectorAll('#target-presets .preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.setup.targetScore = Number(chip.dataset.target);
        saveState();
        renderSetupPanel();
      });
    });

    document.getElementById('btn-add-player').addEventListener('click', () => {
      if (state.setup.playerNames.length >= 10) return;
      const nextNum = state.setup.playerNames.length + 1;
      state.setup.playerNames.push(`${t('setup.playerPlaceholder')} ${nextNum}`);
      saveState();
      renderSetupPanel();
    });

    document.getElementById('btn-start-match').addEventListener('click', startMatch);

    // Partida activa
    document.getElementById('btn-open-round-modal').addEventListener('click', openRoundModal);
    document.getElementById('btn-confirm-round').addEventListener('click', confirmRound);
    document.getElementById('btn-undo-round').addEventListener('click', undoLastRound);

    document.getElementById('btn-new-match').addEventListener('click', () => {
      if (window.confirm(t('match.confirmNew'))) {
        state.match = null;
        saveState();
        renderScorekeeper();
      }
    });

    document.getElementById('btn-edit-target').addEventListener('click', () => {
      if (!state.match) return;
      document.getElementById('input-edit-target').value = state.match.targetScore;
      openModal('modal-edit-target');
    });

    document.querySelectorAll('[data-edit-target]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.getElementById('input-edit-target').value = chip.dataset.editTarget;
      });
    });

    document.getElementById('btn-save-target').addEventListener('click', () => {
      if (!state.match) return;
      const val = Math.max(10, Number(document.getElementById('input-edit-target').value) || 500);
      state.match.targetScore = val;
      state.match.winnerAnnounced = false;
      saveState();
      closeModal('modal-edit-target');
      renderActiveMatch();
    });

    document.getElementById('btn-rematch').addEventListener('click', () => {
      if (!state.match) return;
      state.match.players.forEach((p) => (p.score = 0));
      state.match.rounds = [];
      state.match.winnerAnnounced = false;
      saveState();
      closeModal('modal-winner');
      renderActiveMatch();
    });

    // Pokédex
    document.getElementById('pokedex-search').addEventListener('input', (e) => {
      state.pokedexQuery = e.target.value;
      renderPokedex();
    });

    document.querySelectorAll('#pokedex-filters .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.pokedexFilter = chip.dataset.filter;
        document.querySelectorAll('#pokedex-filters .filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderPokedex();
      });
    });

    // Asistente rápido FAB
    document.getElementById('fab-quick-help').addEventListener('click', () => {
      const searchInput = document.getElementById('quick-help-search');
      searchInput.value = '';
      renderQuickHelp('');
      openModal('modal-quick-help');
      setTimeout(() => searchInput.focus(), 80);
    });

    document.getElementById('quick-help-search').addEventListener('input', (e) => {
      renderQuickHelp(e.target.value);
    });

    // Cierre de modales
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => m.classList.add('hidden'));
      }
    });
  }

  function init() {
    applyI18n();
    setView(state.activeView || 'scorekeeper');
    renderScorekeeper();
    renderPokedex();
    renderRulesView();
    bindEvents();
    setupPwaInstall();
  }

  init();
})();
