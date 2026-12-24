import { same, type Project } from '../types'

/** UI & UX Design, XR & Virtual Reality */
export const screen: Project[] = [
  {
    slug: 'life-flow', d: 'ui-ux', title: 'Life Flow', cover: 'life-3',
    sub: { fr: 'Une application pour tenir ses habitudes et ses projets au même endroit.', en: 'An app that keeps habits and projects in the same place.' },
    intro: {
      fr: '« Un compagnon pour un quotidien plus simple et sans stress » : la promesse est sur l’écran d’accueil. L’interface la tient en montrant peu de choses à la fois, et toujours où l’on en est.',
      en: '“Your all-in-one companion for a smarter, stress-free daily life”: the promise is on the welcome screen. The interface keeps it by showing few things at a time, and always how far along you are.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Conception d’application mobile', en: 'Mobile app design' } },
      { l: 'sector', v: { fr: 'Productivité, habitudes', en: 'Productivity, habits' } },
      { l: 'role', v: same('UX/UI design') },
      { l: 'audience', v: { fr: 'Étudiants, indépendants, petites équipes', en: 'Students, freelancers, small teams' } },
      { l: 'tools', v: same('Figma') },
    ],
    blocks: [
      { k: 'media', ids: ['life-3'], layout: 'full' },
      {
        k: 'text', h: { fr: 'Le problème', en: 'The problem' }, concept: true,
        p: [{
          fr: 'Les tâches vivent dans une application, le calendrier dans une autre, les habitudes sur un carnet. Le coût n’est pas de s’organiser, c’est de se rappeler où. Life Flow part de cette hypothèse et réunit les trois.',
          en: 'Tasks live in one app, the calendar in another, habits in a notebook. The effort isn’t in getting organised, it’s in remembering where. Life Flow starts from that assumption and brings the three together.',
        }],
      },
      {
        k: 'flow', h: { fr: 'Parcours', en: 'User flow' },
        nodes: [
          { t: { fr: 'Entrer', en: 'Enter' }, d: { fr: 'Google, Apple ou e-mail : trois boutons, aucun formulaire.', en: 'Google, Apple or email: three buttons, no form.' } },
          { t: { fr: 'Voir sa journée', en: 'See the day' }, d: { fr: 'Le projet en cours et trois tâches, avec leur pourcentage.', en: 'The current project and three tasks, each with its percentage.' } },
          { t: { fr: 'Planifier', en: 'Plan' }, d: { fr: 'Une vue horaire où chaque bloc a une couleur et des participants.', en: 'An hourly view where each block has a colour and participants.' } },
          { t: { fr: 'Avancer', en: 'Progress' }, d: { fr: 'Compte à rebours, description, liste à cocher.', en: 'Countdown, description, checklist.' } },
          { t: { fr: 'Mesurer', en: 'Measure' }, d: { fr: 'Un anneau par mois, le total de l’année en tête.', en: 'One ring per month, with the yearly total on top.' } },
        ],
      },
      { k: 'media', ids: ['life-2'], layout: 'full', cap: { fr: 'L’écran du jour. La date remplace le titre, la phrase s’adresse à un « nous ».', en: 'Today’s screen. The date replaces a title, and the greeting speaks as “us”.' } },
      {
        k: 'list', h: { fr: 'Décisions d’interface', en: 'Interface decisions' },
        items: [
          { t: { fr: 'La progression partout', en: 'Progress everywhere' }, d: { fr: 'Barres pour les projets, anneaux pour les tâches et les mois. Un seul vert vif, réservé à ce qui avance.', en: 'Bars for projects, rings for tasks and months. One bright green, reserved for whatever is moving forward.' } },
          { t: { fr: 'Un bouton central', en: 'A central button' }, d: { fr: 'L’ajout est au milieu de la barre, à portée du pouce. C’est l’action la plus fréquente.', en: 'Adding sits in the middle of the bar, within thumb reach. It is the most frequent action.' } },
          { t: { fr: 'Des cartes légères', en: 'Light cards' }, d: { fr: 'Un simple contour pour les tâches, un aplat foncé pour le projet principal : la hiérarchie se voit sans être lue.', en: 'A thin outline for tasks, a dark fill for the main project: the hierarchy is seen before it is read.' } },
        ],
      },
      { k: 'media', ids: ['life-4', 'life-1'], layout: 'offset', cap: { fr: 'Détail de projet, statistiques, agenda et profil.', en: 'Project detail, statistics, schedule and profile.' } },
      { k: 'note', p: { fr: 'Le problème et le public décrits ici relèvent d’une analyse conceptuelle construite à partir des écrans. Aucune étude utilisateur n’est documentée pour ce projet.', en: 'The problem and audience described here are a conceptual analysis built from the screens. No user study is documented for this project.' } },
    ],
  },
  {
    slug: 'foodup', d: 'ui-ux', title: 'FoodUp', cover: 'food-1',
    sub: { fr: 'Commander un burger, et surtout le composer.', en: 'Ordering a burger, and above all building it.' },
    intro: {
      fr: 'Une application de commande où la personnalisation est l’écran principal. On règle le piquant avec un curseur, on ajuste les portions, on ajoute ses garnitures, et le prix suit.',
      en: 'A food-ordering app where customisation is the main screen. You set the heat with a slider, adjust portions, add toppings, and the price keeps up.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Conception d’application mobile', en: 'Mobile app design' } },
      { l: 'sector', v: { fr: 'Restauration, livraison', en: 'Food delivery' } },
      { l: 'role', v: same('UX/UI design') },
      { l: 'audience', v: { fr: 'Amateurs de burgers pressés', en: 'Burger lovers in a hurry' } },
      { l: 'tools', v: same('Figma') },
    ],
    blocks: [
      { k: 'media', ids: ['food-1'], layout: 'full' },
      { k: 'lead', p: { fr: 'Le burger éclaté explique la fonction mieux qu’un tutoriel.', en: 'The exploded burger explains the feature better than a tutorial.' } },
      {
        k: 'flow', h: { fr: 'Du premier écran à la livraison', en: 'From first screen to delivery' },
        nodes: [
          { t: { fr: 'Choisir', en: 'Choose' }, d: { fr: 'Recherche, filtres courts, quatre cartes notées.', en: 'Search, short filters, four rated cards.' } },
          { t: { fr: 'Découvrir', en: 'Discover' }, d: { fr: 'Une grande photo, une note, un temps de préparation.', en: 'A large photo, a rating, a preparation time.' } },
          { t: { fr: 'Composer', en: 'Build' }, d: { fr: 'Piquant, portions, garnitures.', en: 'Heat, portions, toppings.' } },
          { t: { fr: 'Payer', en: 'Pay' }, d: { fr: 'Récapitulatif, taxes, livraison et carte sur une seule page.', en: 'Summary, taxes, delivery and card on a single page.' } },
          { t: { fr: 'Suivre', en: 'Follow up' }, d: { fr: 'Une messagerie pour savoir où en est la commande.', en: 'A chat to ask where the order is.' } },
        ],
      },
      { k: 'media', ids: ['food-2', 'food-3'], layout: 'duo', cap: { fr: 'Fiches produit, puis profil, messagerie et paiement.', en: 'Product pages, then profile, chat and payment.' } },
      {
        k: 'list', h: { fr: 'Décisions d’interface', en: 'Interface decisions' },
        items: [
          { t: { fr: 'Un curseur pour le goût', en: 'A slider for taste' }, d: { fr: 'De « mild » à « hot », vert à rouge. Le piquant est une nuance, une case à cocher l’aurait appauvri.', en: 'From mild to hot, green to red. Heat is a matter of degree; a checkbox would have flattened it.' } },
          { t: { fr: 'Le même bas d’écran', en: 'The same bottom bar' }, d: { fr: 'Prix à gauche, action à droite, sur toutes les fiches. On ne cherche jamais le bouton.', en: 'Price on the left, action on the right, on every product page. You never hunt for the button.' } },
          { t: { fr: 'Le jaune pour agir', en: 'Yellow means act' }, d: { fr: 'Fond clair, photos généreuses, et une couleur réservée à ce qui se touche.', en: 'Pale background, generous photos, and one colour reserved for what can be tapped.' } },
        ],
      },
      { k: 'note', p: { fr: 'Analyse conceptuelle à partir des écrans finaux. Aucune étude utilisateur n’est documentée pour ce projet.', en: 'Conceptual analysis based on the final screens. No user study is documented for this project.' } },
    ],
  },
  {
    slug: 'agro-export-digital', d: 'ui-ux', title: { fr: 'Agro Export, à l’écran', en: 'Agro Export, on screen' }, cover: 'agro-web', brand: 'agro',
    sub: { fr: 'Une page d’accueil et trois écrans mobiles pour vendre au-delà des frontières.', en: 'A homepage and three mobile screens for selling across borders.' },
    intro: {
      fr: 'Le site ouvre une place de marché à des acheteurs qui ne connaissent pas encore l’entreprise. En quelques secondes, il faut dire quoi, d’où, et comment commencer.',
      en: 'The site opens a marketplace to buyers who have never heard of the company. Within seconds it has to say what, from where, and how to begin.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Site web et écrans mobiles', en: 'Website and mobile screens' } },
      { l: 'sector', v: { fr: 'Agroalimentaire, commerce B2B', en: 'Agri-food, B2B commerce' } },
      { l: 'role', v: same('UI design') },
      { l: 'audience', v: { fr: 'Importateurs, distributeurs', en: 'Importers, distributors' } },
      { l: 'tools', v: same('Figma, Photoshop') },
    ],
    blocks: [
      { k: 'media', ids: ['agro-web'], layout: 'full' },
      {
        k: 'text', h: { fr: 'Besoins', en: 'Needs' }, concept: true,
        p: [{
          fr: 'Un acheteur professionnel cherche une preuve de sérieux, un catalogue et un contact. La navigation tient en quatre entrées, dont « Marketplace » en deuxième position, et la connexion est séparée en jaune pour les clients existants.',
          en: 'A professional buyer looks for proof of reliability, a catalogue and a contact. Navigation comes down to four entries, with “Marketplace” second, and log-in is set apart in yellow for existing customers.',
        }],
      },
      {
        k: 'list', h: { fr: 'Composition de la page', en: 'Page composition' },
        items: [
          { t: { fr: 'Le paysage', en: 'The landscape' }, d: { fr: 'Oliveraie en lumière rasante, assombrie sur les bords pour porter le texte.', en: 'An olive grove in low light, darkened at the edges so it can carry text.' } },
          { t: { fr: 'La flèche', en: 'The arrow' }, d: { fr: 'Une courbe bleue traverse l’écran et relie l’accroche à la carte de droite. C’est aussi une route d’export.', en: 'A blue curve crosses the screen and links the headline to the card on the right. It is also an export route.' } },
          { t: { fr: 'La carte de verre', en: 'The glass card' }, d: { fr: 'Elle isole la mission de l’entreprise, avec les fruits au trait hérités de l’identité.', en: 'It isolates the company’s mission, with the line-drawn fruit inherited from the identity.' } },
        ],
      },
      { k: 'media', ids: ['agro-mobile'], layout: 'full', cap: { fr: 'Trois écrans plein cadre. L’indicateur en bas montre que l’on est dans une séquence.', en: 'Three full-bleed screens. The indicator below shows you are inside a sequence.' } },
      { k: 'text', h: { fr: 'Du bureau au téléphone', en: 'From desktop to phone' }, p: [{ fr: 'Sur mobile, le contenu se découpe en trois écrans que l’on fait défiler. Chacun reprend une accroche de la campagne et une couleur, ce qui prolonge l’affichage dans la poche.', en: 'On mobile, the content breaks into three screens you swipe through. Each one takes a campaign headline and a colour, carrying the outdoor campaign into your pocket.' }] },
      { k: 'note', p: { fr: 'Les besoins décrits relèvent d’une analyse conceptuelle. Aucune étude utilisateur n’est documentée pour ce projet.', en: 'The needs described are a conceptual analysis. No user study is documented for this project.' } },
    ],
  },
  {
    slug: 'temara-enseigne-app', d: 'ui-ux', title: { fr: 'Témara Enseigne, l’app', en: 'Témara Enseigne, the app' }, cover: 'temapp-1', brand: 'temara',
    sub: { fr: 'Commander une enseigne comme on commande un taxi.', en: 'Ordering a shop sign the way you order a taxi.' },
    intro: {
      fr: 'Faire fabriquer une enseigne passe d’ordinaire par des appels, des devis et des allers-retours. L’application propose un chemin guidé, du choix du service au paiement, et un site pour présenter l’agence.',
      en: 'Having a sign made usually means calls, quotes and back-and-forth. The app offers a guided path from choosing a service to paying, with a website to introduce the agency.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Application mobile et site web', en: 'Mobile app and website' } },
      { l: 'sector', v: { fr: 'Enseignes, communication visuelle', en: 'Signage, visual communication' } },
      { l: 'role', v: same('UX/UI design') },
      { l: 'audience', v: { fr: 'Commerçants, petites entreprises', en: 'Shopkeepers, small businesses' } },
      { l: 'tools', v: same('Figma') },
    ],
    blocks: [
      { k: 'media', ids: ['temapp-1', 'temapp-2'], layout: 'duo', cap: { fr: 'Accueil, connexion et introduction, puis choix du service et récapitulatif.', en: 'Welcome, log-in and introduction, then service selection and summary.' } },
      {
        k: 'flow', h: { fr: 'Le parcours de commande', en: 'The ordering journey' },
        nodes: [
          { t: { fr: 'Se connecter', en: 'Log in' }, d: { fr: 'Ou passer, pour regarder d’abord.', en: 'Or skip, and look around first.' } },
          { t: { fr: 'Choisir', en: 'Choose' }, d: { fr: 'Stratégie créative ou design publicitaire.', en: 'Creative strategy or advertising design.' } },
          { t: { fr: 'Vérifier', en: 'Check' }, d: { fr: 'Le récapitulatif de la demande sur un seul écran.', en: 'The request summed up on one screen.' } },
          { t: { fr: 'Payer', en: 'Pay' }, d: { fr: 'Carte, PayPal ou Apple Pay.', en: 'Card, PayPal or Apple Pay.' } },
          { t: { fr: 'Être rassuré', en: 'Be reassured' }, d: { fr: '« Commande validée », avec une illustration et un reçu.', en: '“Order confirmed”, with an illustration and a receipt.' } },
        ],
      },
      { k: 'media', ids: ['temapp-3'], layout: 'full', cap: { fr: 'Le paiement en trois étapes, avec un fil de progression fixe en haut.', en: 'Payment in three steps, with a fixed progress trail at the top.' } },
      {
        k: 'list', h: { fr: 'Décisions d’interface', en: 'Interface decisions' },
        items: [
          { t: { fr: 'Toujours savoir où l’on est', en: 'Always know where you are' }, d: { fr: 'Le fil « besoin, moyen de paiement, paiement » reste visible jusqu’à la confirmation.', en: 'The “need, payment method, payment” trail stays visible until confirmation.' } },
          { t: { fr: 'Un bouton, une décision', en: 'One button, one decision' }, d: { fr: 'Le bleu de la charte ne sert qu’à l’action principale. Tout le reste est gris ou blanc.', en: 'The brand blue is used only for the main action. Everything else is grey or white.' } },
          { t: { fr: 'Des arrondis en réponse', en: 'Curves in response' }, d: { fr: 'Les demi-cercles bleus en haut des écrans adoucissent un parcours administratif.', en: 'Blue half-circles at the top of each screen soften an administrative journey.' } },
        ],
      },
      { k: 'media', ids: ['temapp-web'], layout: 'tall', cap: { fr: 'Le site : présentation, engagement, besoins, réalisations.', en: 'The website: introduction, commitment, needs, work.' } },
      { k: 'note', p: { fr: 'Analyse conceptuelle à partir des écrans finaux. Aucune étude utilisateur n’est documentée pour ce projet.', en: 'Conceptual analysis based on the final screens. No user study is documented for this project.' } },
    ],
  },

  {
    slug: 'escape-hammam', d: 'xr', title: 'Escape Hammam', cover: 'hammam-s4', film: 'hammam',
    sub: { fr: 'Elle n’est jamais partie. Trouvez la sortie.', en: 'She never left. Find the way out.' },
    intro: {
      fr: 'Un jeu d’horreur en réalité virtuelle dans un hammam marocain, pour Meta Quest 3. Seize salles dans le noir, aucune arme, et quelqu’un qui vous entend marcher.',
      en: 'A virtual reality horror game set in a Moroccan hammam, for Meta Quest 3. Sixteen rooms in the dark, no weapons, and someone who can hear you walking.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Projet d’équipe, ENSAD, groupe DENSAD-C', en: 'Team project, ENSAD, group DENSAD-C' } },
      { l: 'date', v: { fr: 'Décembre 2026', en: 'December 2026' } },
      { l: 'role', v: { fr: 'Direction artistique, identité visuelle', en: 'Art direction, visual identity' } },
      { l: 'format', v: { fr: 'Jeu VR autonome, Meta Quest 3', en: 'Standalone VR game, Meta Quest 3' } },
      { l: 'tools', v: same('Unity 6 (URP), C#, OpenXR, XR Interaction Toolkit, Blender') },
    ],
    blocks: [
      { k: 'film', id: 'hammam', title: { fr: 'Escape Hammam, teaser', en: 'Escape Hammam, teaser' } },
      { k: 'lead', p: { fr: 'Le hammam est un lieu de vapeur, d’écho et de confiance. Il suffit d’éteindre la lumière.', en: 'A hammam is a place of steam, echo and trust. All you have to do is turn off the light.' } },
      {
        k: 'list', h: { fr: 'L’expérience', en: 'The experience' },
        items: [
          { t: { fr: '16 salles', en: '16 rooms' }, d: { fr: 'Environ 70 mètres jusqu’à la sortie, à parcourir en lisant les lieux.', en: 'About 70 metres to the exit, covered by reading the space.' } },
          { t: { fr: '3 objets', en: '3 objects' }, d: { fr: 'À retrouver pour ouvrir la porte. Les fioles d’eau de rose soignent.', en: 'To be found before the door will open. Vials of rose water heal you.' } },
          { t: { fr: '4 cœurs, aucune arme', en: '4 hearts, no weapon' }, d: { fr: 'Il reste à marcher, se cacher ou courir. Courir va deux fois plus vite, mais s’entend de quatre fois plus loin.', en: 'You can walk, hide or run. Running is twice as fast, but can be heard from four times as far.' } },
        ],
      },
      { k: 'noise-map' },
      { k: 'media', ids: ['ham-3', 'ham-4'], layout: 'duo', cap: { fr: 'La boucle de jeu, puis les distances auxquelles le fantôme voit et entend.', en: 'The game loop, then the distances at which the ghost can see and hear.' } },
      {
        k: 'text', h: { fr: 'Une affiche en deux encres', en: 'A poster in two inks' },
        p: [
          { fr: 'La direction artistique traite chaque image du jeu comme une sérigraphie. Un shader réduit la scène à deux tons, un vert sarcelle et un jaune-vert acide, avec une trame de points et un grain de papier. Le rouge est réservé au danger, aux dégâts et aux choix.', en: 'The art direction treats every frame of the game as a screen print. A shader reduces the scene to two tones, a teal and an acid yellow-green, with a dot screen and paper grain. Red is reserved for danger, damage and choices.' },
          { fr: 'Le zellige devient alors un motif d’alerte : lumineux quand on est à découvert, presque noir quand on est à l’abri.', en: 'The zellige tiling turns into a warning pattern: bright when you are exposed, almost black when you are safe.' },
        ],
      },
      { k: 'media', ids: ['ham-7'], layout: 'full', cap: { fr: 'Avant et après le shader deux encres, le logotype, la palette et la typographie.', en: 'Before and after the two-ink shader, with the logotype, palette and typeface.' } },
      {
        k: 'text', h: { fr: 'Une interface que l’on tient', en: 'An interface you hold' },
        p: [{
          fr: 'Le premier test sur casque montrait des panneaux plats collés aux yeux. L’équipe a remplacé l’affichage par des objets : un bracelet au poignet gauche pour la vie et les fioles, une carte tenue en main, une stèle de pierre pour les menus. Quand le fantôme approche, les manettes battent comme un cœur, sans aucun message.',
          en: 'The first headset test showed flat panels stuck to the player’s eyes. The team replaced the display with objects: a bracelet on the left wrist for health and vials, a hand-held map, a stone stele for menus. When the ghost gets close the controllers beat like a heart, with no message at all.',
        }],
      },
      { k: 'media', ids: ['ham-8', 'ham-5'], layout: 'offset', cap: { fr: 'L’interface avant et après le test, puis la mécanique des murs : chaque contact les rapproche d’un quart.', en: 'The interface before and after testing, then the wall mechanic: each touch brings them a quarter closer.' } },
      {
        k: 'frames', h: { fr: 'Le teaser', en: 'The teaser' },
        items: [
          { id: 'hammam-s1', t: { fr: 'La première salle, encore claire.', en: 'The first room, still bright.' } },
          { id: 'hammam-s3', t: { fr: 'Une porte, une flaque de lumière.', en: 'A doorway, a pool of light.' } },
          { id: 'hammam-s4', t: { fr: 'Elle est au bout du couloir.', en: 'She is at the end of the corridor.' } },
          { id: 'hammam-s6', t: { fr: '« Behind you, the latch falls silent. »', en: '“Behind you, the latch falls silent.”' } },
        ],
      },
      { k: 'media', ids: ['ham-1', 'ham-2', 'ham-6'], layout: 'rail', cap: { fr: 'Soutenance du 11 décembre 2026 : ouverture, conception sonore, architecture technique.', en: 'Presentation of 11 December 2026: opening, sound design, technical architecture.' } },
      {
        k: 'text', h: { fr: 'Technique', en: 'Technical approach' },
        p: [{
          fr: 'Le jeu tourne en autonomie sur le casque. Un « directeur » règle la tension entre calme, montée et chasse, et souffle des indices au fantôme. Lors du premier test, l’affichage tenait surtout entre 64 et 70 images par seconde, pour un objectif de 72.',
          en: 'The game runs standalone on the headset. A “director” manages tension between calm, build-up and hunt, and feeds hints to the ghost. In the first test the frame rate mostly held between 64 and 70 frames per second, against a target of 72.',
        }],
      },
      {
        k: 'credits', rows: [
          { role: { fr: 'Équipe citée dans la présentation', en: 'Team named in the presentation' }, names: 'Asmae Badaoui, Ibrahim Boumahdi, Ayoub Aouinzou, Kenza Mohcine' },
          { role: { fr: 'Encadrement', en: 'Supervision' }, names: 'Pr. Abdellah Bakhouyi' },
          { role: { fr: 'École', en: 'School' }, names: 'ENSAD, Université Hassan II de Casablanca' },
        ],
        note: { fr: 'Asmae présente l’ouverture et la partie direction artistique. Les diapositives disponibles ne couvrent pas toute la soutenance.', en: 'Asmae presents the opening and the art direction section. The available slides do not cover the full presentation.' },
      },
    ],
  },
]
