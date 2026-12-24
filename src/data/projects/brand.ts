import { same, type Project } from '../types'

/** Branding, Packaging */
export const brand: Project[] = [
  {
    slug: 'agro-export', d: 'branding', title: 'Agro Export', cover: 'agro-line', brand: 'agro',
    sub: { fr: 'Des champs à la table : l’identité d’un exportateur d’olives, de câpres et de citrons.', en: 'From field to table: the identity of an exporter of olives, capers and lemons.' },
    intro: {
      fr: 'Un bourgeon de câprier dans un cercle, un vert profond, des fruits dessinés d’un seul trait. L’identité doit rassurer un acheteur professionnel et rester assez vive pour une affiche ou un post.',
      en: 'A caper bud inside a circle, a deep green, fruit drawn in a single line. The identity has to reassure a professional buyer and stay lively enough for a poster or a post.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Agroalimentaire, export', en: 'Agri-food, export' } },
      { l: 'format', v: { fr: 'Identité visuelle complète', en: 'Full visual identity' } },
      { l: 'role', v: { fr: 'Direction artistique, logo, système graphique', en: 'Art direction, logo, graphic system' } },
      { l: 'audience', v: { fr: 'Importateurs et distributeurs, puis grand public', en: 'Importers and distributors, then the general public' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['agro-logo'], layout: 'full', cap: { fr: 'Version positive et version réservée. Le signe garde la même graisse que les lettres.', en: 'Positive and reversed versions. The mark keeps the same weight as the lettering.' } },
      { k: 'lead', p: { fr: 'Une marque d’export voyage sur des surfaces que personne ne choisit : tôle ondulée, carton, bâche. Le logo est dessiné pour elles.', en: 'An export brand travels on surfaces nobody picks: corrugated steel, cardboard, tarpaulin. The logo is drawn for them.' } },
      {
        k: 'text', h: { fr: 'Positionnement', en: 'Positioning' },
        p: [{
          fr: 'Le secteur hésite souvent entre deux clichés, le terroir nostalgique et la froideur logistique. Agro Export prend place entre les deux : des portraits de récolte en lumière naturelle, et un caractère gras étroit qui parle comme une étiquette de fret.',
          en: 'The sector tends to swing between two clichés, nostalgic farmland and cold logistics. Agro Export sits between them: harvest portraits in natural light, and a heavy condensed typeface that speaks like a freight label.',
        }],
      },
      { k: 'media', ids: ['agro-line'], layout: 'full', cap: { fr: 'Trois accroches, trois produits, trois couleurs d’accent.', en: 'Three headlines, three products, three accent colours.' } },
      {
        k: 'list', h: { fr: 'Le système', en: 'The system' },
        items: [
          { t: { fr: 'Le signe', en: 'The mark' }, d: { fr: 'Un bourgeon et une feuille contenus dans un arc ouvert. L’ouverture à droite suggère le départ.', en: 'A bud and a leaf held in an open arc. The opening on the right suggests departure.' } },
          { t: { fr: 'Le trait', en: 'The line' }, d: { fr: 'Olive, câpre et citron sont tracés à épaisseur constante. Agrandis et rognés, ils deviennent des motifs ; petits, des pictogrammes.', en: 'Olive, caper and lemon are drawn at constant thickness. Enlarged and cropped they become patterns; small, they are pictograms.' } },
          { t: { fr: 'Le contraste', en: 'The contrast' }, d: { fr: 'Le vert foncé porte la marque. Jaune, orange et bleu ciel réveillent les supports de campagne sans jamais toucher le logo.', en: 'Dark green carries the brand. Yellow, orange and sky blue wake up campaign pieces and never touch the logo.' } },
        ],
      },
      {
        k: 'palette', h: { fr: 'Palette', en: 'Palette' },
        colors: [
          { hex: '#01614e', name: { fr: 'Vert feuille', en: 'Leaf green' } },
          { hex: '#d7ecde', name: { fr: 'Vert d’eau', en: 'Water green' } },
          { hex: '#ede834', name: { fr: 'Citron', en: 'Lemon' } },
          { hex: '#f46e2a', name: { fr: 'Orange', en: 'Orange' } },
          { hex: '#6cd5fb', name: { fr: 'Ciel', en: 'Sky' } },
        ],
      },
      { k: 'media', ids: ['agro-container', 'agro-wall'], layout: 'duo', cap: { fr: 'Sur tôle ondulée, le logo reste lisible malgré le relief.', en: 'On corrugated steel, the logo stays legible despite the relief.' } },
      { k: 'media', ids: ['agro-polo', 'agro-key'], layout: 'offset', cap: { fr: 'Vêtements de travail et objets : le trait descend du mur au tissu.', en: 'Workwear and objects: the line moves from wall to fabric.' } },
    ],
  },
  {
    slug: 'gala', d: 'branding', title: 'Gala', cover: 'gala-1', brand: 'gala',
    sub: { fr: 'Le Gala du Chocolat : une chocolaterie habillée pour le soir.', en: 'Le Gala du Chocolat: a chocolate house dressed for the evening.' },
    intro: {
      fr: 'Deux G entrelacés comme les maillons d’un bijou, un bordeaux profond, des coups de pinceau qui rappellent le chocolat fondu. L’identité traite chaque boîte comme une invitation.',
      en: 'Two interlocking Gs like links in a piece of jewellery, a deep burgundy, brushstrokes that recall melted chocolate. The identity treats each box as an invitation.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Chocolaterie haut de gamme', en: 'Premium chocolate' } },
      { l: 'format', v: { fr: 'Charte graphique', en: 'Brand guidelines' } },
      { l: 'role', v: { fr: 'Identité visuelle, charte, applications', en: 'Visual identity, guidelines, applications' } },
      { l: 'audience', v: { fr: 'Amateurs de chocolat, cadeaux et occasions', en: 'Chocolate lovers, gifts and occasions' } },
      { l: 'tools', v: same('Illustrator, Photoshop, InDesign') },
    ],
    blocks: [
      { k: 'media', ids: ['gala-1'], layout: 'full', cap: { fr: 'Enseigne, logotypes, construction, grille de tailles et typographies.', en: 'Shop sign, logotypes, construction, size grid and typefaces.' } },
      { k: 'lead', p: { fr: '« L’alliance du plaisir et du prestige » : la phrase de la charte a servi de règle pour chaque décision.', en: '“The union of pleasure and prestige”: the line from the guidelines became the rule for every decision.' } },
      {
        k: 'text', h: { fr: 'Concept', en: 'Concept' },
        p: [{
          fr: 'Le mot gala évoque une soirée, une tenue, une lumière basse. L’identité prend cette idée au sérieux : peu de couleurs, beaucoup de noir, et un monogramme qui se comporte comme un sceau. Il peut vivre seul, en lumière sur une façade ou en creux sur un couvercle.',
          en: 'The word gala suggests an evening, an outfit, low light. The identity takes that idea seriously: few colours, plenty of black, and a monogram that behaves like a seal. It can live alone, lit on a shopfront or debossed on a lid.',
        }],
      },
      {
        k: 'palette', h: { fr: 'Couleurs de la charte', en: 'Brand colours' },
        colors: [
          { hex: '#831d35', name: { fr: 'Bordeaux', en: 'Burgundy' } },
          { hex: '#000000', name: { fr: 'Noir', en: 'Black' } },
          { hex: '#f4e0d7', name: { fr: 'Poudre', en: 'Powder' } },
          { hex: '#ffffff', name: { fr: 'Blanc', en: 'White' } },
        ],
      },
      {
        k: 'list', h: { fr: 'Décisions', en: 'Decisions' },
        items: [
          { t: { fr: 'Des lettres rondes', en: 'Round letters' }, d: { fr: 'Le logotype en Rondana adoucit le noir et le bordeaux. La gourmandise passe par la courbe.', en: 'The Rondana logotype softens the black and burgundy. Indulgence comes through the curve.' } },
          { t: { fr: 'Une matière signature', en: 'A signature texture' }, d: { fr: 'Les diagonales peintes reviennent sur la papeterie, les carnets et les fonds. Elles identifient la marque même sans logo.', en: 'Painted diagonals return on stationery, notebooks and backgrounds. They identify the brand even without the logo.' } },
          { t: { fr: 'Une grille de tailles', en: 'A size grid' }, d: { fr: 'La charte prévoit le logo du très petit au très grand, parce qu’un chocolat se signe parfois sur 25 millimètres.', en: 'The guidelines plan the logo from tiny to very large, because a chocolate sometimes has to be signed on 25 millimetres.' } },
        ],
      },
      { k: 'media', ids: ['gala-2'], layout: 'full', cap: { fr: 'Codes couleur, versions monochromes, cartes, papeterie, stickers et boîtes.', en: 'Colour codes, monochrome versions, cards, stationery, stickers and boxes.' } },
    ],
  },
  {
    slug: 'rosella', d: 'branding', title: 'Rosella', cover: 'rosella-1', brand: 'rosella',
    sub: { fr: 'L’élégance intemporelle : une rosace gravée pour une marque de bijoux.', en: 'Timeless elegance: an engraved rosette for a jewellery brand.' },
    intro: {
      fr: 'Le nom contient la rose, le symbole la dessine sans l’illustrer. Une rosace symétrique, taillée comme un sertissage, qui fonctionne en or, en blanc ou gravée dans la pierre.',
      en: 'The name holds the rose; the symbol draws it without illustrating it. A symmetrical rosette, cut like a stone setting, that works in gold, in white or engraved in stone.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Bijouterie, joaillerie', en: 'Jewellery' } },
      { l: 'format', v: { fr: 'Moodboard et logotype', en: 'Moodboard and logotype' } },
      { l: 'role', v: { fr: 'Identité visuelle', en: 'Visual identity' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['rosella-1'], layout: 'tall', cap: { fr: 'Planche d’univers : logotype, palette, matières, symboles et applications.', en: 'World board: logotype, palette, materials, symbols and applications.' } },
      { k: 'lead', p: { fr: 'Un bijou se transmet. Le logo devait avoir l’air d’avoir déjà été porté.', en: 'Jewellery is handed down. The logo had to look as if it had already been worn.' } },
      {
        k: 'text', h: { fr: 'Personnalité de marque', en: 'Brand personality' },
        p: [{
          fr: 'Raffinée, délicate, moderne sans suivre la mode. La planche associe drapés clairs, or torsadé et pierre taillée pour fixer le ton avant tout dessin de support.',
          en: 'Refined, delicate, modern without chasing fashion. The board pairs pale drapery, twisted gold and cut stone to set the tone before any application is designed.',
        }],
      },
      {
        k: 'list', h: { fr: 'Le logotype', en: 'The logotype' },
        items: [
          { t: { fr: 'La rosace', en: 'The rosette' }, d: { fr: 'Quatre arcs opposés forment une fleur et un fermoir. La symétrie permet de la frapper, de la graver ou d’en faire un motif.', en: 'Four opposing arcs form both a flower and a clasp. Symmetry means it can be stamped, engraved or repeated as a pattern.' } },
          { t: { fr: 'La lettre', en: 'The lettering' }, d: { fr: 'Un romain à fort contraste, au R ample. Les pleins et déliés reprennent l’éclat d’une facette.', en: 'A high-contrast roman with a generous R. Thick and thin strokes echo light on a facet.' } },
          { t: { fr: 'La palette', en: 'The palette' }, d: { fr: 'Bordeaux et or pâle, deux tons que l’on retrouve dans un écrin et ce qu’il contient.', en: 'Burgundy and pale gold, the two tones you find in a jewel case and in what it holds.' } },
        ],
      },
    ],
  },
  {
    slug: 'temara-enseigne', d: 'branding', title: 'Témara Enseigne', cover: 'temara-2', brand: 'temara',
    sub: { fr: 'Une charte complète pour un fabricant d’enseignes : le T et le E partagent la même barre.', en: 'Full guidelines for a sign maker: the T and the E share the same bar.' },
    intro: {
      fr: 'Un fabricant d’enseignes est jugé d’abord sur la sienne. Le monogramme emboîte les deux initiales dans un seul mouvement incliné, facile à découper, à éclairer et à poser.',
      en: 'A sign maker is judged first by its own sign. The monogram locks both initials into one slanted movement that is easy to cut, light and mount.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Enseignes, communication visuelle', en: 'Signage, visual communication' } },
      { l: 'format', v: { fr: 'Charte graphique', en: 'Brand guidelines' } },
      { l: 'date', v: { fr: 'Mai 2025', en: 'May 2025' } },
      { l: 'role', v: { fr: 'Logo, charte, supports de communication', en: 'Logo, guidelines, communication materials' } },
      { l: 'tools', v: same('Illustrator, InDesign') },
    ],
    blocks: [
      { k: 'media', ids: ['temara-1'], layout: 'full', cap: { fr: 'Logotype, typographie, palette, interdits et couleurs primaires.', en: 'Logotype, typography, palette, misuse rules and primary colours.' } },
      { k: 'lead', p: { fr: 'La charte est pensée comme un mode d’emploi : quelqu’un qui n’a jamais vu la marque doit pouvoir l’appliquer sans appeler.', en: 'The guidelines read like a manual: someone who has never seen the brand should be able to apply it without calling.' } },
      {
        k: 'list', h: { fr: 'Règles d’usage', en: 'Rules of use' },
        items: [
          { t: { fr: 'Taille minimale', en: 'Minimum size' }, d: { fr: '2 cm de large en impression, 150 pixels à l’écran.', en: '2 cm wide in print, 150 pixels on screen.' } },
          { t: { fr: 'Zone de protection', en: 'Clear space' }, d: { fr: 'Un espace libre égal à 10 % de la hauteur du logo, sur les quatre côtés.', en: 'Free space equal to 10% of the logo’s height, on all four sides.' } },
          { t: { fr: 'Interdits', en: 'Misuse' }, d: { fr: 'Pas de texte ajouté, pas de rotation, pas de version trop petite. Trois schémas suffisent.', en: 'No added text, no rotation, no undersized version. Three diagrams are enough.' } },
        ],
      },
      {
        k: 'palette', h: { fr: 'Palette de la charte', en: 'Guideline palette' },
        p: { fr: 'Le bleu vif porte l’innovation et la confiance, les neutres assurent la lecture.', en: 'The bright blue stands for innovation and trust; the neutrals look after readability.' },
        colors: [
          { hex: '#0074ff', name: { fr: 'Bleu vif', en: 'Bright blue' } },
          { hex: '#1a1a1a', name: { fr: 'Anthracite', en: 'Charcoal' } },
          { hex: '#7a7a7a', name: { fr: 'Gris', en: 'Grey' } },
          { hex: '#e8e8e8', name: { fr: 'Gris clair', en: 'Light grey' } },
          { hex: '#ffffff', name: { fr: 'Blanc', en: 'White' } },
        ],
      },
      { k: 'media', ids: ['temara-2'], layout: 'full', cap: { fr: 'Carte de visite, dépliant, en-tête, affiche et flyer.', en: 'Business card, leaflet, letterhead, poster and flyer.' } },
      {
        k: 'text', h: { fr: 'Des supports qui bougent', en: 'Materials that move' },
        p: [{
          fr: 'Zigzags, étoiles et points donnent du rythme aux documents. Ils restent en bord de page, le message garde le centre : « Votre besoin, notre engagement ».',
          en: 'Zigzags, stars and dots give the documents rhythm. They stay at the edges, leaving the centre to the message: “Your need, our commitment”.',
        }],
      },
    ],
  },
  {
    slug: 'full-industry', d: 'branding', title: 'Full Industry', cover: 'full-1',
    sub: { fr: 'Un F taillé comme une pièce de métal, qui se lit aussi comme une flèche.', en: 'An F cut like a metal part that also reads as an arrow.' },
    intro: {
      fr: 'Charte graphique pour une entreprise spécialisée dans la conception et la fabrication de solutions de signalétique. Le signe doit évoquer la découpe, la précision et l’orientation.',
      en: 'Brand guidelines for a company that designs and manufactures signage solutions. The mark had to suggest cutting, precision and direction.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Signalétique, fabrication', en: 'Signage, manufacturing' } },
      { l: 'format', v: { fr: 'Charte graphique', en: 'Brand guidelines' } },
      { l: 'date', v: same('2024') },
      { l: 'role', v: { fr: 'Logo et charte', en: 'Logo and guidelines' } },
      { l: 'tools', v: same('Illustrator, InDesign') },
    ],
    blocks: [
      { k: 'media', ids: ['full-1'], layout: 'full', cap: { fr: 'Couverture de la charte et aperçu des pages : recherches, composition, tracé, versions, tailles.', en: 'Guidelines cover with page previews: research, composition, construction, versions, sizes.' } },
      { k: 'lead', p: { fr: 'La signalétique sert à indiquer une direction. Le logo commence par en prendre une.', en: 'Signage exists to point the way. The logo starts by doing just that.' } },
      {
        k: 'flow', h: { fr: 'Le chemin vers le signe', en: 'The road to the mark' },
        nodes: [
          { t: { fr: 'Recherches graphiques', en: 'Graphic research' }, d: { fr: 'Quatre pistes à partir des initiales, pleines, découpées ou encadrées.', en: 'Four routes based on the initials: solid, cut out or framed.' } },
          { t: { fr: 'Composition et concept', en: 'Composition and concept' }, d: { fr: 'Le F retenu devient une flèche en deux pièces.', en: 'The chosen F becomes a two-part arrow.' } },
          { t: { fr: 'Tracé', en: 'Construction' }, d: { fr: 'Angles et points d’ancrage posés sur une grille.', en: 'Angles and anchor points set on a grid.' } },
          { t: { fr: 'Versions', en: 'Versions' }, d: { fr: 'Horizontale, verticale, symbole seul.', en: 'Horizontal, vertical, symbol only.' } },
          { t: { fr: 'Tailles', en: 'Sizes' }, d: { fr: 'Une taille minimale définie sur format A4.', en: 'A minimum size defined on an A4 page.' } },
        ],
      },
      {
        k: 'text', h: { fr: 'Forme et couleur', en: 'Shape and colour' },
        p: [{
          fr: 'Les pans coupés à 45 degrés rappellent la tôle pliée et le découpage numérique. L’orange de sécurité, familier des ateliers et des chantiers, isole le symbole ; le nom en noir très gras reste sobre à côté.',
          en: 'The 45-degree cuts recall folded sheet metal and digital cutting. Safety orange, familiar from workshops and building sites, singles out the symbol; the name, in heavy black, stays plain beside it.',
        }],
      },
      {
        k: 'palette', h: { fr: 'Palette', en: 'Palette' },
        colors: [{ hex: '#df542e', name: { fr: 'Orange atelier', en: 'Workshop orange' } }, { hex: '#1c1a19', name: { fr: 'Noir', en: 'Black' } }, { hex: '#ffffff', name: { fr: 'Blanc', en: 'White' } }],
      },
    ],
  },

  {
    slug: 'agro-export-packaging', d: 'packaging', title: { fr: 'Agro Export, l’emballage', en: 'Agro Export, packaging' }, cover: 'agro-pouch', brand: 'agro',
    sub: { fr: 'Une pochette pour la vente, un carton pour la palette.', en: 'A pouch for retail, a carton for the pallet.' },
    intro: {
      fr: 'Deux emballages, deux métiers. La pochette kraft doit donner envie, le carton doit être compris par un cariste. La même identité sert les deux sans se diluer.',
      en: 'Two packages, two jobs. The kraft pouch has to tempt; the carton has to make sense to a forklift driver. One identity serves both without getting diluted.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Agroalimentaire', en: 'Agri-food' } },
      { l: 'format', v: { fr: 'Pochette à rabat, carton d’export', en: 'Flap pouch, export carton' } },
      { l: 'role', v: { fr: 'Design packaging, mise en situation', en: 'Packaging design, mockups' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['agro-pouch'], layout: 'full' },
      {
        k: 'text', h: { fr: 'La pochette', en: 'The pouch' },
        p: [{
          fr: 'Le vert couvre toute la surface, le rabat clair porte le logo comme une étiquette de vêtement. Le trait jaune change avec le produit, câpres ou olives, et déborde volontairement du bord : deux pochettes côte à côte forment une frise.',
          en: 'Green covers the whole surface, and the pale flap carries the logo like a clothing label. The yellow line changes with the product, capers or olives, and deliberately runs off the edge: two pouches side by side form a frieze.',
        }],
      },
      { k: 'media', ids: ['agro-box'], layout: 'tall', cap: { fr: 'Empilés, les bandeaux verts s’alignent et la marque se répète sur toute la hauteur de la palette.', en: 'Stacked, the green bands line up and the brand repeats up the full height of the pallet.' } },
      {
        k: 'list', h: { fr: 'Le carton', en: 'The carton' },
        items: [
          { t: { fr: 'Une seule encre', en: 'A single ink' }, d: { fr: 'Le vert sur blanc limite l’impression à une couleur, un choix courant pour l’expédition.', en: 'Green on white keeps printing to one colour, a common choice for shipping.' } },
          { t: { fr: 'L’angle comme façade', en: 'The corner as a front' }, d: { fr: 'Le bandeau tourne autour de l’arête. La marque reste visible quel que soit le sens de chargement.', en: 'The band wraps the edge. The brand stays visible whichever way the box is loaded.' } },
          { t: { fr: 'Les informations à part', en: 'Information set apart' }, d: { fr: 'QR codes, code-barres et pictogrammes de manutention sont regroupés à droite, dans une zone technique.', en: 'QR codes, barcode and handling pictograms are grouped on the right in a technical area.' } },
        ],
      },
    ],
  },
  {
    slug: 'gala-coffret', d: 'packaging', title: { fr: 'Gala, le coffret', en: 'Gala, the box' }, cover: 'gala-box', brand: 'gala',
    sub: { fr: 'Neuf chocolats, deux tenues de soirée.', en: 'Nine chocolates, two evening outfits.' },
    intro: {
      fr: 'Le coffret existe en bordeaux et en noir. Le couvercle ne porte qu’un petit carré encadré ; le reste est laissé à la couleur et à la matière.',
      en: 'The box comes in burgundy and in black. The lid carries only a small framed square; the rest is left to colour and material.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Chocolaterie', en: 'Chocolate' } },
      { l: 'format', v: { fr: 'Coffret carré, neuf pièces', en: 'Square box, nine pieces' } },
      { l: 'role', v: { fr: 'Design packaging', en: 'Packaging design' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['gala-box'], layout: 'full' },
      { k: 'lead', p: { fr: 'Le luxe tient ici dans ce qui n’est pas imprimé.', en: 'The luxury here lies in what is left unprinted.' } },
      {
        k: 'list', h: { fr: 'Ce que fait la boîte', en: 'What the box does' },
        items: [
          { t: { fr: 'Elle s’annonce par la tranche', en: 'It introduces itself from the side' }, d: { fr: '« Le Gala du Chocolat » court sur les quatre côtés. Empilée en boutique, la boîte se lit sans être retournée.', en: '“Le Gala du Chocolat” runs around all four sides. Stacked in a shop, the box can be read without turning it.' } },
          { t: { fr: 'Elle encadre', en: 'It frames' }, d: { fr: 'Le carré du logo répond à la grille intérieure de trois sur trois. On devine le contenu avant d’ouvrir.', en: 'The logo’s square echoes the three-by-three grid inside. You guess the contents before opening.' } },
          { t: { fr: 'Elle se décline', en: 'It adapts' }, d: { fr: 'Deux couleurs, une seule structure : le bordeaux pour l’affection, le noir pour l’élégance.', en: 'Two colours, one structure: burgundy for affection, black for elegance.' } },
        ],
      },
    ],
  },
  {
    slug: 'carta-strof', d: 'packaging', title: 'Carta Strof', cover: 'strof-1',
    sub: { fr: 'Un jeu de cartes où l’arabe et le latin partagent la même ligne.', en: 'A deck of cards where Arabic and Latin share the same line.' },
    intro: {
      fr: '« كارطا » en haut, « STROF » en bas, taillés dans la même graisse et la même usure. Autour, des ornements d’enluminure et une arche : le jeu a l’air trouvé dans une vieille malle.',
      en: '“كارطا” above, “STROF” below, cut in the same weight and the same wear. Around them, illuminated ornaments and an arch: the deck looks as if it came out of an old trunk.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Jeu', en: 'Games' } },
      { l: 'format', v: { fr: 'Étui et dos de carte', en: 'Tuck box and card back' } },
      { l: 'role', v: { fr: 'Logotype bilingue, design packaging', en: 'Bilingual logotype, packaging design' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['strof-1'], layout: 'full' },
      { k: 'lead', p: { fr: 'Deux alphabets, un seul mot visuel.', en: 'Two alphabets, one visual word.' } },
      {
        k: 'text', h: { fr: 'Le logotype', en: 'The logotype' },
        p: [{
          fr: 'Faire cohabiter deux écritures consiste souvent à les poser l’une à côté de l’autre. Ici elles s’emboîtent : les hampes arabes montent, les capitales latines tiennent la base, et un même trait oblique les relie. Le contour et l’usure finissent de les fondre.',
          en: 'Pairing two scripts often means placing them side by side. Here they interlock: Arabic ascenders rise, Latin capitals hold the base, and a shared slanted stroke ties them together. The outline and the wear finish the blend.',
        }],
      },
      {
        k: 'list', h: { fr: 'L’objet', en: 'The object' },
        items: [
          { t: { fr: 'L’étui', en: 'The case' }, d: { fr: 'Un médaillon ovale et des angles ornés, blanc sur rouge sombre. Le logo est petit, comme un poinçon.', en: 'An oval medallion and ornate corners, white on dark red. The logo is small, like a hallmark.' } },
          { t: { fr: 'Le dos de carte', en: 'The card back' }, d: { fr: 'Une arche gothique remplace le motif répété habituel. Chaque carte devient une porte.', en: 'A gothic arch replaces the usual repeat pattern. Every card becomes a door.' } },
          { t: { fr: 'La mise en scène', en: 'The staging' }, d: { fr: 'Carte et étui flottent, d’autres volent hors champ : l’image donne le geste du jeu.', en: 'Card and case float while others fly out of frame: the image captures the gesture of play.' } },
        ],
      },
    ],
  },
  {
    slug: 'glamchic', d: 'packaging', title: 'Glamchic Cosmetics', cover: 'glam-mask',
    sub: { fr: 'Une gamme de soins, du shampoing noir au masque à la figue de Barbarie.', en: 'A care range, from a black shampoo to a prickly pear mask.' },
    intro: {
      fr: 'Trois visuels, deux écritures pour une même marque de cosmétiques : des étiquettes botaniques au trait fin, et une ligne plus minimale marquée d’un C cuivré.',
      en: 'Three visuals and two voices for one cosmetics brand: botanical labels in fine line, and a more minimal range signed with a copper C.',
    },
    facts: [
      { l: 'sector', v: { fr: 'Cosmétique naturelle', en: 'Natural cosmetics' } },
      { l: 'format', v: { fr: 'Étiquettes, tube, flacon, étui, trousse', en: 'Labels, tube, bottle, carton, pouch' } },
      { l: 'role', v: { fr: 'Design packaging, mises en scène', en: 'Packaging design, product scenes' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['glam-mask'], layout: 'full', cap: { fr: 'Masque à la figue de Barbarie, 150 g. Fabriqué au Maroc.', en: 'Prickly pear mask, 150 g. Made in Morocco.' } },
      {
        k: 'text', h: { fr: 'Objectif', en: 'Objective' },
        p: [{
          fr: 'Le rayon des soins naturels se ressemble : kraft, vert, feuilles. L’étiquette garde le végétal, mais le traite en dessin au trait et laisse la couleur du produit parler, vert d’eau pour la figue de Barbarie, noir pour le soin anti-chute.',
          en: 'Natural care shelves look alike: kraft, green, leaves. The label keeps the botanical cue but treats it as line drawing and lets the product’s colour speak, sea green for prickly pear, black for the anti-hair-loss care.',
        }],
      },
      { k: 'media', ids: ['glam-shampoo', 'glam-range'], layout: 'offset', cap: { fr: 'Shampoing anti-chute 200 ml, puis la gamme au C cuivré.', en: 'Anti-hair-loss shampoo, 200 ml, then the copper C range.' } },
      {
        k: 'list', h: { fr: 'Lire une étiquette en trois temps', en: 'Reading a label in three beats' },
        items: [
          { t: { fr: 'Le nom', en: 'The name' }, d: { fr: 'Le type de soin en capitales à empattements, au centre.', en: 'The type of care in serif capitals, centred.' } },
          { t: { fr: 'La promesse', en: 'The promise' }, d: { fr: 'Un cartouche en forme de feuille isole « 100 % naturelle ».', en: 'A leaf-shaped badge isolates “100% natural”.' } },
          { t: { fr: 'La preuve', en: 'The proof' }, d: { fr: 'Kératine végétale, sans paraben, sans sulfate : trois lignes courtes, sans pictogramme superflu.', en: 'Plant keratin, paraben-free, sulphate-free: three short lines, no needless icons.' } },
        ],
      },
    ],
  },
  {
    slug: 'jamila-pop', d: 'packaging', title: 'Jamila Pop', cover: 'jamila-1',
    sub: { fr: 'Une brique de jus taillée comme un quartier de grenade.', en: 'A juice carton cut like a wedge of pomegranate.' },
    intro: {
      fr: 'La forme fait le travail avant le graphisme. Posée de biais sur une arête, la brique montre ses grains sur le côté et sa mascotte de face.',
      en: 'The shape does the work before the graphics. Resting at an angle on one edge, the carton shows its seeds on the side and its mascot on the front.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Concept de packaging', en: 'Packaging concept' } },
      { l: 'sector', v: { fr: 'Boisson à la grenade', en: 'Pomegranate drink' } },
      { l: 'format', v: { fr: 'Brique individuelle avec paille', en: 'Single-serve carton with straw' } },
      { l: 'audience', v: { fr: 'Enfants et adolescents', en: 'Children and teenagers' } },
      { l: 'tools', v: same('Illustrator, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['jamila-1'], layout: 'tall' },
      { k: 'lead', p: { fr: 'On ne lit pas « grenade » sur la boîte. On la tient.', en: 'You don’t read “pomegranate” on the box. You hold one.' } },
      {
        k: 'list', h: { fr: 'Un emballage, trois faces', en: 'One pack, three faces' },
        items: [
          { t: { fr: 'Le côté', en: 'The side' }, d: { fr: 'Le fruit ouvert occupe tout le panneau, sans texte. C’est lui qui attire de loin.', en: 'The open fruit fills the whole panel, text-free. It does the attracting from a distance.' } },
          { t: { fr: 'La face', en: 'The front' }, d: { fr: 'Un logotype bleu cerné de blanc sur rose vif, et une mascotte grenade aux bras levés. Le ton est joyeux et direct.', en: 'A blue logotype outlined in white on bright pink, and a pomegranate mascot with raised arms. The tone is cheerful and direct.' } },
          { t: { fr: 'La structure', en: 'The structure' }, d: { fr: 'Des pans inclinés transforment une brique ordinaire en objet que l’on a envie de poser sur la table.', en: 'Slanted faces turn an ordinary carton into something you want to leave on the table.' } },
        ],
      },
      {
        k: 'text', h: { fr: 'Un clin d’œil local', en: 'A local nod' },
        p: [{
          fr: 'Le fond reprend un motif damassé très clair, proche des tissus de salon marocains. Il installe le produit dans un décor familier, sous une énergie résolument pop.',
          en: 'The background uses a very pale damask pattern, close to Moroccan living-room fabrics. It places the product somewhere familiar, under a decidedly pop energy.',
        }],
      },
    ],
  },
]
