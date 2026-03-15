export interface ImageMeta {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const images: Record<string, ImageMeta> = {
  hero: {
    src: '/images/hero.webp',
    alt: 'Nicholas Barker, headshot portrait in white polo shirt',
    width: 480,
    height: 640,
  },
  tennisTeam: {
    src: '/images/tennis-team.webp',
    alt: 'Nick with teammates on the tennis court at Geelong Grammar School',
    width: 480,
    height: 640,
  },
  skiTeam: {
    src: '/images/ski-team.webp',
    alt: 'Nick with a teammate at Mt Buller ski resort during school years',
    width: 480,
    height: 640,
  },
  youYangs: {
    src: '/images/you-yangs.webp',
    alt: 'Nick standing on a rocky summit at the You Yangs, photographing the Victorian landscape at sunset',
    width: 480,
    height: 640,
  },
  nzHiking: {
    src: '/images/nz-hiking.webp',
    alt: 'Nick hiking above Queenstown, New Zealand with mountains and Lake Wakatipu in the background',
    width: 480,
    height: 640,
  },
  marathon2019: {
    src: '/images/marathon-2019.webp',
    alt: 'Nick at the Melbourne Marathon finish line wearing his finisher medal, bib number 3689',
    width: 480,
    height: 640,
  },
  marathon2024: {
    src: '/images/marathon-2024.webp',
    alt: 'Nick holding his Melbourne Marathon Festival medal',
    width: 480,
    height: 640,
  },
  marathonSydney2025: {
    src: '/images/marathon-sydney-2025.webp',
    alt: 'Nick after completing the Sydney Marathon with finisher medal, bib number 3858',
    width: 480,
    height: 640,
  },
  mts2025: {
    src: '/images/mts-2025.webp',
    alt: 'Nick at the Mountain to Surf finish area wearing bib number 119',
    width: 480,
    height: 640,
  },
  mts2023: {
    src: '/images/mts-2023.webp',
    alt: 'Nick at the finish of the Mountain to Surf run, bib number 796',
    width: 430,
    height: 640,
  },
  pierToPub2025: {
    src: '/images/pier-to-pub-2025.webp',
    alt: 'Nick after the Pier to Pub ocean swim at Lorne, with dramatic clouds over the beach',
    width: 480,
    height: 640,
  },
  trail2012: {
    src: '/images/trail-2012.webp',
    alt: 'Nick running a trail race through Australian bushland, bib number 320',
    width: 427,
    height: 640,
  },
  charity2014: {
    src: '/images/charity-2014.webp',
    alt: 'Nick with family at The Color Run charity event',
    width: 480,
    height: 640,
  },
};
