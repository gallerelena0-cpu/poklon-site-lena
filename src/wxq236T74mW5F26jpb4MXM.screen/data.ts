import type { LucideIcon } from 'lucide-react'
import { ClockIcon, HammerIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon, StoreIcon, WarehouseIcon } from 'lucide-react'

export const HERO_IMAGE = 'https://cdn.magicpatterns.com/patterns/generated-images/30fb2f9c-3cdf-4325-909c-232574ec7b57.jpg'
export const SLAB_IMAGE = 'https://cdn.magicpatterns.com/patterns/generated-images/3c8180ca-bc2b-4846-bd50-962733ed2f95.jpg'

export const PHONES = [
  { label: '+7 (916) 323-78-55', href: 'tel:+79163237855' },
  { label: '+7 (985) 760-10-22', href: 'tel:+79857601022' },
]
export const PHONE_PRIMARY = PHONES[0].label
export const PHONE_PRIMARY_HREF = PHONES[0].href
export const EMAILS = ['gallerelena0@gmail.com', 'info@poklon.ru']
export const MESSENGERS: { label: string; href?: string }[] = [
  { label: 'WhatsApp', href: 'https://wa.me/79163237855' },
  { label: 'Telegram', href: 'https://t.me/+79163237855' },
  { label: 'Max' },
  { label: 'Facebook' },
]
export const ESTIMATE_HREF = 'https://wa.me/79163237855'
export const EXHIBITION_ADDRESS = 'МО, Химки, Перепечино'
export const YANDEX_MAPS_URL = 'https://yandex.ru/maps/?text=Поклон.ру%20Перепечинское%20кладбище%20Химки%20Перепечино'
export const YANDEX_WIDGET_URL = 'https://yandex.ru/map-widget/v1/?text=Поклон.ру%20Перепечинское%20кладбище%20Химки%20Перепечино&z=15'
export const BRAND = {
  studio: 'Студия Гранитных Изделий',
  author: 'Meril Stoun. Авторские памятники.',
  name: 'POKLON.RU',
  tagline: 'Более 17 лет в индустрии гранита',
}

export const MENU = [
  { label: 'Памятники', href: '#catalog' },
  { label: 'Благоустройство', href: '#catalog' },
  { label: 'Цветные граниты', href: '#stones' },
  { label: 'Услуги', href: '#process' },
  { label: 'Наши работы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
]

export const TRUST_ITEMS = [
  { title: 'Готовые модели', text: 'На складе в Ногинске' },
  { title: 'Доставка', text: 'Москва и регионы' },
  { title: 'Выставка', text: 'Можно увидеть вживую' },
  { title: 'Всегда на связи', text: 'WhatsApp, Telegram, Max, Facebook' },
]

export interface CatalogTreeGroup {
  title: string
  items: { name: string; count: number }[]
}

export const CATALOG_TREE: CatalogTreeGroup[] = [
  { title: 'Памятники', items: [
    { name: 'Все памятники', count: 40 }, { name: 'Вертикальные', count: 5 }, { name: 'Горизонтальные', count: 0 },
    { name: 'С крестом', count: 26 }, { name: 'Двойные (семейные)', count: 2 }, { name: 'Арки', count: 7 },
    { name: 'В виде церкви', count: 0 }, { name: 'Со стеклом', count: 0 }, { name: 'Цоколи', count: 5 },
    { name: 'Валуны', count: 0 }, { name: 'Комбинированные', count: 0 }, { name: 'Современные', count: 0 },
    { name: 'Мемориальные комплексы', count: 0 }, { name: 'Детям', count: 0 }, { name: 'Военным и ветеранам', count: 0 }, { name: 'Животным', count: 0 },
  ] },
  { title: 'Скульптурные мемориалы', items: [
    { name: 'Ангелы и скорбящие', count: -1 }, { name: 'Символические формы', count: -1 }, { name: 'Барельефы и художественная резьба', count: -1 },
  ] },
  { title: 'Благоустройство', items: [
    { name: 'Ограды', count: 0 }, { name: 'Плитка и брусчатка', count: 0 }, { name: 'Цветники и плиты', count: 0 },
    { name: 'Столики и лавочки', count: 1 }, { name: 'Вазы и лампады', count: 0 }, { name: 'Аксессуары из гранита', count: 2 },
  ] },
  { title: 'Оформление', items: [
    { name: 'Портрет на памятнике', count: -1 }, { name: 'Гравировка', count: -1 }, { name: 'Фото на керамике', count: -1 },
    { name: 'Фото на стекле', count: -1 }, { name: 'Буквы из бронзы', count: -1 },
  ] },
  { title: 'Услуги', items: [
    { name: 'Эскиз и 3D-проект', count: -1 }, { name: 'Установка', count: -1 }, { name: 'Доставка в регионы', count: -1 }, { name: 'Под ключ', count: -1 },
  ] },
]

export const CATALOG_CARDS = [
  { id: 'vertical', name: 'Вертикальные памятники', count: '5 моделей', image: 'https://cdn.magicpatterns.com/patterns/generated-images/9006aa9f-50b4-46c4-b49a-6c1bc0bb127b.jpg' },
  { id: 'cross', name: 'Памятники с крестом', count: '26 моделей', image: 'https://cdn.magicpatterns.com/patterns/generated-images/eba927eb-ad81-4b1b-a3cd-4aba2438fe66.jpg' },
  { id: 'family', name: 'Двойные (семейные)', count: '2 модели', image: 'https://cdn.magicpatterns.com/patterns/generated-images/cbbd2168-f129-4b82-b3cb-7ba4bd6be99a.jpg' },
  { id: 'color-granite', name: 'Цветные граниты', count: '17 моделей', image: 'https://cdn.magicpatterns.com/patterns/generated-images/0c7de19b-6761-403e-b645-d63e9895a27c.jpg' },
  { id: 'landscaping', name: 'Цоколи', count: '5 моделей', image: 'https://cdn.magicpatterns.com/patterns/generated-images/c262b2c0-3f3d-439c-8e80-a76abf3fed4d.jpg' },
  { id: 'all', name: 'Весь каталог', count: '48 моделей', image: 'https://cdn.magicpatterns.com/patterns/generated-images/b782c3b1-0275-4348-b3ed-1541197ebbf3.jpg' },
]

export const STONES = [
  { title: 'Синие граниты', text: 'Глубокий синий с мягким переливом на свету.', names: 'Bahama Blue · Blue Pearl · Vizag Blue', color: '#304966' },
  { title: 'Багряные граниты', text: 'Насыщенный красный и благородный бордовый.', names: 'Imperial Red · Romantic Red', color: '#84372f' },
  { title: 'Природный муар', text: 'Живой рисунок камня — каждая плита неповторима.', names: 'Indian Aurora', color: '#493638' },
  { title: 'Благородный зелёный', text: 'Спокойный, глубокий природный оттенок.', names: 'Mas Himalaya', color: '#3d5647' },
  { title: 'Светлые граниты', text: 'Светлые и серые оттенки — сдержанно и легко.', names: 'Мансуровский', color: '#b9b5ac' },
  { title: 'Классический чёрный', text: 'Зеркальная полировка для портрета и гравировки.', names: 'Absolute Black · Shanxi Black', color: '#0c0c0d' },
  { title: 'Северный камень', text: 'Отечественные породы повышенной прочности.', names: 'Карельский диабаз · Дымовский', color: '#63493b' },
]

export const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClockIcon, title: 'С 2003 года', text: 'Начинали как крупная оптовая компания и одними из первых привезли в Москву импортный цветной гранит.' },
  { icon: WarehouseIcon, title: 'Склад в Ногинске', text: 'Большой склад готовой продукции: модели в заводской упаковке. Забрать сразу или отправить в регион.' },
  { icon: MapPinIcon, title: 'Выставка в Перепечино', text: 'Все модели можно увидеть вживую в павильонах на подъезде к Перепечинскому кладбищу.' },
  { icon: HammerIcon, title: 'Знаем производство изнутри', text: 'Руководитель прошёл все этапы производства и лично контролирует каждую установку.' },
  { icon: PhoneIcon, title: 'Всегда на связи', text: 'Берём трубку и отвечаем на вопросы на каждом этапе — клиенты отмечают это в отзывах.' },
  { icon: ShieldCheckIcon, title: 'Рейтинг 5,0', text: '48 оценок на Яндекс Картах. Отличное качество изготовления, портретов и гравировки.' },
]

export const PROCESS_STEPS = [
  { title: 'Заявка или звонок', text: 'Расскажите, что нужно, или пришлите фото места на кладбище.' },
  { title: 'Эскиз и смета', text: 'Подберём модель и камень, покажем эскиз и назовём точную цену.' },
  { title: 'Изготовление', text: 'Портрет и гравировка под заказ — или готовая модель со склада.' },
  { title: 'Установка', text: 'Доставим, установим и аккуратно приведём место в порядок.' },
]

export const REVIEWS = [
  { name: 'Имя клиента', text: 'Здесь будет настоящий отзыв с Яндекс Карт — дословно.', source: 'Яндекс Карты' },
  { name: 'Имя клиента', text: 'Здесь будет настоящий отзыв с Яндекс Карт — дословно.', source: 'Яндекс Карты' },
  { name: 'Имя клиента', text: 'Здесь будет настоящий отзыв с Яндекс Карт — дословно.', source: 'Яндекс Карты' },
]

export const LOCATIONS: { icon: LucideIcon; title: string; address: string; note: string; ctaLabel: string; ctaHref: string }[] = [
  { icon: MapPinIcon, title: 'Выставка', address: 'МО, Химки, Перепечино', note: 'Основная точка для розничных клиентов: здесь можно увидеть модели вживую.', ctaLabel: 'Открыть на Яндекс.Картах', ctaHref: 'https://yandex.ru/maps/?text=Поклон.ру%20Перепечинское%20кладбище%20Химки%20Перепечино' },
  { icon: StoreIcon, title: 'Оптовый склад', address: 'Московская область, г. Ногинск, Нижегородская площадь', note: 'Большой склад готовой продукции. Визит строго по предварительному звонку.', ctaLabel: 'Позвонить заранее', ctaHref: 'tel:+79163237855' },
]
