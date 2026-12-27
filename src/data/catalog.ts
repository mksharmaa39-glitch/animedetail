export type MediaType = 'Anime' | 'Show';

export type PlatformName =
  | 'Crunchyroll'
  | 'Netflix'
  | 'Hulu'
  | 'Max'
  | 'Prime Video'
  | 'Disney+'
  | 'JioHotstar'
  | 'SonyLIV';

export interface WatchOption {
  name: PlatformName;
  url: string;
  region?: string;
}

export type PosterVariant =
  | 'demonslayer'
  | 'spirited'
  | 'bebop'
  | 'jujutsu'
  | 'steinsgate'
  | 'vinland'
  | 'got'
  | 'stranger'
  | 'lastofus'
  | 'bcs'
  | 'onepiece'
  | 'dark'
  | 'frieren'
  | 'hxh'
  | 'sololeveling'
  | 'naruto'
  | 'chainsaw'
  | 'spyxfamily'
  | 'mobpsycho'
  | 'codegeass'
  | 'monster'
  | 'cyberpunk'
  | 'bleach';

export interface TitleEntry {
  id: string;
  title: string;
  originalTitle?: string;
  posterQuery?: string;
  type: MediaType;
  genres: string[];
  year: number;
  endYear?: number | 'Present';
  status: 'Completed' | 'Ongoing' | 'Returning';
  rating: number;
  ratingLabel: string;
  episodes: number;
  seasons: number;
  creator: string;
  shortStoryline: string;
  fullStoryline: string;
  themes: string[];
  watchOn: WatchOption[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  posterVariant?: PosterVariant;
  monogram: string;
}

export const HERO_BACKDROP_IMAGE =
  '/src/assets/images/hero_cinema_skyline_1798384021960.jpg';

const PLATFORM_URLS: Record<PlatformName, string> = {
  Crunchyroll: 'https://www.crunchyroll.com/search?q=',
  Netflix: 'https://www.netflix.com/search?q=',
  Hulu: 'https://www.hulu.com/search?q=',
  Max: 'https://www.max.com/',
  'Prime Video': 'https://www.primevideo.com/search?phrase=',
  'Disney+': 'https://www.disneyplus.com/',
  JioHotstar: 'https://www.hotstar.com/',
  SonyLIV: 'https://www.sonyliv.com/',
};

function watch(
  name: PlatformName,
  query: string,
  region?: string
): WatchOption {
  const base = PLATFORM_URLS[name];
  const url = base.endsWith('=')
    ? `${base}${encodeURIComponent(query)}`
    : base;
  return { name, url, region };
}

export const CATALOG: TitleEntry[] = [
  {
    id: 'breaking-bad',
    title: 'Breaking Bad',
    type: 'Show',
    genres: ['Crime', 'Drama', 'Thriller'],
    year: 2008,
    endYear: 2013,
    status: 'Completed',
    rating: 9.5,
    ratingLabel: '9.5 / 10',
    episodes: 62,
    seasons: 5,
    creator: 'Vince Gilligan',
    shortStoryline:
      'A struggling chemistry teacher diagnosed with terminal cancer partners with a former student to build an empire in the New Mexico desert.',
    fullStoryline:
      'Walter White begins cooking high-purity methamphetamine hoping to secure his family’s financial future before he dies. Teaming up with Jesse Pinkman, his methodical brilliance quickly transforms him from a timid suburban father into a ruthless figure whose pride consumes everyone around him.',
    themes: ['Ambition', 'Transformation', 'Consequences'],
    watchOn: [watch('Netflix', 'Breaking Bad', 'Global')],
    featured: true,
    image: '/src/assets/images/artwork_desert_twilight_1798384022897.jpg',
    imageAlt: 'Empty desert highway leading toward mesas under amber twilight',
    monogram: 'BB',
  },
  {
    id: 'frieren-beyond-journeys-end',
    title: "Frieren: Beyond Journey's End",
    originalTitle: 'Sōsō no Furīren',
    posterQuery: "Sousou no Frieren",
    type: 'Anime',
    genres: ['Adventure', 'Fantasy', 'Drama'],
    year: 2023,
    endYear: 'Present',
    status: 'Returning',
    rating: 9.3,
    ratingLabel: '9.3 / 10',
    episodes: 28,
    seasons: 1,
    creator: 'Madhouse',
    shortStoryline:
      'After defeating the Demon King, an immortal elf mage reflects on the fleeting lives of her former party and journeys north to understand humanity.',
    fullStoryline:
      'When her decade-long quest ends, Frieren realizes how little she truly knew her mortal companions before old age takes them away. Taking on a bright apprentice named Fern and a gentle warrior named Stark, she retraces the roads of her past toward Aureole—the resting place of souls.',
    themes: ['Memory', 'Time', 'Quiet Friendship'],
    watchOn: [
      watch('Crunchyroll', 'Frieren', 'Global'),
      watch('Hulu', 'Frieren', 'US'),
      watch('Disney+', 'Frieren', 'Select regions'),
      watch('SonyLIV', 'Frieren', 'India'),
      watch('Prime Video', 'Frieren', 'Add-on / Select regions'),
    ],
    image: '/src/assets/images/artwork_frieren_meadow_ruins_1798384530025.jpg',
    imageAlt: 'Ancient mossy stone ruins in a sunlit meadow of pale blue flowers',
    posterVariant: 'frieren',
    monogram: 'FR',
  },
  {
    id: 'game-of-thrones',
    title: 'Game of Thrones',
    type: 'Show',
    genres: ['Fantasy', 'Drama', 'Action'],
    year: 2011,
    endYear: 2019,
    status: 'Completed',
    rating: 9.2,
    ratingLabel: '9.2 / 10',
    episodes: 73,
    seasons: 8,
    creator: 'David Benioff & D. B. Weiss',
    shortStoryline:
      'Noble houses scheme, betray, and wage sweeping wars for the Iron Throne while an ancient winter threat gathers beyond the northern Wall.',
    fullStoryline:
      'From the stark stone halls of Winterfell to the sunlit courts of King’s Landing, rival dynasties trade alliances for dominion over Westeros. Meanwhile, across the narrow sea, an exiled heir rises beside reborn dragons as winter draws closer for every realm.',
    themes: ['Power', 'Loyalty', 'Legacy'],
    watchOn: [
      watch('Max', 'Game of Thrones', 'US'),
      watch('Prime Video', 'Game of Thrones', 'Max add-on'),
      watch('JioHotstar', 'Game of Thrones', 'India'),
    ],
    image: '/src/assets/images/artwork_iron_north_citadel_1798384532005.jpg',
    imageAlt: 'Snow-covered medieval fortress overlooking frozen pine forests at twilight',
    posterVariant: 'got',
    monogram: 'GT',
  },
  {
    id: 'attack-on-titan',
    title: 'Attack on Titan',
    originalTitle: 'Shingeki no Kyojin',
    type: 'Anime',
    genres: ['Action', 'Dark Fantasy', 'Drama'],
    year: 2013,
    endYear: 2023,
    status: 'Completed',
    rating: 9.1,
    ratingLabel: '9.1 / 10',
    episodes: 94,
    seasons: 4,
    creator: 'Wit Studio / MAPPA',
    shortStoryline:
      'Humanity lives behind colossal walls to survive giant humanoid Titans, until a breach forces young soldiers into a brutal fight for the truth.',
    fullStoryline:
      'After a century of uneasy peace inside three concentric walls, a towering Colossal Titan shatters the outer gate and destroys Eren Yeager’s hometown. Joining the Scout Regiment alongside Mikasa and Armin, Eren uncovers political conspiracies, inherited memories, and the devastating history dividing the world beyond the sea.',
    themes: ['Freedom', 'Survival', 'Cycle of War'],
    watchOn: [
      watch('Crunchyroll', 'Attack on Titan', 'Global'),
      watch('Hulu', 'Attack on Titan', 'US'),
      watch('Netflix', 'Attack on Titan', 'Select regions'),
    ],
    featured: true,
    image: '/src/assets/images/artwork_walled_citadel_1798384020038.jpg',
    imageAlt: 'Towering stone fortress walls beneath stormy twilight clouds',
    monogram: 'AT',
  },
  {
    id: 'fullmetal-alchemist-brotherhood',
    title: 'Fullmetal Alchemist: Brotherhood',
    originalTitle: 'Hagane no Renkinjutsushi',
    type: 'Anime',
    genres: ['Adventure', 'Fantasy', 'Drama'],
    year: 2009,
    endYear: 2010,
    status: 'Completed',
    rating: 9.1,
    ratingLabel: '9.1 / 10',
    episodes: 64,
    seasons: 1,
    creator: 'Bones',
    shortStoryline:
      'Two brothers lose parts of their bodies in a forbidden alchemy ritual and journey across a militarized nation searching for the Philosopher’s Stone.',
    fullStoryline:
      'Driven by grief after trying to resurrect their mother, Edward and Alphonse Elric pay a devastating toll to the law of equivalent exchange. Becoming a State Alchemist to trace the legendary Philosopher’s Stone, the brothers unravel a nationwide conspiracy led by immortal homunculi hiding beneath Amestris.',
    themes: ['Brotherhood', 'Sacrifice', 'Equivalent Exchange'],
    watchOn: [
      watch('Crunchyroll', 'Fullmetal Alchemist Brotherhood', 'Global'),
      watch('Hulu', 'Fullmetal Alchemist Brotherhood', 'US'),
      watch('Netflix', 'Fullmetal Alchemist Brotherhood', 'Select regions'),
    ],
    featured: true,
    image: '/src/assets/images/artwork_alchemy_square_1798384022159.jpg',
    imageAlt: 'Illuminated European brick square and clocktower at blue hour',
    monogram: 'FA',
  },
  {
    id: 'arcane',
    title: 'Arcane',
    type: 'Show',
    genres: ['Animation', 'Action', 'Sci-Fi'],
    year: 2021,
    endYear: 2024,
    status: 'Completed',
    rating: 9.0,
    ratingLabel: '9.0 / 10',
    episodes: 18,
    seasons: 2,
    creator: 'Fortiche / Riot Games',
    shortStoryline:
      'Two sisters end up on opposite sides of an escalating conflict between the gilded city of Piltover and the oppressed undercity of Zaun.',
    fullStoryline:
      'In a world divided by inequality and volatile arcane technology known as Hextech, orphaned sisters Vi and Powder are torn apart by tragedy. As scientists chase progress above and revolutionaries fight for survival below, love and loyalty fracture into open war.',
    themes: ['Division', 'Family', 'Progress'],
    watchOn: [watch('Netflix', 'Arcane', 'Global Original')],
    featured: true,
    image: '/src/assets/images/artwork_foundry_cliffside_1798384023735.jpg',
    imageAlt: 'Tiered brass and glass cliffside city glowing over canyon mist',
    monogram: 'AR',
  },
  {
    id: 'hunter-x-hunter',
    title: 'Hunter x Hunter (2011)',
    originalTitle: 'Hantā x Hantā',
    posterQuery: 'Hunter x Hunter 2011',
    type: 'Anime',
    genres: ['Adventure', 'Action', 'Fantasy'],
    year: 2011,
    endYear: 2014,
    status: 'Completed',
    rating: 9.0,
    ratingLabel: '9.0 / 10',
    episodes: 148,
    seasons: 6,
    creator: 'Madhouse',
    shortStoryline:
      'A spirited boy leaves home to pass the dangerous Hunter Exam and track down the legendary father who vanished years before.',
    fullStoryline:
      'Gon Freecss befriends Killua, Kurapika, and Leorio as they confront treacherous trials, underground crime syndicates, and deadly Nen masters. Beneath its bright adventure surface, the story evolves into one of anime’s sharpest examinations of friendship, obsession, and morality.',
    themes: ['Friendship', 'Growth', 'Moral Ambiguity'],
    watchOn: [
      watch('Crunchyroll', 'Hunter x Hunter', 'Global'),
      watch('Netflix', 'Hunter x Hunter', 'Global / Select regions'),
      watch('Hulu', 'Hunter x Hunter', 'US'),
      watch('SonyLIV', 'Hunter x Hunter', 'India'),
    ],
    image: '/src/assets/images/artwork_hxh_emerald_horizon_1798384531520.jpg',
    imageAlt: 'Emerald cliffside waterfalls tumbling into misty canyon lakes',
    posterVariant: 'hxh',
    monogram: 'HH',
  },
  {
    id: 'steins-gate',
    title: 'Steins;Gate',
    originalTitle: 'Shutainzu Gēto',
    type: 'Anime',
    genres: ['Sci-Fi', 'Thriller', 'Mystery'],
    year: 2011,
    endYear: 2011,
    status: 'Completed',
    rating: 9.0,
    ratingLabel: '9.0 / 10',
    episodes: 24,
    seasons: 1,
    creator: 'White Fox',
    shortStoryline:
      'An eccentric Akihabara lab invents a device that sends text messages into the past, trapping them in a spiraling race to undo devastating timelines.',
    fullStoryline:
      'Self-proclaimed mad scientist Rintaro Okabe and his small circle accidentally turn a modified microwave into a temporal communicator. What begins as playful curiosity turns urgent when a shadowy organization closes in and every altered message exacts a higher personal price.',
    themes: ['Time', 'Fate', 'Sacrifice'],
    watchOn: [
      watch('Crunchyroll', 'Steins Gate', 'Global'),
      watch('Netflix', 'Steins Gate', 'Select regions'),
    ],
    image: '/src/assets/images/artwork_akihabara_clock_lab_1798384261977.jpg',
    imageAlt: 'Dimly lit Tokyo electronics workbench overlooking rainy Akihabara night lights',
    monogram: 'SG',
  },
  {
    id: 'one-piece',
    title: 'One Piece',
    originalTitle: 'Wan Pīsu',
    type: 'Anime',
    genres: ['Adventure', 'Action', 'Fantasy'],
    year: 1999,
    endYear: 'Present',
    status: 'Ongoing',
    rating: 9.0,
    ratingLabel: '9.0 / 10',
    episodes: 1122,
    seasons: 21,
    creator: 'Toei Animation',
    shortStoryline:
      'A rubber-bodied optimist gathers a loyal crew of dreamers to sail the treacherous Grand Line and claim the legendary treasure known as One Piece.',
    fullStoryline:
      'Inspired by the pirate king’s final words, Monkey D. Luffy sets sail with nothing more than a straw hat and unbreakable conviction. Across floating restaurants, sky islands, and embattled kingdoms, the Straw Hat crew topples tyrants and defends every friend they make along the horizon.',
    themes: ['Dreams', 'Friendship', 'Freedom'],
    watchOn: [
      watch('Crunchyroll', 'One Piece', 'Global'),
      watch('Netflix', 'One Piece', 'Global / Select regions'),
      watch('Hulu', 'One Piece', 'US'),
    ],
    image: '/src/assets/images/artwork_ocean_sun_voyage_1798384259442.jpg',
    imageAlt: 'Classic wooden sailing ship gliding toward a golden sunset arch on deep turquoise sea',
    monogram: 'OP',
  },
  {
    id: 'bleach-tybw',
    title: 'Bleach: Thousand-Year Blood War',
    originalTitle: 'Burīchi: Sennen Kessen-hen',
    posterQuery: 'Bleach Sennen Kessen-hen',
    type: 'Anime',
    genres: ['Action', 'Supernatural', 'Adventure'],
    year: 2022,
    endYear: 'Present',
    status: 'Ongoing',
    rating: 9.0,
    ratingLabel: '9.0 / 10',
    episodes: 40,
    seasons: 3,
    creator: 'Pierrot Films',
    shortStoryline:
      'An ancient empire of Quincy warriors rises to annihilate the Soul Society, forcing Ichigo Kurosaki to confront the truth of his own origins.',
    fullStoryline:
      'When masked hollows suddenly vanish from the balance of souls, the Wandenreich launches a devastating assault on the Soul Reapers. Pushing every Bankai and captain to their limit, Ichigo uncovers long-buried family secrets while racing to save all three realms from collapse.',
    themes: ['Duty', 'Heritage', 'Resilience'],
    watchOn: [
      watch('Hulu', 'Bleach Thousand-Year Blood War', 'US'),
      watch('Disney+', 'Bleach Thousand-Year Blood War', 'International'),
      watch('JioHotstar', 'Bleach', 'India'),
      watch('Crunchyroll', 'Bleach', 'Select regions'),
    ],
    posterVariant: 'bleach',
    monogram: 'BL',
  },
  {
    id: 'better-call-saul',
    title: 'Better Call Saul',
    type: 'Show',
    genres: ['Crime', 'Drama'],
    year: 2015,
    endYear: 2022,
    status: 'Completed',
    rating: 9.0,
    ratingLabel: '9.0 / 10',
    episodes: 63,
    seasons: 6,
    creator: 'Vince Gilligan & Peter Gould',
    shortStoryline:
      'A small-time public defender desperately chasing respect slowly abandons the law to become the slick criminal lawyer Saul Goodman.',
    fullStoryline:
      'Years before meeting Walter White, hustler-turned-attorney Jimmy McGill struggles to win approval from his brilliant older brother Chuck and find stability with partner Kim Wexler. Each shortcut blurs ethical boundaries until cartel ties and personal grief lock his fate in place.',
    themes: ['Identity', 'Morality', 'Integrity'],
    watchOn: [watch('Netflix', 'Better Call Saul', 'Global')],
    posterVariant: 'bcs',
    monogram: 'BC',
  },
  {
    id: 'death-note',
    title: 'Death Note',
    originalTitle: 'Desu Nōto',
    type: 'Anime',
    genres: ['Thriller', 'Mystery', 'Psychological'],
    year: 2006,
    endYear: 2007,
    status: 'Completed',
    rating: 8.9,
    ratingLabel: '8.9 / 10',
    episodes: 37,
    seasons: 1,
    creator: 'Madhouse',
    shortStoryline:
      'A brilliant student discovers a supernatural notebook that kills anyone whose name is written inside, sparking a tense duel with an eccentric detective.',
    fullStoryline:
      'When Light Yagami finds a notebook dropped by the bored shinigami Ryuk, he resolves to purge crime from the world under the alias Kira. Interpol turns to the anonymous mastermind known only as L, triggering a razor-sharp battle of deduction where a single mistake means death.',
    themes: ['Justice', 'Obsession', 'Cat and Mouse'],
    watchOn: [
      watch('Netflix', 'Death Note', 'Global / Select regions'),
      watch('Crunchyroll', 'Death Note', 'Select regions'),
      watch('Hulu', 'Death Note', 'US'),
    ],
    featured: true,
    image: '/src/assets/images/artwork_noir_rain_desk_1798384022902.jpg',
    imageAlt: 'Dark leather notebook beside a fountain pen under a warm desk lamp',
    monogram: 'DN',
  },
  {
    id: 'cowboy-bebop',
    title: 'Cowboy Bebop',
    originalTitle: 'Kaubōi Bibappu',
    type: 'Anime',
    genres: ['Sci-Fi', 'Action', 'Drama'],
    year: 1998,
    endYear: 1999,
    status: 'Completed',
    rating: 8.9,
    ratingLabel: '8.9 / 10',
    episodes: 26,
    seasons: 1,
    creator: 'Sunrise',
    shortStoryline:
      'A ragtag crew of bounty hunters drifts across a jazzy future solar system, chasing outlaw payouts while trying to outrun their own pasts.',
    fullStoryline:
      'Aboard the weathered spaceship Bebop, former syndicate hitman Spike Spiegel and ex-cop Jet Black scrape by hunting interplanetary fugitives. Joined by sharp-tongued con artist Faye, hacker Ed, and a brilliant corgi named Ein, each episode blends noir heartbreak, dry humor, and unforgettable jazz.',
    themes: ['Nostalgia', 'Isolation', 'Second Chances'],
    watchOn: [
      watch('Crunchyroll', 'Cowboy Bebop', 'Global'),
      watch('Hulu', 'Cowboy Bebop', 'US'),
      watch('Netflix', 'Cowboy Bebop', 'Select regions'),
    ],
    image: '/src/assets/images/artwork_noir_space_jazz_1798384261954.jpg',
    imageAlt: 'Weathered starship parked on a rain-slicked landing pad beneath a giant crescent moon',
    monogram: 'CB',
  },
  {
    id: 'vinland-saga',
    title: 'Vinland Saga',
    originalTitle: 'Vinrando Saga',
    type: 'Anime',
    genres: ['Action', 'Drama', 'Adventure'],
    year: 2019,
    endYear: 'Present',
    status: 'Returning',
    rating: 8.8,
    ratingLabel: '8.8 / 10',
    episodes: 48,
    seasons: 2,
    creator: 'Wit Studio / MAPPA',
    shortStoryline:
      'Raised in a band of mercenaries to avenge his father, a young Viking warrior gradually questions whether true strength requires a sword.',
    fullStoryline:
      'After witnessing his father Thors slain in cold blood, Thorfinn spends his youth fighting in Askeladd’s brutal warband during the Danish invasion of England. Stripped of his vengeance, his journey evolves into a quiet, deeply moving search for redemption and a peaceful land called Vinland.',
    themes: ['Redemption', 'Peace', 'Honor'],
    watchOn: [
      watch('Netflix', 'Vinland Saga', 'Global'),
      watch('Crunchyroll', 'Vinland Saga', 'Select regions'),
      watch('Prime Video', 'Vinland Saga', 'Season 1 in select regions'),
    ],
    image: '/src/assets/images/artwork_viking_fjord_dawn_1798384263848.jpg',
    imageAlt: 'Viking longship gliding across a calm misty Nordic fjord at cold amber dawn',
    monogram: 'VS',
  },
  {
    id: 'naruto-shippuden',
    title: 'Naruto Shippuden',
    originalTitle: 'Naruto Shippūden',
    posterQuery: 'Naruto Shippuuden',
    type: 'Anime',
    genres: ['Action', 'Adventure', 'Fantasy'],
    year: 2007,
    endYear: 2017,
    status: 'Completed',
    rating: 8.7,
    ratingLabel: '8.7 / 10',
    episodes: 500,
    seasons: 21,
    creator: 'Studio Pierrot',
    shortStoryline:
      'Returning older and stronger, Naruto fights to bring back his stray rival Sasuke while defending the ninja world from the shadowy Akatsuki.',
    fullStoryline:
      'After two years of training away from the Hidden Leaf Village, Naruto Uzumaki faces escalating threats targeting the tailed beasts sealed within shinobi. Forged through heartbreak, loss, and stubborn empathy, his quest to become Hokage reshapes an entire era of warfare.',
    themes: ['Perseverance', 'Bonds', 'Forgiveness'],
    watchOn: [
      watch('Crunchyroll', 'Naruto Shippuden', 'Global'),
      watch('Netflix', 'Naruto Shippuden', 'Select regions'),
      watch('Hulu', 'Naruto Shippuden', 'US'),
      watch('SonyLIV', 'Naruto Shippuden', 'India'),
    ],
    image: '/src/assets/images/artwork_hidden_leaf_valley_1798384530728.jpg',
    imageAlt: 'Traditional Japanese mountain village nestled in a golden-hour cedar valley',
    posterVariant: 'naruto',
    monogram: 'NS',
  },
  {
    id: 'code-geass',
    title: 'Code Geass: Lelouch of the Rebellion',
    originalTitle: 'Kōdo Giasu',
    posterQuery: 'Code Geass Hangyaku no Lelouch',
    type: 'Anime',
    genres: ['Sci-Fi', 'Drama', 'Thriller'],
    year: 2006,
    endYear: 2008,
    status: 'Completed',
    rating: 8.7,
    ratingLabel: '8.7 / 10',
    episodes: 50,
    seasons: 2,
    creator: 'Sunrise',
    shortStoryline:
      'An exiled prince gains the power of absolute obedience and wages a masked rebellion against the superpower occupying Japan.',
    fullStoryline:
      'Granted the mysterious Geass by an immortal girl named C.C., student genius Lelouch vi Britannia dons the persona Zero to command a resistance army in mecha warfare. Every victory demands ruthless chess moves that collide painfully with his childhood friendship with Suzaku.',
    themes: ['Revolution', 'Strategy', 'Duality'],
    watchOn: [
      watch('Crunchyroll', 'Code Geass', 'Global'),
      watch('Netflix', 'Code Geass', 'Select regions'),
      watch('SonyLIV', 'Code Geass', 'India'),
    ],
    posterVariant: 'codegeass',
    monogram: 'CG',
  },
  {
    id: 'monster',
    title: 'Monster',
    posterQuery: 'Monster Naoki Urasawa',
    type: 'Anime',
    genres: ['Mystery', 'Psychological', 'Thriller'],
    year: 2004,
    endYear: 2005,
    status: 'Completed',
    rating: 8.7,
    ratingLabel: '8.7 / 10',
    episodes: 74,
    seasons: 1,
    creator: 'Madhouse',
    shortStoryline:
      'A gifted neurosurgeon sacrifices his career to save a young boy’s life, only to spend years hunting the cold-blooded killer that child becomes.',
    fullStoryline:
      'In late-1980s Germany, Dr. Kenzo Tenma defies hospital politics to operate on an orphaned boy instead of the mayor. Nine years later, a trail of eerie murders leads Tenma across post-Cold War Europe to confront Johan Liebert—and the moral weight of every life saved.',
    themes: ['Humanity', 'Guilt', 'Moral Weight'],
    watchOn: [watch('Netflix', 'Monster', 'Global')],
    posterVariant: 'monster',
    monogram: 'MN',
  },
  {
    id: 'dark',
    title: 'Dark',
    type: 'Show',
    genres: ['Sci-Fi', 'Mystery', 'Thriller'],
    year: 2017,
    endYear: 2020,
    status: 'Completed',
    rating: 8.7,
    ratingLabel: '8.7 / 10',
    episodes: 26,
    seasons: 3,
    creator: 'Baran bo Odar & Jantje Friese',
    shortStoryline:
      'A missing child in a quiet German town uncovers a labyrinth of secrets spanning four interconnected families and three generations.',
    fullStoryline:
      'Set in rain-drenched Winden beside a looming nuclear plant, the disappearance of two boys fractures the illusion of suburban calm. Beneath the forest caves lies a temporal knot that forces characters to confront how past trauma shapes every future choice.',
    themes: ['Determinism', 'Memory', 'Interconnection'],
    watchOn: [watch('Netflix', 'Dark', 'Global Original')],
    posterVariant: 'dark',
    monogram: 'DK',
  },
  {
    id: 'the-last-of-us',
    title: 'The Last of Us',
    type: 'Show',
    genres: ['Drama', 'Sci-Fi', 'Thriller'],
    year: 2023,
    endYear: 'Present',
    status: 'Returning',
    rating: 8.7,
    ratingLabel: '8.7 / 10',
    episodes: 16,
    seasons: 2,
    creator: 'Craig Mazin & Neil Druckmann',
    shortStoryline:
      'Two decades after a fungal pandemic shatters civilization, a hardened smuggler escorts an immune teenager across a ruined America.',
    fullStoryline:
      'Hiring on for what begins as a desperate job out of Boston’s quarantine zone, Joel grows fiercely protective of sharp-tongued fourteen-year-old Ellie. Together they cross collapsed cities and fragile survivor enclaves where human grief proves as dangerous as the infected.',
    themes: ['Grief', 'Devotion', 'Survival'],
    watchOn: [
      watch('Max', 'The Last of Us', 'US'),
      watch('Prime Video', 'The Last of Us', 'Max add-on'),
      watch('JioHotstar', 'The Last of Us', 'India'),
    ],
    posterVariant: 'lastofus',
    monogram: 'TL',
  },
  {
    id: 'demon-slayer',
    title: 'Demon Slayer',
    originalTitle: 'Kimetsu no Yaiba',
    type: 'Anime',
    genres: ['Action', 'Dark Fantasy', 'Adventure'],
    year: 2019,
    endYear: 'Present',
    status: 'Ongoing',
    rating: 8.6,
    ratingLabel: '8.6 / 10',
    episodes: 63,
    seasons: 4,
    creator: 'ufotable',
    shortStoryline:
      'After a demon attack leaves his sister transformed, a kindhearted boy trains as a swordsman to restore her humanity and avenge his family.',
    fullStoryline:
      'Tanjiro Kamado’s quiet mountain life collapses when demons slaughter his family and curse his younger sister Nezuko. Guided by the Demon Slayer Corps, he masters breathing-based swordsmanship and faces the Twelve Kizuki while protecting Nezuko’s fading humanity.',
    themes: ['Compassion', 'Resilience', 'Duty'],
    watchOn: [
      watch('Crunchyroll', 'Demon Slayer', 'Global'),
      watch('Netflix', 'Demon Slayer', 'Global / Select regions'),
      watch('Hulu', 'Demon Slayer', 'US'),
      watch('Prime Video', 'Demon Slayer', 'Crunchyroll add-on'),
    ],
    image: '/src/assets/images/artwork_bamboo_moon_sword_1798384260162.jpg',
    imageAlt: 'Moonlit Japanese bamboo forest path glowing with warm paper lanterns and distant torii gate',
    monogram: 'DS',
  },
  {
    id: 'solo-leveling',
    title: 'Solo Leveling',
    originalTitle: 'Ore dake Level Up na Ken',
    posterQuery: 'Solo Leveling',
    type: 'Anime',
    genres: ['Action', 'Dark Fantasy', 'Adventure'],
    year: 2024,
    endYear: 'Present',
    status: 'Ongoing',
    rating: 8.6,
    ratingLabel: '8.6 / 10',
    episodes: 25,
    seasons: 2,
    creator: 'A-1 Pictures',
    shortStoryline:
      'Dubbed the world’s weakest hunter, Sung Jinwoo survives a deadly double dungeon and awakens a rare interface that lets him level up endlessly.',
    fullStoryline:
      'In a world where monsters pour through dimensional gates, low-rank hunter Sung Jinwoo risks everything just to pay his mother’s hospital bills. After a harrowing ambush leaves him chosen by a mysterious System, he rises from the bottom to command shadows and challenge monarchs.',
    themes: ['Progression', 'Survival', 'Determination'],
    watchOn: [
      watch('Crunchyroll', 'Solo Leveling', 'Global'),
      watch('Prime Video', 'Solo Leveling', 'Crunchyroll add-on'),
      watch('Netflix', 'Solo Leveling', 'Select regions'),
    ],
    image: '/src/assets/images/artwork_shadow_dungeon_gate_1798384530817.jpg',
    imageAlt: 'Glowing cobalt-blue portal swirling inside a dark stone temple',
    posterVariant: 'sololeveling',
    monogram: 'SL',
  },
  {
    id: 'mob-psycho-100',
    title: 'Mob Psycho 100',
    originalTitle: 'Mobu Saiko Hyaku',
    type: 'Anime',
    genres: ['Action', 'Supernatural', 'Drama'],
    year: 2016,
    endYear: 2022,
    status: 'Completed',
    rating: 8.6,
    ratingLabel: '8.6 / 10',
    episodes: 37,
    seasons: 3,
    creator: 'Bones',
    shortStoryline:
      'An extraordinarily powerful middle-school esper suppresses his emotions to live a normal life, apprenticing under a charming con-artist exorcist.',
    fullStoryline:
      'Shigeo “Mob” Kageyama could level a city with his mind, yet all he truly wants is to join the Body Improvement Club and speak up with confidence. Bursting with kinetic animation and warmth, the series celebrates genuine kindness over raw power.',
    themes: ['Self-Acceptance', 'Empathy', 'Growth'],
    watchOn: [
      watch('Crunchyroll', 'Mob Psycho 100', 'Global'),
      watch('Hulu', 'Mob Psycho 100', 'US'),
      watch('Netflix', 'Mob Psycho 100', 'Select regions'),
      watch('JioHotstar', 'Mob Psycho 100', 'India'),
      watch('SonyLIV', 'Mob Psycho 100', 'India'),
    ],
    posterVariant: 'mobpsycho',
    monogram: 'MP',
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    type: 'Show',
    genres: ['Sci-Fi', 'Mystery', 'Supernatural'],
    year: 2016,
    endYear: 'Present',
    status: 'Returning',
    rating: 8.6,
    ratingLabel: '8.6 / 10',
    episodes: 34,
    seasons: 4,
    creator: 'The Duffer Brothers',
    shortStoryline:
      'When a young boy vanishes in 1980s Indiana, his friends cross paths with a mysterious girl and a dark mirror dimension lurking beneath their town.',
    fullStoryline:
      'In sleepy Hawkins, a routine bike ride home ends with the disappearance of Will Byers and the discovery of a secret laboratory experiment. Alongside Eleven, a runaway with telekinetic powers, a group of kids, teens, and a weary police chief confront creatures from the Upside Down.',
    themes: ['Friendship', 'Courage', 'Coming of Age'],
    watchOn: [watch('Netflix', 'Stranger Things', 'Global Original')],
    posterVariant: 'stranger',
    monogram: 'ST',
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    originalTitle: 'Jujutsu Kaisen',
    type: 'Anime',
    genres: ['Action', 'Dark Fantasy', 'Supernatural'],
    year: 2020,
    endYear: 'Present',
    status: 'Ongoing',
    rating: 8.5,
    ratingLabel: '8.5 / 10',
    episodes: 47,
    seasons: 2,
    creator: 'MAPPA',
    shortStoryline:
      'A teenager swallows a cursed relic to save his friends, becoming host to an ancient spirit while training inside a secret school for sorcerers.',
    fullStoryline:
      'Yuji Itadori is thrust into the hidden world of Cursed Spirits after ingesting a finger belonging to Ryomen Sukuna. Enrolling at Tokyo Jujutsu High under the enigmatic Satoru Gojo, he balances fierce battles with a race to locate the remaining relics before his scheduled execution.',
    themes: ['Resolve', 'Mortality', 'Burden'],
    watchOn: [
      watch('Crunchyroll', 'Jujutsu Kaisen', 'Global'),
      watch('Netflix', 'Jujutsu Kaisen', 'Global / Select regions'),
      watch('Hulu', 'Jujutsu Kaisen', 'US'),
    ],
    image: '/src/assets/images/artwork_shrine_crimson_night_1798384260850.jpg',
    imageAlt: 'Ancient vermilion Japanese torii shrine overlooking night rooftops under crimson storm clouds',
    monogram: 'JK',
  },
  {
    id: 'chainsaw-man',
    title: 'Chainsaw Man',
    originalTitle: 'Chensō Man',
    type: 'Anime',
    genres: ['Action', 'Dark Fantasy', 'Supernatural'],
    year: 2022,
    endYear: 'Present',
    status: 'Returning',
    rating: 8.4,
    ratingLabel: '8.4 / 10',
    episodes: 12,
    seasons: 1,
    creator: 'MAPPA',
    shortStoryline:
      'Merged with his pet chainsaw devil after a fatal betrayal, a broke teenager is recruited by a covert agency to hunt nightmares for a warm meal.',
    fullStoryline:
      'Denji dreams only of simple pleasures—toast with jam, a roof overhead, and genuine affection. Recruited by the enigmatic Makima into Public Safety Devil Hunters alongside Aki and Power, he plunges into chaotic, cinema-inspired battles where survival comes at a wild price.',
    themes: ['Desire', 'Belonging', 'Chaos'],
    watchOn: [
      watch('Crunchyroll', 'Chainsaw Man', 'Global'),
      watch('Hulu', 'Chainsaw Man', 'US'),
      watch('Netflix', 'Chainsaw Man', 'Select regions'),
    ],
    posterVariant: 'chainsaw',
    monogram: 'CM',
  },
  {
    id: 'spy-x-family',
    title: 'Spy x Family',
    originalTitle: 'Supai Famirī',
    posterQuery: 'Spy x Family',
    type: 'Anime',
    genres: ['Action', 'Adventure', 'Drama'],
    year: 2022,
    endYear: 'Present',
    status: 'Returning',
    rating: 8.3,
    ratingLabel: '8.3 / 10',
    episodes: 37,
    seasons: 2,
    creator: 'Wit Studio / CloverWorks',
    shortStoryline:
      'A master spy builds a fake family for a mission—unaware that his new wife is a deadly assassin and his adopted daughter can read minds.',
    fullStoryline:
      'To preserve fragile peace between rival nations, agent Twilight must enroll a daughter at an elite academy and get close to a reclusive politician. Only young Anya knows everyone’s true secrets, turning espionage exams, family dinners, and school days into warm, sharp comedy.',
    themes: ['Found Family', 'Secrets', 'Warmth'],
    watchOn: [
      watch('Crunchyroll', 'Spy x Family', 'Global'),
      watch('Netflix', 'Spy x Family', 'Global / Select regions'),
      watch('Hulu', 'Spy x Family', 'US'),
    ],
    posterVariant: 'spyxfamily',
    monogram: 'SF',
  },
  {
    id: 'cyberpunk-edgerunners',
    title: 'Cyberpunk: Edgerunners',
    originalTitle: 'Saibāpanku: Ejjirannāzu',
    posterQuery: 'Cyberpunk Edgerunners',
    type: 'Anime',
    genres: ['Sci-Fi', 'Action', 'Crime'],
    year: 2022,
    endYear: 2022,
    status: 'Completed',
    rating: 8.3,
    ratingLabel: '8.3 / 10',
    episodes: 10,
    seasons: 1,
    creator: 'Studio Trigger',
    shortStoryline:
      'A street kid trying to survive a chrome-obsessed metropolis installs illegal military cyberware and joins a reckless crew of mercenaries.',
    fullStoryline:
      'Set in the towering sprawl of Night City, David Martinez loses everything and turns to the underground world of edgerunners after meeting netrunner Lucy. Electric, tender, and devastating, his ten-episode sprint asks how brightly a life can burn before the city consumes it.',
    themes: ['Ambition', 'Humanity', 'Love'],
    watchOn: [watch('Netflix', 'Cyberpunk Edgerunners', 'Global Original')],
    image: '/src/assets/images/artwork_night_city_monorail_1798384531895.jpg',
    imageAlt: 'Futuristic rainy metropolis illuminated by an elevated amber monorail at night',
    posterVariant: 'cyberpunk',
    monogram: 'CE',
  },
];

export const ALL_GENRES: string[] = Array.from(
  new Set(CATALOG.flatMap((item) => item.genres))
).sort();

export const ALL_PLATFORMS: PlatformName[] = Array.from(
  new Set(CATALOG.flatMap((item) => item.watchOn.map((w) => w.name)))
).sort() as PlatformName[];
