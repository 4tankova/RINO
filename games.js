/* ═════════ ІГРИ НА СТОРІНЦІ ═════════
   Щоб змінити кнопку, поправте текст у лапках '...' і збережіть файл.
   Щоб додати гру, скопіюйте весь блок від { до }, і вставте нижче.
   Щоб тимчасово сховати гру, поставте  show: false
   Порядок блоків тут = порядок на сторінці.

   link   адреса гри
   button напис на кнопці
   badge  яскрава позначка: 'Нове', 'Оновлено', 'Незабаром' або '' (без позначки)
   art    картинка героя (прозорий фон), back  картинка тла
   move   рух картинки: 'fire' (полум'я), 'fly' (політ) або 'float' (плавно)
   form   у що перебудовується лого при наведенні: 'rhino' або 'drone'
   color  колір гри
   facts  цифри: число і підпис
*/
const GAMES = [
  {
    show: true,
    title: 'РІНО',
    second: '',
    short: 'Пригоди, три в ряд',
    text: 'Маленький носоріжок став на захист свого дому. Збирайте ряди, піднімайте дрони й танки, звільняйте територію та проходьте його історію.',
    facts: [['70', 'рівнів'], ['5', 'локацій'], ['7', 'мініігор']],
    link: 'https://4tankova.github.io/game/game.html',
    button: 'Грати',
    badge: '',
    art: 'assets/rino-fire.webp',
    back: 'assets/tank.webp',
    move: 'fire',
    form: 'rhino',
    color: '#ffb03b'
  },
  {
    show: true,
    title: 'РІНО',
    second: 'Операція',
    short: 'FPV-дрони, бойові місії',
    text: 'Ви керуєте FPV-дроном над Донбасом: пориви вітру, ворожий РЕБ, колони й ешелони. Є полігон для новачків і стрілецька підготовка.',
    facts: [['35', 'місій'], ['20', 'вправ на дроні'], ['12', 'вправ стрільця']],
    link: 'https://4tankova.github.io/ops/game.html',
    button: 'Грати',
    badge: '',
    art: 'assets/drone.webp',
    back: 'assets/donbas.webp',
    move: 'fly',
    form: 'drone',
    color: '#5cc8ff'
  }
];

/* ═════════ НАПИСИ ТА МУЗИКА ═════════ */
const PAGE = {
  motto: 'Лють керує зброєю',
  presents: '4 ОВМБр представляє',
  support: 'За підтримки відділу ППП та ЦВС',
  trackName: 'Це ми',
  trackAuthor: 'Femida',
  trackNote: 'Трек присвячений 4 ОВМБр',
  trackYoutube: 'C9Axk0l3uYM',        // код відео з адреси YouTube
  trackFile: 'music/ce-my.mp3'        // фонова музика: покладіть сюди свій mp3 з такою назвою
};

/* ═════════ ДЕ СЛУХАТИ ТРЕК ═════════ */
const LISTEN = [
  { name: 'Spotify',       logo: 'spotify',      color: '#1ed760', link: 'https://open.spotify.com/track/1EUjXTMEZIDMssnv2Yx4s3' },
  { name: 'Apple Music',   logo: 'applemusic',   color: '#fa3d5a', link: 'https://music.apple.com/ua/album/%D1%86%D0%B5-%D0%BC%D0%B8/6832257679?i=6832257680' },
  { name: 'YouTube Music', logo: 'youtubemusic', color: '#ff2d2d', link: 'https://music.youtube.com/watch?v=C9Axk0l3uYM' }
];
