import { same, type Project } from '../types'

/** 3D & 2D, AI in Art, Commercials & Spots: everything that moves */
export const motion: Project[] = [
  {
    slug: 'smart-glasses', d: '3d-2d', title: 'Smart Glasses', cover: 'glasses-s4', film: 'glasses',
    sub: { fr: 'Une monture se démonte en plein vol, puis laisse voir un autre monde.', en: 'A frame comes apart in mid-air, then opens onto another world.' },
    intro: {
      fr: 'Un spot produit en 3D pour des lunettes connectées. L’objet ouvre le film posé sur une table basse, seul dans un studio rouge. Trente secondes plus tard, on regarde à travers lui.',
      en: 'A 3D product spot for smart glasses. The object opens the film sitting on a low table, alone in a red studio. Thirty seconds later, we are looking through it.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Concept publicitaire personnel', en: 'Personal advertising concept' } },
      { l: 'sector', v: { fr: 'Objets connectés', en: 'Wearable technology' } },
      { l: 'length', v: same('32 s') },
      { l: 'role', v: { fr: 'Modélisation, animation, montage', en: 'Modelling, animation, editing' } },
      { l: 'tools', v: same('Blender, After Effects, Premiere Pro') },
    ],
    blocks: [
      { k: 'film', id: 'glasses', title: { fr: 'Smart Glasses, spot 3D', en: 'Smart Glasses, 3D spot' } },
      { k: 'lead', p: { fr: 'Pendant la première moitié, on regarde les lunettes. Pendant la seconde, on regarde avec elles.', en: 'For the first half we look at the glasses. For the second half we look with them.' } },
      {
        k: 'text', h: { fr: 'Le défi', en: 'The challenge' },
        p: [{
          fr: 'Une paire de lunettes connectées ressemble à une paire de lunettes. Toute sa valeur est invisible de l’extérieur. Le film devait donc montrer l’objet avec précision, puis rendre sensible ce qu’il change pour la personne qui le porte.',
          en: 'Smart glasses look like glasses. All their value is invisible from the outside. So the film had to show the object precisely, then make you feel what changes for the person wearing it.',
        }],
      },
      {
        k: 'frames', h: { fr: 'Le film en six images', en: 'The film in six frames' },
        items: [
          { id: 'glasses-s1', t: { fr: 'Studio rouge. L’objet est petit dans le cadre, l’espace crée l’attente.', en: 'Red studio. The object is small in frame; the space builds anticipation.' } },
          { id: 'glasses-s2', t: { fr: 'La monture se soulève. La table disparaît par le bas.', en: 'The frame lifts off. The table slips out of the shot.' } },
          { id: 'glasses-s3', t: { fr: 'Éclaté : face, verres et branches se séparent, avec la visserie en suspension.', en: 'Exploded view: front, lenses and arms separate, hardware hanging in the air.' } },
          { id: 'glasses-s4', t: { fr: 'Remontage. Le reflet blanc dans le verre annonce ce qui suit.', en: 'Reassembly. The white glare on the lens hints at what comes next.' } },
          { id: 'glasses-s5', t: { fr: 'Passage en vue subjective, au-dessus des montagnes.', en: 'Switch to first-person view, above the mountains.' } },
          { id: 'glasses-s6', t: { fr: 'La plongée vers la ville : le vertige remplace l’argumentaire.', en: 'The dive towards the city: vertigo replaces the sales pitch.' } },
        ],
      },
      {
        k: 'list', h: { fr: 'Choix de mise en scène', en: 'Directing choices' },
        items: [
          { t: { fr: 'Une seule couleur', en: 'One colour only' }, d: { fr: 'Le fond, le sol et l’intérieur des branches partagent le même rouge. La face noire et les verres sont les seuls contrastes, l’œil n’a donc nulle part ailleurs où aller.', en: 'Background, floor and the inside of the arms share the same red. The black front and the lenses are the only contrast, so the eye has nowhere else to go.' } },
          { t: { fr: 'L’éclaté comme respiration', en: 'The exploded view as a pause' }, d: { fr: 'La séparation des pièces ralentit le film au moment où la matière est la plus intéressante : verre, plastique mat, métal.', en: 'Separating the parts slows the film down right when the materials are at their most interesting: glass, matte plastic, metal.' } },
          { t: { fr: 'Rupture franche', en: 'A clean break' }, d: { fr: 'Du rouge plein au bleu du ciel, sans fondu décoratif. Le changement de palette suffit à dire que l’on est passé de l’autre côté du verre.', en: 'From solid red to sky blue, with no decorative dissolve. The change of palette alone says we have crossed to the other side of the lens.' } },
        ],
      },
      { k: 'note', p: { fr: 'Le carton final « Asmae × Meta » appartient à l’exercice : le spot imagine une campagne. Il ne s’agit pas d’une commande ni d’un partenariat avec Meta.', en: 'The closing card “Asmae × Meta” is part of the exercise: the spot imagines a campaign. It is not a commission from, or a partnership with, Meta.' } },
    ],
  },
  {
    slug: 'transition', d: '3d-2d', title: 'Transition', cover: 'transition-s6', film: 'transition',
    sub: { fr: 'Un conte animé en 3D : WALL·E passe de l’épuisement à l’espoir.', en: 'An animated 3D tale: WALL·E moves from exhaustion to hope.' },
    intro: {
      fr: 'Le petit robot avance seul sur une terre craquelée, presque dans le noir. Puis une arche, de l’herbe, et quelqu’un qui l’attend. Le film tient dans ce passage.',
      en: 'The little robot rolls alone across cracked earth, almost in the dark. Then an arch, grass, and someone waiting. The film lives in that crossing.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Film d’animation, hommage', en: 'Animated short, tribute' } },
      { l: 'length', v: same('34 s') },
      { l: 'role', v: { fr: 'Mise en scène, éclairage, animation, montage', en: 'Direction, lighting, animation, editing' } },
      { l: 'tools', v: same('Blender, After Effects, Premiere Pro') },
    ],
    blocks: [
      { k: 'film', id: 'transition', title: { fr: 'Transition, court métrage 3D', en: 'Transition, 3D short' } },
      { k: 'lead', p: { fr: 'Deux décors, un seul personnage. C’est la lumière qui raconte l’histoire.', en: 'Two sets, one character. The light tells the story.' } },
      {
        k: 'text', h: { fr: 'Partir d’un personnage connu', en: 'Starting from a known character' },
        p: [{
          fr: 'WALL·E n’a pas besoin d’être présenté : ses yeux et ses chenilles suffisent. Reprendre une figure familière permet de consacrer les trente secondes à une seule chose, le changement d’état, sans exposition ni dialogue.',
          en: 'WALL·E needs no introduction: the eyes and the tracks are enough. Borrowing a familiar figure frees all thirty seconds for a single thing, the change of state, with no exposition and no dialogue.',
        }],
      },
      {
        k: 'frames', h: { fr: 'De l’épuisement à l’espoir', en: 'From exhaustion to hope' },
        items: [
          { id: 'transition-s1', t: { fr: 'Le titre annonce la destination.', en: 'The title card announces the destination.' } },
          { id: 'transition-s2', t: { fr: 'Contre-jour brun, silhouette de dos, horizon vide.', en: 'Brown backlight, a silhouette from behind, an empty horizon.' } },
          { id: 'transition-s3', t: { fr: 'Des bandes de lumière traversent le sol. Seuls les yeux brillent.', en: 'Bands of light cross the ground. Only the eyes catch it.' } },
          { id: 'transition-s4', t: { fr: 'L’arche. Le vert et le bleu entrent d’un coup.', en: 'The arch. Green and blue arrive all at once.' } },
          { id: 'transition-s5', t: { fr: 'EVE au loin, encadrée par les colonnes.', en: 'EVE in the distance, framed by the columns.' } },
          { id: 'transition-s6', t: { fr: 'Gros plan : le ciel se reflète dans les optiques.', en: 'Close-up: the sky is reflected in the lenses.' } },
        ],
      },
      {
        k: 'list', h: { fr: 'Ce qui change entre les deux mondes', en: 'What changes between the two worlds' },
        items: [
          { t: { fr: 'La lumière', en: 'Light' }, d: { fr: 'Rasante et presque absente d’abord, puis un plein soleil aux ombres nettes.', en: 'Grazing and nearly absent at first, then full sun with crisp shadows.' } },
          { t: { fr: 'La matière', en: 'Matter' }, d: { fr: 'Un sol nu et fissuré laisse place à une végétation dense, brin par brin.', en: 'Bare cracked ground gives way to dense vegetation, blade by blade.' } },
          { t: { fr: 'La distance', en: 'Distance' }, d: { fr: 'La caméra observe de loin dans le désert, puis s’approche jusqu’au regard.', en: 'The camera watches from afar in the desert, then moves in until it meets the eyes.' } },
        ],
      },
      { k: 'note', p: { fr: 'WALL·E et EVE sont des personnages de Pixar. Ce film est un hommage réalisé à titre d’exercice, sans usage commercial.', en: 'WALL·E and EVE are Pixar characters. This film is a tribute made as an exercise, with no commercial use.' } },
    ],
  },
  {
    slug: 'blossom-of-hope', d: '3d-2d', title: 'Blossom of Hope', cover: 'blossom-s4', film: 'blossom',
    sub: { fr: 'Un personnage de crayon reçoit une fleur, et son monde prend des couleurs.', en: 'A pencil-drawn man receives a flower, and his world gains colour.' },
    intro: {
      fr: 'Une minute, deux techniques. Le film commence en stop motion sur papier, dans un noir et blanc de cinéma muet, et finit en animation image par image. Je signe le montage et le son avec Israe El Fil.',
      en: 'One minute, two techniques. The film opens in paper stop motion, in silent-film black and white, and ends in frame-by-frame animation. I worked on editing and sound with Israe El Fil.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Court métrage collectif', en: 'Collaborative short film' } },
      { l: 'length', v: same('58 s') },
      { l: 'role', v: { fr: 'Montage, musique, bruitages, effets sonores', en: 'Editing, music, foley, sound effects' } },
      { l: 'team', v: same('Israe El Fil, Nizar Denguir, Asmae Badaoui') },
    ],
    blocks: [
      { k: 'film', id: 'blossom', title: { fr: 'Blossom of Hope, court métrage', en: 'Blossom of Hope, short film' } },
      { k: 'lead', p: { fr: 'Le rouge de la fleur est la première couleur du film. Tout le reste en découle.', en: 'The red of the flower is the first colour in the film. Everything else follows from it.' } },
      {
        k: 'frames', h: { fr: 'Comment la couleur entre', en: 'How colour gets in' },
        items: [
          { id: 'blossom-s1', t: { fr: 'Grain, vignettage, poussières : le code du muet.', en: 'Grain, vignetting, dust: the language of silent film.' } },
          { id: 'blossom-s2', t: { fr: 'La fleur arrive par la gauche, seule tache rouge.', en: 'The flower drifts in from the left, the only red in frame.' } },
          { id: 'blossom-s3', t: { fr: 'Le papier se déchire en nuages.', en: 'The paper gives way to clouds.' } },
          { id: 'blossom-s4', t: { fr: 'Le décor est en couleur, le personnage pas encore.', en: 'The set is in colour; the character is not there yet.' } },
          { id: 'blossom-s5', t: { fr: 'Il tourne la tête : l’animation image par image prend le relais.', en: 'He turns his head: frame-by-frame animation takes over.' } },
          { id: 'blossom-s6', t: { fr: 'Trois formes noires sur fond rose suffisent à faire un visage.', en: 'Three black shapes on pink are enough to make a face.' } },
        ],
      },
      {
        k: 'text', h: { fr: 'Monter le changement de technique', en: 'Editing across techniques' },
        p: [
          { fr: 'Les deux animations n’ont ni la même cadence ni la même matière. Le montage devait faire passer l’une dans l’autre sans que la couture se voie : la fleur sert de point fixe, elle reste au même endroit pendant que tout change autour.', en: 'The two animations share neither frame rate nor texture. The edit had to move from one to the other without showing the seam: the flower is the fixed point, staying in place while everything around it changes.' },
          { fr: 'Le son suit le même chemin. Musique, bruitages et effets accompagnent un film sans parole où chaque geste doit être entendu.', en: 'Sound follows the same path. Music, foley and effects support a film without words, where every gesture has to be heard.' },
        ],
      },
      {
        k: 'credits', rows: [
          { role: { fr: 'Idée initiale', en: 'Original idea' }, names: 'Israe El Fil' },
          { role: { fr: 'Stop motion', en: 'Stop motion' }, names: 'Israe El Fil' },
          { role: { fr: 'Animation image par image', en: 'Frame-by-frame animation' }, names: 'Nizar Denguir' },
          { role: { fr: 'Montage', en: 'Editing' }, names: 'Israe El Fil, Asmae Badaoui' },
          { role: { fr: 'Musique, bruitages, effets sonores', en: 'Music, foley, sound effects' }, names: 'Israe El Fil, Asmae Badaoui' },
          { role: { fr: 'Source du son', en: 'Sound source' }, names: 'Pixabay' },
        ],
      },
    ],
  },

  {
    slug: 'exuvie', d: 'ai-art', title: 'EXUVIE', cover: 'exu-1',
    sub: { fr: 'L’archive des vies inachevées. Un storyboard de douze scènes écrit à coups de prompts.', en: 'The archive of unfinished lives. A twelve-scene storyboard written in prompts.' },
    intro: {
      fr: 'Une exuvie est la peau qu’un insecte abandonne en muant. Ici, une femme monte dans un train vivant où chaque wagon conserve une version d’elle-même qu’elle a laissée derrière elle.',
      en: 'An exuvia is the skin an insect leaves behind when it moults. Here, a woman boards a living train where each carriage preserves a version of herself she left behind.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Projet final, module AI in Art & Prompt Engineering, ENSAD', en: 'Final project, AI in Art & Prompt Engineering module, ENSAD' } },
      { l: 'format', v: { fr: 'Storyboard génératif, 12 scènes', en: 'Generative storyboard, 12 scenes' } },
      { l: 'team', v: { fr: 'Équipe de six, encadrée par Pr Youssef Jdidou', en: 'Team of six, supervised by Pr Youssef Jdidou' } },
      { l: 'tools', v: { fr: 'Prompt engineering, image générative', en: 'Prompt engineering, generative imagery' } },
    ],
    blocks: [
      { k: 'media', ids: ['exu-1'], layout: 'full' },
      { k: 'lead', p: { fr: 'Chaque wagon représente un état intérieur, une émotion ou une possibilité de vie abandonnée.', en: 'Each carriage stands for an inner state, an emotion or a life that was never lived.' } },
      {
        k: 'text', h: { fr: 'Un personnage déjà instable', en: 'A character already unstable' },
        p: [{
          fr: 'Peau très pâle, cheveux noirs lisses, sourcils presque effacés, regard froid : son apparence raconte une identité incomplète avant même qu’elle agisse. Ces traits sont aussi une contrainte technique, car ils doivent rester constants d’une génération à l’autre.',
          en: 'Very pale skin, straight black hair, eyebrows almost erased, a cold gaze: her appearance describes an incomplete identity before she does anything. Those traits are also a technical constraint, since they have to stay constant from one generation to the next.',
        }],
      },
      { k: 'media', ids: ['exu-2', 'exu-3'], layout: 'duo', cap: { fr: 'Le personnage principal, puis l’univers : murs qui respirent, surfaces qui palpitent, fenêtres qui observent.', en: 'The main character, then the world: walls that breathe, surfaces that pulse, windows that watch.' } },
      {
        k: 'list', h: { fr: 'Trois mouvements', en: 'Three movements' },
        items: [
          { t: { fr: 'Installer le mystère', en: 'Set up the mystery' }, d: { fr: 'La gare qui n’existe pas, l’arrivée du train vivant, l’entrée dans le premier wagon.', en: 'The station that does not exist, the arrival of the living train, stepping into the first carriage.' } },
          { t: { fr: 'Affronter les versions abandonnées', en: 'Face the abandoned versions' }, d: { fr: 'Celle qui a réussi, celle qui a fui, celle qui a trahi, celle devenue violente, celle qui n’a jamais aimé.', en: 'The one who succeeded, the one who fled, the one who betrayed, the one who turned violent, the one who never loved.' } },
          { t: { fr: 'Comprendre', en: 'Understand' }, d: { fr: 'La salle des versions perdues, la valise, le contrôleur qui révèle la vérité, le tunnel d’effacement.', en: 'The hall of lost versions, the suitcase, the conductor who reveals the truth, the tunnel of erasure.' } },
        ],
      },
      { k: 'media', ids: ['exu-4', 'exu-5'], layout: 'offset', cap: { fr: 'La structure du storyboard, puis les douze scènes en version avancée.', en: 'The storyboard structure, then the twelve scenes in their advanced version.' } },
      { k: 'prompt-lab' },
      { k: 'media', ids: ['exu-6', 'exu-7', 'exu-8', 'exu-9'], layout: 'rail', cap: { fr: 'Rôle du prompt, syntaxe, itérations sur la gare puis sur le train.', en: 'Role of the prompt, syntax, iterations on the station then on the train.' } },
      {
        k: 'text', h: { fr: 'La part humaine', en: 'The human part' },
        p: [{
          fr: 'Le modèle propose des images, il ne propose pas de film. L’ordre des wagons, le type de plan, la palette qui vire du brun au blanc, le moment où l’on montre le contrôleur : ces décisions ont été prises en équipe, avant et après chaque génération.',
          en: 'The model offers images; it does not offer a film. The order of the carriages, the type of shot, the palette drifting from brown to white, the moment the conductor appears: those decisions were made by the team, before and after each generation.',
        }],
      },
      {
        k: 'credits', rows: [
          { role: { fr: 'Équipe', en: 'Team' }, names: 'Israe El Fil, Manar Jebylou, Asmae Badaoui, Kenza Mohcine, Hamza Jabri, Islam Moutib' },
          { role: { fr: 'Encadrement', en: 'Supervision' }, names: 'Pr Youssef Jdidou' },
          { role: { fr: 'École', en: 'School' }, names: 'ENSAD, Université Hassan II de Casablanca' },
        ],
      },
    ],
  },
  {
    slug: 'the-cost-of-nothing', d: 'ai-art', title: 'The Cost of Nothing', cover: 'cost-s1', film: 'cost',
    sub: { fr: 'Une pomme, quelques pièces, deux hommes persuadés que l’un des deux doit perdre.', en: 'An apple, a few coins, two men convinced that one of them has to lose.' },
    intro: {
      fr: 'Un court métrage réalisé avec l’IA générative. Un vendeur demande dix, un acheteur n’a que cinq. En moins de deux minutes, la négociation devient une démonstration : coopérer peut créer de la valeur.',
      en: 'A short film made with generative AI. A seller asks for ten; a buyer has only five. In under two minutes the haggling turns into a proof: cooperation can create value.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Court métrage génératif', en: 'Generative short film' } },
      { l: 'length', v: same('1 min 53') },
      { l: 'format', v: { fr: '16:9, voix et sous-titres en français', en: '16:9, French voices and subtitles' } },
      { l: 'tools', v: { fr: 'Image et vidéo génératives, Premiere Pro', en: 'Generative image and video, Premiere Pro' } },
    ],
    blocks: [
      { k: 'film', id: 'cost', title: { fr: 'The Cost of Nothing, court métrage', en: 'The Cost of Nothing, short film' } },
      { k: 'lead', p: { fr: 'Personne ne perd. Ensemble, nous créons plus.', en: 'Nobody loses. Together, we create more.' } },
      {
        k: 'text', h: { fr: 'L’intention', en: 'The intention' },
        p: [{
          fr: 'Le film met en scène une idée d’économie : le jeu à somme positive. Pour qu’elle soit claire sans tableau ni voix d’expert, tout est ramené à un décor de théâtre, une table et deux objets que chacun reconnaît.',
          en: 'The film stages an idea from economics: the positive-sum game. To make it clear without a chart or an expert voice-over, everything is reduced to a theatre set, a table and two objects anyone recognises.',
        }],
      },
      {
        k: 'frames', h: { fr: 'Storyboard', en: 'Storyboard' },
        items: [
          { id: 'cost-s1', t: { fr: 'Le face-à-face. Deux douches de lumière froide, une table trop longue.', en: 'The stand-off. Two cold pools of light, a table that is too long.' } },
          { id: 'cost-s2', t: { fr: '« Si je garde mon argent, je ne l’aurai pas. »', en: '“If I keep my money, I won’t have it.”' } },
          { id: 'cost-s3', t: { fr: 'Dix contre cinq : la négociation se joue vue de dessus, comme sur un plateau.', en: 'Ten versus five: the haggling is shot from above, like a board game.' } },
          { id: 'cost-s4', t: { fr: 'La pomme pourrit. Attendre coûte aussi quelque chose.', en: 'The apple is rotting. Waiting has a price too.' } },
          { id: 'cost-s5', t: { fr: '« Pas une pomme. Toute la caisse. » L’échange devient possible.', en: '“Not one apple. The whole crate.” The trade becomes possible.' } },
          { id: 'cost-s6', t: { fr: 'D’autres mains entrent dans le cadre.', en: 'Other hands enter the frame.' } },
          { id: 'cost-s7', t: { fr: 'La table se remplit des deux côtés.', en: 'The table fills up from both sides.' } },
          { id: 'cost-s8', t: { fr: 'La lumière est devenue chaude. La morale peut s’écrire.', en: 'The light has turned warm. The moral can be written.' } },
        ],
      },
      {
        k: 'list', h: { fr: 'Direction visuelle', en: 'Visual direction' },
        items: [
          { t: { fr: 'Du bleu à l’ambre', en: 'From blue to amber' }, d: { fr: 'La température de couleur suit la relation entre les deux hommes. Elle bascule quand l’acheteur propose de réunir les commandes.', en: 'Colour temperature follows the relationship between the two men. It shifts when the buyer offers to pool orders.' } },
          { t: { fr: 'Le noir comme décor', en: 'Black as a set' }, d: { fr: 'Un fond vide aide à garder visages, costumes et objets cohérents d’un plan généré à l’autre.', en: 'An empty background helps keep faces, costumes and props consistent from one generated shot to the next.' } },
          { t: { fr: 'Des objets qui jouent', en: 'Props that act' }, d: { fr: 'La pomme et la pile de pièces occupent souvent le premier plan. Leur distance mesure l’accord.', en: 'The apple and the stack of coins often take the foreground. The gap between them measures the agreement.' } },
        ],
      },
      {
        k: 'text', h: { fr: 'Générer, puis monter', en: 'Generate, then edit' },
        p: [{
          fr: 'La continuité ne vient pas du modèle, elle vient du découpage : retour régulier au même plan large, inserts serrés sur les mains, rythme calé sur les répliques. Le montage transforme une série d’images en conversation.',
          en: 'Continuity does not come from the model; it comes from the shot list: regular returns to the same wide shot, tight inserts on hands, a rhythm set by the lines. Editing turns a series of images into a conversation.',
        }],
      },
    ],
  },

  {
    slug: 'un-trait-puis-un-autre', d: 'spots', title: 'Un trait, puis un autre', cover: 'trait-s4', film: 'trait',
    sub: { fr: 'Un spot vertical où le mascara arrive à la fin, après l’essentiel.', en: 'A vertical spot where the mascara comes last, after what matters.' },
    intro: {
      fr: 'Nuit bleue, bigoudis, larmes. Le film suit une jeune femme qui touche le fond, puis recommence doucement. Le produit n’apparaît que lorsqu’elle se regarde de nouveau.',
      en: 'Blue night, hair rollers, tears. The film follows a young woman who hits bottom, then slowly begins again. The product only appears once she can look at herself.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Spot publicitaire vertical', en: 'Vertical commercial' } },
      { l: 'sector', v: { fr: 'Beauté', en: 'Beauty' } },
      { l: 'length', v: same('54 s') },
      { l: 'format', v: { fr: 'Reel 9:16, français et darija', en: '9:16 reel, French and Darija' } },
      { l: 'tools', v: same('Premiere Pro, After Effects') },
    ],
    blocks: [
      { k: 'film', id: 'trait', title: { fr: 'Un trait, puis un autre, reel', en: 'Un trait, puis un autre, reel' }, vertical: true },
      { k: 'lead', p: { fr: 'On ne vend pas un regard. On montre comment il revient.', en: 'The film doesn’t sell a look. It shows one coming back.' } },
      {
        k: 'text', h: { fr: 'Le brief que se donne le film', en: 'The brief the film sets itself' }, concept: true,
        p: [{
          fr: 'Parler de maquillage à des spectatrices habituées aux tutoriels et aux promesses. Le film choisit l’inverse d’une démonstration : quarante secondes d’émotion avant le premier gros plan sur le tube.',
          en: 'Talk about make-up to viewers used to tutorials and promises. The film does the opposite of a demo: forty seconds of emotion before the first close-up of the tube.',
        }],
      },
      {
        k: 'frames', vertical: true, h: { fr: 'De la nuit à l’éclosion', en: 'From night to bloom' },
        items: [
          { id: 'trait-s1', t: { fr: 'La fleur est fermée, en noir et blanc.', en: 'The flower is closed, in black and white.' } },
          { id: 'trait-s2', t: { fr: 'Le miroir, d’abord touché de la main.', en: 'The mirror, touched before it is faced.' } },
          { id: 'trait-s3', t: { fr: '« Katbda tkhle9 » : en darija, le début d’une naissance.', en: '“Katbda tkhle9”: in Darija, something starting to take shape.' } },
          { id: 'trait-s4', t: { fr: '« Tu recommences doucement. » La couleur explose.', en: '“You begin again, gently.” Colour bursts in.' } },
          { id: 'trait-s5', t: { fr: 'Le produit entre enfin en scène.', en: 'The product finally enters.' } },
          { id: 'trait-s6', t: { fr: 'Le même œil, maintenant ouvert.', en: 'The same eye, now open.' } },
        ],
      },
      {
        k: 'list', h: { fr: 'Trois langages superposés', en: 'Three layered languages' },
        items: [
          { t: { fr: 'La lumière', en: 'Light' }, d: { fr: 'Un bleu presque monochrome pour l’épuisement, un violet plus chaud pour le retour à soi.', en: 'A near-monochrome blue for exhaustion, a warmer violet for coming back to oneself.' } },
          { t: { fr: 'La pivoine', en: 'The peony' }, d: { fr: 'Un contrepoint simple au visage : fermée et grise, puis ouverte et saturée.', en: 'A simple counterpoint to the face: closed and grey, then open and saturated.' } },
          { t: { fr: 'Le mot', en: 'The word' }, d: { fr: 'Français et darija se répondent, comme dans une conversation intérieure au Maroc. Les typographies changent avec l’état du personnage : grasse, manuscrite, évidée.', en: 'French and Darija answer each other, the way inner speech does in Morocco. Typefaces change with her state: bold, handwritten, hollow.' } },
        ],
      },
      { k: 'note', p: { fr: 'Le mascara filmé est un produit existant de la marque essence, choisi comme sujet du spot. Aucun partenariat avec la marque n’est revendiqué.', en: 'The mascara on screen is an existing product by the brand essence, chosen as the subject of the spot. No partnership with the brand is claimed.' } },
    ],
  },
  {
    slug: 'whats-next-ensad', d: 'spots', title: { fr: 'What’s next ?', en: 'What’s next?' }, cover: 'ensad-s3', film: 'ensad',
    sub: { fr: 'Soixante secondes pour présenter l’ENSAD à celles et ceux qui hésitent encore.', en: 'Sixty seconds to introduce ENSAD to anyone still deciding.' },
    intro: {
      fr: 'Chaque étudiant pose la même question : et après ? Le spot part de ce doute, quitte le bureau, entre dans l’école et présente ses quatre filières, une couleur chacune.',
      en: 'Every student asks the same question: what’s next? The spot starts with that doubt, leaves the desk, walks into the school and introduces its four programmes, one colour each.',
    },
    facts: [
      { l: 'nature', v: { fr: 'Spot institutionnel, ENSAD', en: 'School commercial, ENSAD' } },
      { l: 'sector', v: { fr: 'Enseignement supérieur', en: 'Higher education' } },
      { l: 'length', v: same('60 s') },
      { l: 'role', v: { fr: 'Réalisation, montage, motion design', en: 'Direction, editing, motion design' } },
      { l: 'tools', v: same('Premiere Pro, After Effects') },
    ],
    blocks: [
      { k: 'film', id: 'ensad', title: { fr: 'What’s next ?, spot ENSAD', en: 'What’s next?, ENSAD commercial' } },
      { k: 'lead', p: { fr: 'À l’ENSAD, turn your dream on. L’interrupteur est à l’écran, et il s’allume.', en: 'At ENSAD, turn your dream on. The switch is right there on screen, and it flips.' } },
      {
        k: 'text', h: { fr: 'Objectif', en: 'Objective' },
        p: [{
          fr: 'Une école d’art et de design doit convaincre deux publics en même temps : des lycéens qui veulent se projeter, des parents qui veulent comprendre. Le film répond aux premiers par le ton et le rythme, aux seconds par une structure très lisible.',
          en: 'An art and design school has to convince two audiences at once: students who want to picture themselves there, and parents who want to understand. The film answers the first with tone and pace, the second with a very readable structure.',
        }],
      },
      {
        k: 'frames', h: { fr: 'Quatre filières, un système', en: 'Four programmes, one system' },
        items: [
          { id: 'ensad-s1', t: { fr: 'La question, au téléphone, en format cinéma.', en: 'The question, on the phone, in widescreen.' } },
          { id: 'ensad-s2', t: { fr: 'Le mot « on » devient un interrupteur.', en: 'The word “on” becomes a switch.' } },
          { id: 'ensad-s3', t: { fr: 'L’écran se divise en quatre : le sommaire du film.', en: 'The screen splits in four: the film’s table of contents.' } },
          { id: 'ensad-s4', t: { fr: 'DGD, bleu, une grille de pixels.', en: 'DGD, blue, a grid of pixels.' } },
          { id: 'ensad-s5', t: { fr: 'LMCA, rouge, un diaphragme.', en: 'LMCA, red, a camera iris.' } },
          { id: 'ensad-s6', t: { fr: 'DGI, violet, une fenêtre et son curseur.', en: 'DGI, violet, a window and its cursor.' } },
          { id: 'ensad-s7', t: { fr: 'GDA, vert acide, un volume en fil de fer.', en: 'GDA, acid green, a wireframe volume.' } },
          { id: 'ensad-s8', t: { fr: 'La signature reprend les quatre couleurs en une ligne.', en: 'The sign-off gathers all four colours in a single line.' } },
        ],
      },
      {
        k: 'palette', h: { fr: 'Une couleur par filière', en: 'One colour per programme' },
        p: { fr: 'Le code est posé au bout de vingt secondes, puis réutilisé sans explication jusqu’au logo.', en: 'The code is set after twenty seconds, then reused without explanation right through to the logo.' },
        colors: [
          { hex: '#3b69ff', name: { fr: 'Design graphique et digital', en: 'Graphic and digital design' } },
          { hex: '#ff4a2e', name: { fr: 'Métiers du cinéma et de l’audiovisuel', en: 'Film and audiovisual' } },
          { hex: '#9b78fb', name: { fr: 'Design graphique et interactif', en: 'Graphic and interactive design' } },
          { hex: '#bff128', name: { fr: 'Game design et animation', en: 'Game design and animation' } },
        ],
      },
      {
        k: 'text', h: { fr: 'Une typographie à deux voix', en: 'Type with two voices' },
        p: [{
          fr: 'Une linéale très large énonce les faits : sigles, noms, numéros. Une italique condensée porte l’émotion : question, dream, imagination. Les sous-titres reprennent ce principe et font ressortir un mot par phrase, ce qui garde le film compréhensible sans le son.',
          en: 'A very wide sans states the facts: acronyms, names, numbers. A condensed italic carries the emotion: question, dream, imagination. Subtitles follow the same rule and lift one word per sentence, which keeps the film clear with the sound off.',
        }],
      },
    ],
  },
]
