import { same, type Project } from '../types'

/** Print & Signage, Social Media & Posts */
export const paper: Project[] = [
  {
    slug: 'agro-export-affichage', d: 'print', title: { fr: 'Agro Export, en grand', en: 'Agro Export, writ large' }, cover: 'agro-metro', brand: 'agro',
    sub: { fr: 'Affiches, totem, panneau, camions : la même phrase à cinq distances.', en: 'Posters, totem, billboard, lorries: the same sentence at five distances.' },
    intro: {
      fr: 'La campagne étend l’identité Agro Export à la rue et à la route. Chaque support a son temps de lecture, de quelques minutes sur un quai à deux secondes au volant.',
      en: 'The campaign takes the Agro Export identity to the street and the road. Each medium has its own reading time, from a few minutes on a platform to two seconds behind a wheel.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Agroalimentaire, export', en: 'Agri-food, export' } },
      { l: 'format', v: { fr: 'Affichage, habillage de véhicules, papeterie', en: 'Outdoor, vehicle livery, stationery' } },
      { l: 'role', v: { fr: 'Conception graphique, déclinaisons', en: 'Graphic design, adaptations' } },
      { l: 'tools', v: same('Illustrator, Photoshop, InDesign') },
    ],
    blocks: [
      { k: 'media', ids: ['agro-metro'], layout: 'full', cap: { fr: 'Trois affiches, trois accroches : The Taste of Pure Nature, From Our Fields to Your Table, Harvesting Freshness.', en: 'Three posters, three headlines: The Taste of Pure Nature, From Our Fields to Your Table, Harvesting Freshness.' } },
      { k: 'lead', p: { fr: 'Plus le support est grand, moins il y a de mots.', en: 'The larger the medium, the fewer the words.' } },
      {
        k: 'list', h: { fr: 'Hiérarchie selon la distance', en: 'Hierarchy by distance' },
        items: [
          { t: { fr: 'Au bord de la route', en: 'By the road' }, d: { fr: '« Nature’s finest to the world » en trois lignes décalées, deux fruits au trait, rien d’autre.', en: '“Nature’s finest to the world” in three staggered lines, two line-drawn fruits, nothing else.' } },
          { t: { fr: 'Sur le trottoir', en: 'On the pavement' }, d: { fr: 'L’affiche ajoute la photographie : gouttes sur l’olive, bol de câpres. L’appétit entre en jeu.', en: 'The poster adds photography: droplets on an olive, a bowl of capers. Appetite comes into play.' } },
          { t: { fr: 'Dans la main', en: 'In the hand' }, d: { fr: 'Carte, badge et sac reviennent au calme : logo, nom, une adresse.', en: 'Card, badge and bag calm down again: logo, name, one address.' } },
        ],
      },
      { k: 'media', ids: ['agro-panel', 'agro-totem'], layout: 'duo' },
      { k: 'media', ids: ['agro-poster'], layout: 'full' },
      {
        k: 'text', h: { fr: 'Des véhicules comme affiches lentes', en: 'Vehicles as slow posters' },
        p: [{
          fr: 'Sur le semi-remorque, le logo occupe le centre de la bâche et les fruits se réfugient dans l’angle. Sur le camion de ville, ils descendent en colonne sur la porte. Le blanc du véhicule est conservé : il sert de marge.',
          en: 'On the articulated lorry, the logo takes the centre of the tarpaulin and the fruit retreats to the corner. On the city truck, it runs down the door in a column. The vehicle’s white is left alone: it acts as the margin.',
        }],
      },
      { k: 'media', ids: ['agro-truck', 'agro-van'], layout: 'offset' },
      { k: 'media', ids: ['agro-card', 'agro-badge'], layout: 'duo', cap: { fr: 'Cartes de visite, badge et sac.', en: 'Business cards, badge and bag.' } },
    ],
  },
  {
    slug: 'assurance-belkahia', d: 'print', title: 'Assurance Belkahia et Fils', cover: 'belk-billboard',
    sub: { fr: 'Une ligne continue relie la papeterie, le badge et l’affiche.', en: 'One continuous line connects stationery, badge and billboard.' },
    intro: {
      fr: 'Pour une assurance familiale, l’idée est celle d’un fil qui ne se coupe pas. Rouge ou bleu, il entoure les gens, traverse les photos et sort de la page.',
      en: 'For a family insurance firm, the idea is a thread that never breaks. Red or blue, it circles people, crosses photographs and leaves the page.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Assurance', en: 'Insurance' } },
      { l: 'format', v: { fr: 'Papeterie, badges, affichage', en: 'Stationery, badges, outdoor' } },
      { l: 'role', v: { fr: 'Système graphique, mise en page', en: 'Graphic system, layout' } },
      { l: 'audience', v: { fr: 'Particuliers et petites entreprises', en: 'Households and small businesses' } },
      { l: 'tools', v: same('Illustrator, Photoshop, InDesign') },
    ],
    blocks: [
      { k: 'media', ids: ['belk-kit'], layout: 'full', cap: { fr: 'En-tête, enveloppe, carte, bloc-notes, dépliant et sticker.', en: 'Letterhead, envelope, card, notepad, leaflet and sticker.' } },
      { k: 'lead', p: { fr: 'L’assurance parle de risques. Le trait parle de lien.', en: 'Insurance talks about risk. The line talks about connection.' } },
      {
        k: 'text', h: { fr: 'Concept graphique', en: 'Graphic concept' },
        p: [{
          fr: 'Le monogramme B accueille une silhouette en mouvement. La ligne prolonge ce geste : elle dessine une boucle autour d’une poignée de main sur le dépliant, survole une porte monumentale sur le bloc-notes, et cadre l’accroche sur l’affiche.',
          en: 'The B monogram holds a figure in motion. The line extends that gesture: it loops around a handshake on the leaflet, passes over a monumental gate on the notepad, and frames the headline on the billboard.',
        }],
      },
      { k: 'media', ids: ['belk-billboard', 'belk-badge'], layout: 'offset', cap: { fr: 'L’affiche garde la ligne, le badge la remplace par des aplats.', en: 'The billboard keeps the line; the badge trades it for flat colour.' } },
      {
        k: 'palette', h: { fr: 'Couleurs relevées sur les supports', en: 'Colours sampled from the pieces' },
        colors: [
          { hex: '#1c2657', name: { fr: 'Marine', en: 'Navy' } },
          { hex: '#ed1b37', name: { fr: 'Rouge', en: 'Red' } },
          { hex: '#029bdb', name: { fr: 'Cyan', en: 'Cyan' } },
          { hex: '#ffffff', name: { fr: 'Blanc', en: 'White' } },
        ],
      },
    ],
  },
  {
    slug: 'induko-africa', d: 'print', title: 'Induko Africa', cover: 'induko-1', brand: 'induko',
    sub: { fr: 'Une brochure commerciale pour un distributeur de solutions solaires au Maroc.', en: 'A sales brochure for a distributor of solar solutions in Morocco.' },
    intro: {
      fr: 'Six familles de produits techniques, quatre pages. La brochure sert de support de conversation : le commercial l’ouvre, pointe, explique, puis la laisse.',
      en: 'Six families of technical products, four pages. The brochure supports a conversation: the salesperson opens it, points, explains, then leaves it behind.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Énergie solaire', en: 'Solar energy' } },
      { l: 'format', v: { fr: 'Dépliant quatre pages', en: 'Four-page folded brochure' } },
      { l: 'audience', v: { fr: 'Particuliers et professionnels', en: 'Households and businesses' } },
      { l: 'role', v: { fr: 'Mise en page', en: 'Layout design' } },
      { l: 'tools', v: same('InDesign, Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['induko-1'], layout: 'full' },
      {
        k: 'text', h: { fr: 'Objectif', en: 'Objective' },
        p: [{
          fr: 'Rendre clair un catalogue où se croisent onduleurs, variateurs, panneaux, projecteurs et bornes de recharge. Le lecteur doit trouver son produit sans connaître son nom exact.',
          en: 'Bring clarity to a catalogue that mixes inverters, variable-speed drives, panels, floodlights and charging stations. Readers should find their product without knowing its exact name.',
        }],
      },
      {
        k: 'list', h: { fr: 'Mise en page', en: 'Layout' },
        items: [
          { t: { fr: 'Une couverture qui résume', en: 'A cover that sums up' }, d: { fr: 'Six vignettes présentent toute l’offre avant même d’ouvrir.', en: 'Six thumbnails present the whole range before you open it.' } },
          { t: { fr: 'Un module répété', en: 'A repeating module' }, d: { fr: 'Titre en pastille bleue, photo encadrée, texte court. L’alternance gauche-droite évite l’effet tableau.', en: 'Title in a blue pill, framed photo, short text. Alternating left and right avoids the spreadsheet look.' } },
          { t: { fr: 'Une courbe solaire', en: 'A solar curve' }, d: { fr: 'L’arc jaune traverse les pages et relie le bleu institutionnel au sujet : la lumière.', en: 'The yellow arc runs across the pages and links the corporate blue to the subject: light.' } },
        ],
      },
    ],
  },
  {
    slug: 'deux-cartes', d: 'print', title: 'Rosella / Induko', cover: 'cards-1', brand: 'rosella',
    sub: { fr: 'Deux cartes de visite, un même format, deux façons de serrer la main.', en: 'Two business cards, one format, two ways of shaking hands.' },
    intro: {
      fr: 'Présentées ensemble, ces deux cartes montrent ce que quelques centimètres carrés peuvent dire d’une bijouterie et d’un distributeur solaire.',
      en: 'Shown together, these two cards reveal how much a few square centimetres can say about a jeweller and a solar distributor.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Joaillerie, énergie', en: 'Jewellery, energy' } },
      { l: 'format', v: { fr: 'Cartes de visite recto verso', en: 'Double-sided business cards' } },
      { l: 'role', v: { fr: 'Mise en page, mise en situation', en: 'Layout, mockup' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['cards-1'], layout: 'full' },
      {
        k: 'list', h: { fr: 'Même contrainte, deux réponses', en: 'Same constraint, two answers' },
        items: [
          { t: same('Rosella'), d: { fr: 'Fond bordeaux, filet clair, signature en haut. Au verso, la rosace passe en filigrane derrière les coordonnées, comme un poinçon.', en: 'Burgundy ground, pale rule, tagline on top. On the back, the rosette sits behind the contact details like a hallmark.' } },
          { t: same('Induko Africa'), d: { fr: 'Aplat bleu, logo centré. Au verso, un filet vertical sépare la personne des coordonnées : on cherche un numéro, on le trouve.', en: 'Flat blue, centred logo. On the back, a vertical rule separates the person from the contact details: you look for a number, you find it.' } },
        ],
      },
      { k: 'text', h: { fr: 'La mise en situation', en: 'The mockup' }, p: [{ fr: 'Les traits de coupe et la bande de contrôle couleur autour des piles rappellent l’atelier d’impression. La présentation parle du métier autant que des marques.', en: 'Crop marks and a colour control strip around the stacks recall the print shop. The presentation speaks about the craft as much as the brands.' }] },
    ],
  },
  {
    slug: 'gala-papeterie', d: 'print', title: { fr: 'Gala, la papeterie', en: 'Gala, stationery' }, cover: 'gala-cards', brand: 'gala',
    sub: { fr: 'Cartes, carnet, en-tête et stickers pour la chocolaterie.', en: 'Cards, notebook, letterhead and stickers for the chocolate house.' },
    intro: {
      fr: 'L’identité Gala quitte la charte et passe sur le papier. Les cartes sont photographiées sur un drapé, les stickers se décollent, la marque devient une matière.',
      en: 'The Gala identity leaves the guidelines and lands on paper. Cards sit on draped cloth, stickers peel away, and the brand becomes a material.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Chocolaterie', en: 'Chocolate' } },
      { l: 'format', v: { fr: 'Papeterie, cartes, stickers', en: 'Stationery, cards, stickers' } },
      { l: 'role', v: { fr: 'Déclinaison de l’identité', en: 'Identity roll-out' } },
      { l: 'tools', v: same('Illustrator, Photoshop, InDesign') },
    ],
    blocks: [
      { k: 'media', ids: ['gala-cards'], layout: 'full', cap: { fr: 'Le monogramme agrandi déborde de la carte et devient un motif d’arches.', en: 'Enlarged, the monogram runs off the card and turns into a pattern of arches.' } },
      { k: 'media', ids: ['gala-stationery', 'gala-stickers'], layout: 'duo' },
      {
        k: 'list', h: { fr: 'Détails de production', en: 'Production details' },
        items: [
          { t: { fr: 'Formats de stickers', en: 'Sticker formats' }, d: { fr: '30 × 30 mm, 35 × 20 mm et 25 × 25 mm, en carré, rectangle ou rond.', en: '30 × 30 mm, 35 × 20 mm and 25 × 25 mm, as squares, rectangles or circles.' } },
          { t: { fr: 'Le cadre', en: 'The frame' }, d: { fr: 'Une bordure poudrée ou noire protège le logo sur tous les fonds et rappelle le carré du coffret.', en: 'A powder or black border protects the logo on any background and echoes the square on the box.' } },
          { t: { fr: 'La tranche chocolat', en: 'The chocolate edge' }, d: { fr: 'Une fine bande photographique court sur le bord des cartes : le produit, juste assez.', en: 'A thin photographic strip runs along the edge of the cards: the product, just enough of it.' } },
        ],
      },
    ],
  },
  {
    slug: 'fix-li', d: 'print', title: 'FIX لي', cover: 'fixli-1',
    sub: { fr: 'Un F fait d’outils, un nom à moitié anglais, à moitié arabe.', en: 'An F made of tools, a name half English, half Arabic.' },
    intro: {
      fr: 'Le nom fait un jeu de mots : « fix » en anglais, « li » en arabe, soit « répare-moi ça ». Le logo répond avec la même franchise en construisant sa lettre avec un marteau, un tournevis et une clé.',
      en: 'The name is a pun: “fix” in English, “li” in Arabic, so roughly “fix it for me”. The logo is just as direct, building its letter from a hammer, a screwdriver and a spanner.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Réparation, services à domicile', en: 'Repairs, home services' } },
      { l: 'format', v: { fr: 'Logotype, enseigne en relief', en: 'Logotype, raised sign' } },
      { l: 'role', v: { fr: 'Création du logo, mise en situation', en: 'Logo design, mockup' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['fixli-1'], layout: 'full' },
      { k: 'lead', p: { fr: 'Chaque branche de la lettre se termine par un outil.', en: 'Each arm of the letter ends in a tool.' } },
      {
        k: 'text', h: { fr: 'Construction', en: 'Construction' },
        p: [{
          fr: 'Le tournevis prolonge le fût, la clé remplace la barre médiane, le marteau vient coiffer l’ensemble. Les trois objets partagent les mêmes angles droits et la même épaisseur, ce qui permet à la forme de rester une lettre avant d’être une illustration.',
          en: 'The screwdriver extends the stem, the spanner replaces the middle bar, the hammer caps the whole. All three share the same right angles and thickness, so the shape stays a letter before it becomes an illustration.',
        }],
      },
      {
        k: 'text', h: { fr: 'Matière', en: 'Material' },
        p: [{
          fr: 'La mise en situation pose le logo en métal usé sur un mur de béton. Elle vérifie qu’il tient en relief, avec ombres et chanfreins, comme une vraie enseigne d’atelier.',
          en: 'The mockup sets the logo in worn metal on a concrete wall. It checks that the mark holds up in relief, with shadows and bevels, like a real workshop sign.',
        }],
      },
    ],
  },

  {
    slug: 'vox-alumni', d: 'social', title: 'Vox Alumni', cover: 'vox-1',
    sub: { fr: 'CNTRL+Z : une nouvelle voix pour celles et ceux qui ont changé de route.', en: 'CNTRL+Z: a new voice for people who changed course.' },
    intro: {
      fr: 'Visuel de lancement pour un projet audio de l’ENSAD qui donne la parole aux anciens. Le raccourci clavier « annuler » devient une promesse : on peut revenir en arrière et recommencer.',
      en: 'Launch visual for an ENSAD audio project giving alumni a voice. The “undo” shortcut becomes a promise: you can go back and start again.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Projet d’équipe, ENSAD', en: 'Team project, ENSAD' } },
      { l: 'format', v: { fr: 'Publication carrée 1080 × 1080', en: 'Square post, 1080 × 1080' } },
      { l: 'team', v: { fr: 'Équipe de cinq', en: 'Team of five' } },
      { l: 'audience', v: { fr: 'Étudiants et anciens de l’école', en: 'Students and alumni' } },
    ],
    blocks: [
      { k: 'media', ids: ['vox-1'], layout: 'full' },
      { k: 'lead', p: { fr: 'Nouvelle voix, nouvelle vie.', en: 'New voice, new life.' } },
      {
        k: 'list', h: { fr: 'Direction artistique', en: 'Art direction' },
        items: [
          { t: { fr: 'Des étiquettes de travers', en: 'Crooked labels' }, d: { fr: 'Trois bandeaux collés de biais, comme des notes posées en vitesse sur un écran. Le titre penche, il vit.', en: 'Three strips stuck on at an angle, like notes slapped on a screen. The title leans; it is alive.' } },
          { t: { fr: 'Un câble qui écrit', en: 'A cable that writes' }, d: { fr: 'La boucle blanche part du micro et entoure le titre. Elle guide l’œil dans l’ordre voulu.', en: 'The white loop leaves the microphone and circles the title. It leads the eye in the intended order.' } },
          { t: { fr: 'Du grain', en: 'Grain' }, d: { fr: 'Une texture imprimée casse l’aplat numérique et réchauffe un bleu très électrique.', en: 'A printed texture breaks the digital flatness and warms up a very electric blue.' } },
        ],
      },
      {
        k: 'credits', rows: [
          { role: { fr: 'Réalisation', en: 'Created by' }, names: 'Hamza Jabri, Islam Moutib, Asmae Badaoui, Kenza Mohcine, Manar Jebylou' },
          { role: { fr: 'École', en: 'School' }, names: 'ENSAD, Université Hassan II de Casablanca' },
        ],
      },
    ],
  },
  {
    slug: 'com-par-magie', d: 'social', title: 'Com’Par Magie', cover: 'cpm-f5',
    sub: { fr: 'Six publications pour une agence qui veut faire rafraîchir les cerveaux.', en: 'Six posts for an agency that wants to refresh a few brains.' },
    intro: {
      fr: 'Une série pour les réseaux de l’agence Com’Par Magie, à Témara. Jaune, bleu nuit, une idée par image : chaque post doit se comprendre avant que le pouce ne reparte.',
      en: 'A series for the social channels of Com’Par Magie, an agency in Témara. Yellow, midnight blue, one idea per image: each post has to land before the thumb moves on.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Agence de communication', en: 'Communication agency' } },
      { l: 'format', v: { fr: 'Publications carrées et portrait', en: 'Square and portrait posts' } },
      { l: 'role', v: { fr: 'Conception visuelle', en: 'Visual design' } },
      { l: 'audience', v: { fr: 'Marques et entrepreneurs', en: 'Brands and entrepreneurs' } },
      { l: 'tools', v: same('Photoshop, Illustrator') },
    ],
    blocks: [
      { k: 'media', ids: ['cpm-f5', 'cpm-refresh'], layout: 'duo', cap: { fr: 'La même idée en deux gestes : la touche F5 et le clic droit.', en: 'The same idea in two gestures: the F5 key and the right-click.' } },
      { k: 'lead', p: { fr: 'Un cerveau qui rame, une touche F5. La blague est comprise sans légende.', en: 'A lagging brain, an F5 key. The joke lands without a caption.' } },
      {
        k: 'text', h: { fr: 'Stratégie de contenu', en: 'Content strategy' },
        p: [{
          fr: 'La série alterne trois registres : l’humour qui attire, le conseil qui retient, la prise de parole qui donne une personnalité. Le logo et les deux couleurs suffisent à relier des images très différentes.',
          en: 'The series rotates through three registers: humour to attract, advice to retain, and a point of view to build personality. The logo and two colours are enough to tie very different images together.',
        }],
      },
      { k: 'media', ids: ['cpm-360', 'cpm-why', 'cpm-logos'], layout: 'grid', cap: { fr: 'Présentation de l’agence, conseil de marque, culture graphique.', en: 'Agency introduction, brand advice, design culture.' } },
      { k: 'media', ids: ['cpm-8mars'], layout: 'tall', cap: { fr: '8 mars. Le W de « women » s’ouvre sur le portrait d’une femme amazighe du Moyen Atlas, sur le mot arabe « المرأة ».', en: 'March 8. The W of “women” opens onto the portrait of an Amazigh woman from the Middle Atlas, over the Arabic word “المرأة”.' } },
      {
        k: 'text', h: { fr: 'Le 8 mars, autrement', en: 'March 8, another way' },
        p: [{
          fr: 'Pas de fleur ni de rose pastel. Le post choisit un visage tatoué, des lunettes noires, et croise deux alphabets. La lettre sert de fenêtre : c’est la femme qui regarde, et le mot qui l’encadre.',
          en: 'No flowers, no pastel pink. The post picks a tattooed face and dark glasses, and crosses two alphabets. The letter acts as a window: the woman does the looking, and the word frames her.',
        }],
      },
    ],
  },
  {
    slug: 'agro-export-social', d: 'social', title: { fr: 'Agro Export, le feed', en: 'Agro Export, the feed' }, cover: 'agro-feed', brand: 'agro',
    sub: { fr: 'Trois posts pour prouver qu’une charte d’export peut aussi donner faim.', en: 'Three posts proving that an export brand can also make you hungry.' },
    intro: {
      fr: 'Les accroches de la campagne passent au format carré. Le système reste le même : un titre gras, un fruit, une couleur de fond.',
      en: 'The campaign headlines move to a square format. The system stays the same: a heavy headline, a fruit, a background colour.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Agroalimentaire', en: 'Agri-food' } },
      { l: 'format', v: { fr: 'Trois publications Instagram', en: 'Three Instagram posts' } },
      { l: 'role', v: { fr: 'Déclinaison sociale de l’identité', en: 'Social roll-out of the identity' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['agro-feed'], layout: 'full' },
      {
        k: 'list', h: { fr: 'Trois posts, trois dosages', en: 'Three posts, three mixes' },
        items: [
          { t: { fr: 'Tout graphique', en: 'All graphic' }, d: { fr: 'Fond vert et câpre orange au trait. Le post s’installe comme une affiche.', en: 'Green ground and an orange line-drawn caper. The post sits there like a poster.' } },
          { t: { fr: 'Moitié-moitié', en: 'Half and half' }, d: { fr: 'La photo d’olives occupe le haut, l’aplat bleu le bas, le titre fait le joint.', en: 'Olive photography on top, flat blue below, and the headline bridges the two.' } },
          { t: { fr: 'Tout produit', en: 'All product' }, d: { fr: 'Trois citrons détourés sur vert d’eau. Le texte passe devant, l’odeur est presque là.', en: 'Three cut-out lemons on water green. The text sits in front; you can almost smell them.' } },
        ],
      },
      { k: 'text', h: { fr: 'Cohérence', en: 'Consistency' }, p: [{ fr: 'Logo en haut à gauche, texte court en haut à droite, adresse en bas : la grille ne bouge jamais. Ce sont la couleur et le fruit qui créent la variété dans le profil.', en: 'Logo top left, short text top right, web address at the bottom: the grid never moves. Colour and fruit create the variety across the profile.' }] },
    ],
  },
]
