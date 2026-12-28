export const site = {
  name: 'Песни её стороны',
  description: 'Альманах женских вокальных практик',
  themeTrack: 'theme',
};

export const sections = [
  { href: '/places', label: 'места' },
  { href: '/stories', label: 'истории' },
  { href: '/songs', label: 'песни' },
];

/** Side menu: every story grouped by region. */
export const regions = [
  {
    name: ['Владимирская', 'область'],
    stories: [
      { href: '/suzdal', label: 'Суздаль' },
      { href: '/krapivie', label: 'Крапивье' },
      { href: '/borisovskoe', label: 'Борисовское' },
      { href: '/bogolyubovo', label: 'Боголюбово' },
    ],
  },
  { name: ['Ивановская', 'область'], stories: [{ href: '/uzha', label: 'Южа' }] },
  { name: ['Московская', 'область'], stories: [{ href: '/posad', label: 'Павловский Посад' }] },
  {
    name: ['Пермский', 'край'],
    stories: [
      { href: '/arkhangelskoe', label: 'Архангельское' },
      { href: '/kudimkar', label: 'Кудымкар' },
      { href: '/khokhlovka', label: 'Хохловка' },
      { href: '/bershet', label: 'Бершеть' },
    ],
  },
  {
    name: ['Пермь'],
    stories: [
      { href: '/perm_dasha', label: 'Даша' },
      { href: '/perm_noskov', label: 'Игорь' },
      { href: '/perm_marina', label: 'Марина' },
      { href: '/medunitsa', label: 'Медуница' },
      { href: '/perm_olga', label: 'Ольга' },
    ],
  },
  {
    name: ['Республика', 'Карелия'],
    stories: [
      { href: '/petrozavodsk', label: 'Петрозаводск' },
      { href: '/vidlitsa', label: 'Видлица' },
      { href: '/kalevala', label: 'Калевала' },
      { href: '/yushkozero', label: 'Юшкозеро' },
      { href: '/sholtozero', label: 'Шёлтозеро' },
    ],
  },
];
