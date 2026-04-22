import type { Product } from '../types';

const img = (seed: string) => ({
  thumb: `https://picsum.photos/seed/${seed}/400/400`,
  full: `https://picsum.photos/seed/${seed}/800/800`
});

export const products: Product[] = [
  // ЭЛЕКТРОНИКА
  {
    id: '1', name: 'Беспроводные наушники ProSound X1', description: 'Премиальные беспроводные наушники с активным шумоподавлением, 30 часов автономной работы, Bluetooth 5.3. Идеальный звук для музыки и звонков.',
    price: 4990, oldPrice: 6990, discount: 29, category: 'Наушники', rating: 4.8,
    reviews: [
      { id: 'r1', userId: 'u1', userName: 'Алексей', rating: 5, text: 'Отличные наушники! Шумоподавление работает превосходно.', date: '2024-03-15' },
      { id: 'r2', userId: 'u2', userName: 'Мария', rating: 4, text: 'Хороший звук, но хотелось бы больше басов.', date: '2024-03-10' }
    ],
    image: img('headphones1').thumb, images: [img('headphones1').full]
  },
  {
    id: '2', name: 'Умные часы FitWatch Pro', description: 'Фитнес-часы с мониторингом здоровья, GPS, водозащитой IP68. 14 дней без подзарядки.',
    price: 7990, category: 'Умные часы', rating: 4.5,
    reviews: [{ id: 'r3', userId: 'u3', userName: 'Дмитрий', rating: 5, text: 'Лучшие часы за свою цену!', date: '2024-03-12' }],
    image: img('smartwatch2').thumb, images: [img('smartwatch2').full]
  },
  {
    id: '3', name: 'Портативная колонка BassBox Mini', description: 'Компактная Bluetooth-колонка с мощным басом. 12 часов работы, защита от воды IPX7.',
    price: 3490, oldPrice: 4490, discount: 22, category: 'Аудио', rating: 4.6,
    reviews: [{ id: 'r6', userId: 'u6', userName: 'Ольга', rating: 5, text: 'Маленькая, но очень громкая!', date: '2024-03-01' }],
    image: img('speaker3').thumb, images: [img('speaker3').full]
  },
  {
    id: '4', name: 'Смартфон Galaxy Ultra 256GB', description: 'Флагманский смартфон с AMOLED дисплеем 6.8", тройная камера 108МП, батарея 5000мАч.',
    price: 54990, oldPrice: 64990, discount: 15, category: 'Смартфоны', rating: 4.9,
    reviews: [{ id: 'r12', userId: 'u12', userName: 'Артём', rating: 5, text: 'Камера просто огонь!', date: '2024-03-20' }],
    image: img('smartphone4').thumb, images: [img('smartphone4').full]
  },
  {
    id: '5', name: 'Ноутбук ProBook 15 i7/16GB/512SSD', description: 'Мощный ноутбук для работы и игр. Intel i7, 16GB RAM, 512GB SSD, RTX 3060.',
    price: 74990, category: 'Ноутбуки', rating: 4.7,
    reviews: [{ id: 'r13', userId: 'u13', userName: 'Кирилл', rating: 5, text: 'Тянет все игры на ультрах.', date: '2024-03-18' }],
    image: img('laptop5').thumb, images: [img('laptop5').full]
  },
  {
    id: '6', name: 'Планшет MediaPad 11" 128GB', description: 'Тонкий планшет с 2K дисплеем, 4 динамика, поддержка стилуса. Идеален для учёбы и развлечений.',
    price: 24990, oldPrice: 29990, discount: 17, category: 'Планшеты', rating: 4.4,
    reviews: [],
    image: img('tablet6').thumb, images: [img('tablet6').full]
  },
  {
    id: '7', name: 'Веб-камера StreamCam 4K', description: '4K веб-камера с автофокусом, встроенным микрофоном и кольцевой подсветкой.',
    price: 5990, category: 'Аксессуары для ПК', rating: 4.3,
    reviews: [],
    image: img('webcam7').thumb, images: [img('webcam7').full]
  },
  {
    id: '8', name: 'Механическая клавиатура RGB Pro', description: 'Механическая клавиатура с RGB подсветкой, переключатели Cherry MX, алюминиевый корпус.',
    price: 8990, oldPrice: 11990, discount: 25, category: 'Аксессуары для ПК', rating: 4.8,
    reviews: [{ id: 'r14', userId: 'u14', userName: 'Максим', rating: 5, text: 'Лучшая клавиатура что у меня была.', date: '2024-03-16' }],
    image: img('keyboard8').thumb, images: [img('keyboard8').full]
  },
  {
    id: '9', name: 'Игровая мышь Lightning X', description: 'Ультралёгкая игровая мышь 63г, сенсор 25600 DPI, 8 программируемых кнопок.',
    price: 4490, category: 'Аксессуары для ПК', rating: 4.6,
    reviews: [],
    image: img('mouse9').thumb, images: [img('mouse9').full]
  },
  {
    id: '10', name: 'Монитор UltraWide 34" 144Hz', description: 'Изогнутый UWQHD монитор, 144Hz, 1ms, HDR400. Идеален для игр и работы.',
    price: 39990, oldPrice: 49990, discount: 20, category: 'Мониторы', rating: 4.9,
    reviews: [{ id: 'r15', userId: 'u15', userName: 'Влад', rating: 5, text: 'Огромный и красивый, погружение полное!', date: '2024-03-19' }],
    image: img('monitor10').thumb, images: [img('monitor10').full]
  },

  // ОДЕЖДА
  {
    id: '11', name: 'Футболка Sport Comfort', description: 'Спортивная футболка из дышащей ткани. Быстросохнущий материал, плоские швы.',
    price: 1290, category: 'Футболки', rating: 4.4,
    reviews: [{ id: 'r7', userId: 'u7', userName: 'Сергей', rating: 4, text: 'Хорошая ткань, приятная к телу.', date: '2024-02-28' }],
    image: img('tshirt11').thumb, images: [img('tshirt11').full]
  },
  {
    id: '12', name: 'Джинсы Slim Fit Premium', description: 'Классические джинсы зауженного кроя. Плотный деним, качественная фурнитура.',
    price: 4290, category: 'Джинсы', rating: 4.2,
    reviews: [],
    image: img('jeans12').thumb, images: [img('jeans12').full]
  },
  {
    id: '13', name: 'Худи Oversize Comfort', description: 'Теплое худи оверсайз из плотного футера. Мягкий начес, удобный капюшон.',
    price: 2790, oldPrice: 3490, discount: 20, category: 'Худи', rating: 4.6,
    reviews: [],
    image: img('hoodie13').thumb, images: [img('hoodie13').full]
  },
  {
    id: '14', name: 'Куртка-бомбер Urban Style', description: 'Стильный бомбер с подкладкой. Водоотталкивающая ткань, трикотажные манжеты.',
    price: 5990, category: 'Куртки', rating: 4.5,
    reviews: [{ id: 'r16', userId: 'u16', userName: 'Иван', rating: 5, text: 'Качество на высоте, сидит идеально.', date: '2024-03-17' }],
    image: img('jacket14').thumb, images: [img('jacket14').full]
  },
  {
    id: '15', name: 'Поло Classic Fit', description: 'Классическое поло из хлопка пике. Эластичный воротник, боковые разрезы.',
    price: 2190, category: 'Поло', rating: 4.3,
    reviews: [],
    image: img('polo15').thumb, images: [img('polo15').full]
  },
  {
    id: '16', name: 'Спортивные штаны Flex', description: 'Удобные спортивные штаны с карманами. Эластичный пояс, зауженный крой.',
    price: 2490, oldPrice: 3290, discount: 24, category: 'Спортивная одежда', rating: 4.1,
    reviews: [],
    image: img('sportpants16').thumb, images: [img('sportpants16').full]
  },
  {
    id: '17', name: 'Рубашка Oxford Slim', description: 'Классическая рубашка из ткани Оксфорд. Приталенный крой, перламутровые пуговицы.',
    price: 3290, category: 'Рубашки', rating: 4.4,
    reviews: [],
    image: img('shirt17').thumb, images: [img('shirt17').full]
  },
  {
    id: '18', name: 'Свитшот Streetwear', description: 'Стильный свитшот с принтом. Плотный хлопок, свободный крой.',
    price: 2990, category: 'Свитшоты', rating: 4.5,
    reviews: [{ id: 'r17', userId: 'u17', userName: 'Лиза', rating: 5, text: 'Очень мягкий и красивый!', date: '2024-03-14' }],
    image: img('sweatshirt18').thumb, images: [img('sweatshirt18').full]
  },

  // ОБУВЬ
  {
    id: '19', name: 'Кроссовки AirRun Ultra', description: 'Легкие беговые кроссовки с амортизирующей подошвой. Дышащий верх, идеальны для тренировок.',
    price: 5490, category: 'Кроссовки', rating: 4.7,
    reviews: [
      { id: 'r4', userId: 'u4', userName: 'Елена', rating: 5, text: 'Очень удобные, ноги не устают.', date: '2024-03-08' },
      { id: 'r5', userId: 'u5', userName: 'Игорь', rating: 4, text: 'Качество хорошее, размер соответствует.', date: '2024-03-05' }
    ],
    image: img('sneakers19').thumb, images: [img('sneakers19').full]
  },
  {
    id: '20', name: 'Ботинки Winter Trek Pro', description: 'Утеплённые зимние ботинки с мембраной. Нескользящая подошва, усиленный мысок.',
    price: 7990, oldPrice: 9990, discount: 20, category: 'Ботинки', rating: 4.8,
    reviews: [{ id: 'r18', userId: 'u18', userName: 'Олег', rating: 5, text: 'Ноги в тепле даже в -30.', date: '2024-03-11' }],
    image: img('boots20').thumb, images: [img('boots20').full]
  },
  {
    id: '21', name: 'Кеды Canvas Classic', description: 'Классические текстильные кеды. Резиновый мысок, вулканизированная подошва.',
    price: 2990, category: 'Кеды', rating: 4.2,
    reviews: [],
    image: img('keds21').thumb, images: [img('keds21').full]
  },
  {
    id: '22', name: 'Сандалии Comfort Walk', description: 'Ортопедические сандалии с анатомической стелькой. Регулируемые ремешки.',
    price: 3490, category: 'Сандалии', rating: 4.4,
    reviews: [],
    image: img('sandals22').thumb, images: [img('sandals22').full]
  },
  {
    id: '23', name: 'Лоферы Premium Leather', description: 'Кожаные лоферы ручной работы. Натуральная кожа, кожаная подошва.',
    price: 8990, category: 'Лоферы', rating: 4.6,
    reviews: [{ id: 'r19', userId: 'u19', userName: 'Андрей', rating: 5, text: 'Кожа мягчайшая, очень удобные.', date: '2024-03-09' }],
    image: img('loafers23').thumb, images: [img('loafers23').full]
  },

  // АКСЕССУАРЫ
  {
    id: '24', name: 'Рюкзак Urban Explorer 25L', description: 'Городской рюкзак с отделением для ноутбука 15.6", водоотталкивающее покрытие, эргономичная спинка.',
    price: 2990, category: 'Рюкзаки', rating: 4.3,
    reviews: [],
    image: img('backpack24').thumb, images: [img('backpack24').full]
  },
  {
    id: '25', name: 'Солнцезащитные очки Classic Aviator', description: 'Стильные очки-авиаторы с поляризационными линзами. UV400 защита.',
    price: 1990, category: 'Очки', rating: 4.1,
    reviews: [],
    image: img('sunglasses25').thumb, images: [img('sunglasses25').full]
  },
  {
    id: '26', name: 'Кожаный ремень Classic', description: 'Ремень из натуральной кожи с металлической пряжкой. Ширина 3.5 см.',
    price: 1790, category: 'Ремни', rating: 4.0,
    reviews: [{ id: 'r10', userId: 'u10', userName: 'Виктор', rating: 4, text: 'Качественная кожа, выглядит дорого.', date: '2024-02-25' }],
    image: img('belt26').thumb, images: [img('belt26').full]
  },
  {
    id: '27', name: 'Сумка-мессенджер City', description: 'Стильная сумка через плечо с множеством карманов. Водоотталкивающая ткань.',
    price: 3490, oldPrice: 4490, discount: 22, category: 'Сумки', rating: 4.5,
    reviews: [],
    image: img('bag27').thumb, images: [img('bag27').full]
  },
  {
    id: '28', name: 'Шапка Beanie Wool', description: 'Тёплая шапка из мериносовой шерсти. Мягкая подкладка, универсальный размер.',
    price: 1490, category: 'Шапки', rating: 4.3,
    reviews: [],
    image: img('beanie28').thumb, images: [img('beanie28').full]
  },
  {
    id: '29', name: 'Кошелёк RFID Slim', description: 'Тонкий кошелёк с защитой RFID. Натуральная кожа, 8 слотов для карт.',
    price: 2290, category: 'Кошельки', rating: 4.6,
    reviews: [],
    image: img('wallet29').thumb, images: [img('wallet29').full]
  },

  // ДОМ И САД
  {
    id: '30', name: 'Настольная лампа SmartLight', description: 'LED лампа с регулировкой яркости и цветовой температуры. Беспроводная зарядка в базе.',
    price: 3990, category: 'Освещение', rating: 4.9,
    reviews: [
      { id: 'r8', userId: 'u8', userName: 'Анна', rating: 5, text: 'Идеальная лампа для рабочего стола!', date: '2024-03-14' },
      { id: 'r9', userId: 'u9', userName: 'Павел', rating: 5, text: 'Зарядка для телефона — очень удобно.', date: '2024-03-11' }
    ],
    image: img('lamp30').thumb, images: [img('lamp30').full]
  },
  {
    id: '31', name: 'Кофемашина BaristaPro', description: 'Автоматическая кофемашина с капучинатором. 15 бар давления, встроенная кофемолка.',
    price: 24990, oldPrice: 32990, discount: 24, category: 'Кухня', rating: 4.7,
    reviews: [{ id: 'r11', userId: 'u11', userName: 'Наталья', rating: 5, text: 'Готовит кофе как в кафе!', date: '2024-03-13' }],
    image: img('coffee31').thumb, images: [img('coffee31').full]
  },
  {
    id: '32', name: 'Подушка Memory Foam Premium', description: 'Ортопедическая подушка с эффектом памяти. Гипоаллергенный чехол, анатомическая форма.',
    price: 3990, category: 'Текстиль', rating: 4.8,
    reviews: [{ id: 'r20', userId: 'u20', userName: 'Татьяна', rating: 5, text: 'Наконец-то высыпаюсь!', date: '2024-03-10' }],
    image: img('pillow32').thumb, images: [img('pillow32').full]
  },
  {
    id: '33', name: 'Набор полотенец Bamboo 4шт', description: 'Бамбуковые полотенца. Гипоаллергенные, сверхвпитывающие, мягкие.',
    price: 2490, category: 'Текстиль', rating: 4.5,
    reviews: [],
    image: img('towels33').thumb, images: [img('towels33').full]
  },
  {
    id: '34', name: 'Сковорода AntiStick 28см', description: 'Сковорода с антипригарным покрытием. Литой алюминий, индукционное дно.',
    price: 2990, oldPrice: 3990, discount: 25, category: 'Кухня', rating: 4.6,
    reviews: [],
    image: img('pan34').thumb, images: [img('pan34').full]
  },
  {
    id: '35', name: 'Аромадиффузор Zen Home', description: 'Ультразвуковой аромадиффузор с LED подсветкой. Таймер, автоотключение.',
    price: 2490, category: 'Декор', rating: 4.4,
    reviews: [],
    image: img('aroma35').thumb, images: [img('aroma35').full]
  },
  {
    id: '36', name: 'Набор инструментов Master 108', description: 'Профессиональный набор инструментов 108 предметов. Хром-ванадиевая сталь, кейс.',
    price: 6990, oldPrice: 8990, discount: 22, category: 'Инструменты', rating: 4.7,
    reviews: [{ id: 'r21', userId: 'u21', userName: 'Роман', rating: 5, text: 'Всё что нужно в одном кейсе.', date: '2024-03-07' }],
    image: img('tools36').thumb, images: [img('tools36').full]
  },

  // СПОРТ
  {
    id: '37', name: 'Гантели разборные 2x15кг', description: 'Разборные гантели с обрезиненными дисками. Хромированный гриф, замки в комплекте.',
    price: 5990, category: 'Фитнес', rating: 4.5,
    reviews: [],
    image: img('dumbbells37').thumb, images: [img('dumbbells37').full]
  },
  {
    id: '38', name: 'Коврик для йоги Premium 6мм', description: 'Экологичный коврик из TPE. Нескользящее покрытие, ремень для переноски.',
    price: 1990, category: 'Фитнес', rating: 4.3,
    reviews: [],
    image: img('yoga38').thumb, images: [img('yoga38').full]
  },
  {
    id: '39', name: 'Велосипед Mountain Pro 29"', description: 'Горный велосипед с алюминиевой рамой, 21 скорость, дисковые тормоза.',
    price: 29990, oldPrice: 35990, discount: 17, category: 'Велосипеды', rating: 4.8,
    reviews: [{ id: 'r22', userId: 'u22', userName: 'Денис', rating: 5, text: 'Отличный велик за свои деньги!', date: '2024-03-06' }],
    image: img('bike39').thumb, images: [img('bike39').full]
  },
  {
    id: '40', name: 'Бутылка для воды Sport 750мл', description: 'Спортивная бутылка с фильтром. BPA-free, встроенный таймер.',
    price: 990, category: 'Фитнес', rating: 4.1,
    reviews: [],
    image: img('bottle40').thumb, images: [img('bottle40').full]
  },

  // КРАСОТА
  {
    id: '41', name: 'Фен для волос Ionic Pro 2200W', description: 'Профессиональный фен с ионизацией. 3 режима, концентратор, диффузор.',
    price: 4990, oldPrice: 6490, discount: 23, category: 'Уход за волосами', rating: 4.7,
    reviews: [{ id: 'r23', userId: 'u23', userName: 'Ксения', rating: 5, text: 'Волосы после него как из салона!', date: '2024-03-04' }],
    image: img('hairdryer41').thumb, images: [img('hairdryer41').full]
  },
  {
    id: '42', name: 'Набор кистей для макияжа 12шт', description: 'Профессиональные кисти с синтетическим ворсом. Чехол в комплекте.',
    price: 1990, category: 'Макияж', rating: 4.4,
    reviews: [],
    image: img('makeup42').thumb, images: [img('makeup42').full]
  },
  {
    id: '43', name: 'Электробритва SmoothShave', description: 'Роторная электробритва с плавающими головками. Влажное бритьё, триммер.',
    price: 5490, category: 'Бритьё', rating: 4.5,
    reviews: [],
    image: img('razor43').thumb, images: [img('razor43').full]
  },

  // ДЕТСКИЕ ТОВАРЫ
  {
    id: '44', name: 'Конструктор Space Explorer 500 деталей', description: 'Развивающий конструктор с фигурками астронавтов. Совместим с LEGO.',
    price: 2990, category: 'Конструкторы', rating: 4.8,
    reviews: [{ id: 'r24', userId: 'u24', userName: 'Марина', rating: 5, text: 'Ребёнок в восторге, играет каждый день!', date: '2024-03-03' }],
    image: img('lego44').thumb, images: [img('lego44').full]
  },
  {
    id: '45', name: 'Настольная игра «Стратегия»', description: 'Семейная настольная игра для 2-6 игроков. От 8 лет, 60-90 минут.',
    price: 1790, category: 'Настольные игры', rating: 4.6,
    reviews: [],
    image: img('boardgame45').thumb, images: [img('boardgame45').full]
  },
  {
    id: '46', name: 'Самокат City Glide', description: 'Складной самокат с регулировкой руля. Полиуретановые колёса, задний тормоз.',
    price: 3990, oldPrice: 4990, discount: 20, category: 'Самокаты', rating: 4.5,
    reviews: [],
    image: img('scooter46').thumb, images: [img('scooter46').full]
  },

  // АВТО
  {
    id: '47', name: 'Видеорегистратор DashCam 4K', description: '4K видеорегистратор с GPS, ночным режимом и Wi-Fi. Карта памяти 64GB в комплекте.',
    price: 7990, oldPrice: 9990, discount: 20, category: 'Автоэлектроника', rating: 4.7,
    reviews: [{ id: 'r25', userId: 'u25', userName: 'Сергей', rating: 5, text: 'Качество записи отличное, GPS работает точно.', date: '2024-03-02' }],
    image: img('dashcam47').thumb, images: [img('dashcam47').full]
  },
  {
    id: '48', name: 'Автомобильный компрессор 12V', description: 'Компактный компрессор для подкачки шин. Манометр, LED фонарик, набор адаптеров.',
    price: 2490, category: 'Автоаксессуары', rating: 4.3,
    reviews: [],
    image: img('compressor48').thumb, images: [img('compressor48').full]
  },
];

export const categories = [
  'Все', 'Смартфоны', 'Ноутбуки', 'Планшеты', 'Мониторы', 'Наушники', 'Умные часы',
  'Аудио', 'Аксессуары для ПК', 'Футболки', 'Джинсы', 'Худи', 'Куртки', 'Поло',
  'Спортивная одежда', 'Рубашки', 'Свитшоты', 'Кроссовки', 'Ботинки', 'Кеды',
  'Сандалии', 'Лоферы', 'Рюкзаки', 'Очки', 'Ремни', 'Сумки', 'Шапки', 'Кошельки',
  'Освещение', 'Кухня', 'Текстиль', 'Декор', 'Инструменты', 'Фитнес', 'Велосипеды',
  'Уход за волосами', 'Макияж', 'Бритьё', 'Конструкторы', 'Настольные игры',
  'Самокаты', 'Автоэлектроника', 'Автоаксессуары'
];
