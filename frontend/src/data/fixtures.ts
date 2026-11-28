// Local fallback content. Used when Strapi is not reachable during `astro build`/`dev`.
// Shape matches Strapi 5's flat REST responses as closely as practical.

export const para = (text: string) => ({ type: 'paragraph', children: [{ type: 'text', text }] });
export const heading = (level: number, text: string) => ({ type: 'heading', level, children: [{ type: 'text', text }] });
export const list = (items: string[], format: 'unordered' | 'ordered' = 'unordered') => ({
  type: 'list',
  format,
  children: items.map((text) => ({ type: 'list-item', children: [{ type: 'text', text }] })),
});
export const quote = (text: string) => ({ type: 'quote', children: [{ type: 'text', text }] });

export function pick<T extends { en: Record<string, any>; uk: Record<string, any> }>(
  items: T[],
  locale: 'en' | 'uk',
): any[] {
  return items.map(({ en, uk, ...rest }) => ({
    ...rest,
    ...(locale === 'uk' ? uk : en),
    locale,
    publishedAt: '2026-01-01T00:00:00.000Z',
    seo: { metaTitle: (locale === 'uk' ? uk : en).title, metaDescription: (locale === 'uk' ? uk : en).summary || (locale === 'uk' ? uk : en).excerpt || '' },
  }));
}

export const siteSettings = {
  en: {
    siteTitle: 'Dogpedia',
    tagline: 'Know the dog before you choose the dog.',
    heroTitle: 'The dog encyclopedia that helps you choose well',
    heroText: 'Explore breeds, health, nutrition, training and practical tools — grounded in clear, useful information.',
  },
  uk: {
    siteTitle: 'Dogpedia',
    tagline: 'Пізнайте собаку перед тим, як обрати.',
    heroTitle: 'Енциклопедія собак, яка допомагає обрати свідомо',
    heroText: 'Породи, здоров’я, харчування, дресирування та практичні інструменти — зрозуміло й корисно.',
  },
};

export const categories = [
  {
    slug: 'sporting',
    en: { title: 'Sporting dogs', description: 'Energetic partners bred to hunt and work alongside people.' },
    uk: { title: 'Мисливські та спортивні', description: 'Енергійні помічники, виведені для полювання й роботи з людиною.' },
  },
  {
    slug: 'herding',
    en: { title: 'Herding dogs', description: 'Smart, responsive breeds originally used to move livestock.' },
    uk: { title: 'Пастуші', description: 'Розумні та уважні породи, яких виводили для випасу худоби.' },
  },
  {
    slug: 'companion',
    en: { title: 'Companion dogs', description: 'Small and medium breeds bred primarily for human company.' },
    uk: { title: 'Компаньйони', description: 'Малі та середні породи, яких виводили насамперед для спілкування з людиною.' },
  },
];

export const categoryAttrs: Record<string, { en: { name: string; value: string }[]; uk: { name: string; value: string }[] }> = {
  sporting: {
    en: [
      { name: 'Temperament', value: 'Eager, trainable, outgoing' },
      { name: 'Exercise', value: 'High — daily running and games' },
      { name: 'Coat care', value: 'Regular brushing, moderate shedding' },
    ],
    uk: [
      { name: 'Характер', value: 'Зацікавлений, навчається, комунікабельний' },
      { name: 'Активність', value: 'Висока — щоденний біг і ігри' },
      { name: 'Догляд за шерстю', value: 'Регулярне розчісування, помірне линяння' },
    ],
  },
  herding: {
    en: [
      { name: 'Temperament', value: 'Focused, quick to learn, sensitive' },
      { name: 'Exercise', value: 'Very high — needs a job' },
      { name: 'Coat care', value: 'Weekly brushing, seasonal shedding' },
    ],
    uk: [
      { name: 'Характер', value: 'Зосереджений, швидко вчиться, чутливий' },
      { name: 'Активність', value: 'Дуже висока — потрібна робота' },
      { name: 'Догляд за шерстю', value: 'Щотижневе розчісування, сезонне линяння' },
    ],
  },
  companion: {
    en: [
      { name: 'Temperament', value: 'Affectionate, alert, adaptable' },
      { name: 'Exercise', value: 'Moderate — short daily walks' },
      { name: 'Coat care', value: 'Minimal to moderate' },
    ],
    uk: [
      { name: 'Характер', value: 'Лагідний, уважний, адаптивний' },
      { name: 'Активність', value: 'Помірна — короткі щоденні прогулянки' },
      { name: 'Догляд за шерстю', value: 'Мінімальний або помірний' },
    ],
  },
};

export const breeds = [
  {
    slug: 'labrador-retriever',
    category: 'sporting',
    size: 'large',
    energy: 4,
    lifeSpan: '10–12 years',
    weightKg: 29,
    heightCm: 56,
    goodWithKids: true,
    temperaments: ['Friendly', 'Outgoing', 'Trainable'],
    en: {
      title: 'Labrador Retriever',
      name: 'Labrador Retriever',
      origin: 'United Kingdom / Canada',
      description: 'A versatile, good-natured retriever that thrives on human company and purposeful activity.',
      care: [heading(2, 'Daily life'), para('Labrador Retrievers need regular exercise and clear boundaries. They are strong, food-motivated dogs, so training and portion control matter.'), list(['60–90 minutes of exercise daily', 'Weekly coat brushing', 'Structured meals to prevent overweight'])],
    },
    uk: {
      title: 'Лабрадор-ретрівер',
      name: 'Labrador Retriever',
      origin: 'Велика Британія / Канада',
      description: 'Універсальний, доброзичливий ретрівер, який любить спілкування й активність з метою.',
      care: [heading(2, 'Щоденне життя'), para('Лабрадорам потрібні регулярні фізичні навантаження та чіткі правила. Це сильні собаки, які люблять їжу, тому важливі дресирування й контроль порцій.'), list(['60–90 хвилин активності на день', 'Щотижневе розчісування', 'Порційне харчування для профілактики ожиріння'])],
    },
  },
  {
    slug: 'german-shepherd',
    category: 'herding',
    size: 'large',
    energy: 4,
    lifeSpan: '9–13 years',
    weightKg: 32,
    heightCm: 60,
    goodWithKids: true,
    temperaments: ['Loyal', 'Confident', 'Alert'],
    en: {
      title: 'German Shepherd',
      name: 'German Shepherd',
      origin: 'Germany',
      description: 'A capable working breed known for loyalty, confidence and a strong bond with its handler.',
      care: [heading(2, 'Daily life'), para('German Shepherds are intelligent and need early socialisation, consistent training and regular exercise.'), list(['Daily mental challenges', 'Consistent lead training', 'Regular hip and elbow health checks'])],
    },
    uk: {
      title: 'Німецька вівчарка',
      name: 'German Shepherd',
      origin: 'Німеччина',
      description: 'Здатна робоча порода, відома відданістю, впевненістю та міцним зв’язком із господарем.',
      care: [heading(2, 'Щоденне життя'), para('Німецькі вівчарки розумні; їм потрібна рання соціалізація, послідовне навчання та регулярна активність.'), list(['Щоденні розумові завдання', 'Послідовне навчання ходьби на повідку', 'Регулярні перевірки суглобів'])],
    },
  },
  {
    slug: 'golden-retriever',
    category: 'sporting',
    size: 'large',
    energy: 3,
    lifeSpan: '10–12 years',
    weightKg: 28,
    heightCm: 55,
    goodWithKids: true,
    temperaments: ['Gentle', 'Patient', 'Sociable'],
    en: {
      title: 'Golden Retriever',
      name: 'Golden Retriever',
      origin: 'Scotland',
      description: 'A patient, sociable family dog with a strong desire to please and a love of fetching.',
      care: [heading(2, 'Daily life'), para('Golden Retrievers benefit from moderate daily exercise, patient training and regular coat care.'), list(['Daily walks and retrieving games', 'Brushing several times a week', 'Watch weight and joint health'])],
    },
    uk: {
      title: 'Золотистий ретрівер',
      name: 'Golden Retriever',
      origin: 'Шотландія',
      description: 'Терплячий, товариський сімейний собака, який прагне догодити й обожнює апортувати.',
      care: [heading(2, 'Щоденне життя'), para('Золотистим ретріверам підходять помірні прогулянки, терпляче навчання та регулярний догляд за шерстю.'), list(['Щоденні прогулянки й ігри з м’ячем', 'Розчісування кілька разів на тиждень', 'Контроль ваги та здоров’я суглобів'])],
    },
  },
  {
    slug: 'border-collie',
    category: 'herding',
    size: 'medium',
    energy: 5,
    lifeSpan: '12–15 years',
    weightKg: 17,
    heightCm: 50,
    goodWithKids: true,
    temperaments: ['Focused', 'Energetic', 'Intelligent'],
    en: {
      title: 'Border Collie',
      name: 'Border Collie',
      origin: 'Scotland / England',
      description: 'An intensely intelligent herding dog that excels when given complex tasks and plenty of exercise.',
      care: [heading(2, 'Daily life'), para('Border Collies are not couch dogs. Without enough physical and mental work they become frustrated.'), list(['Agility, herding or scent work', 'Long daily runs', 'Early training for impulse control'])],
    },
    uk: {
      title: 'Бордер-колі',
      name: 'Border Collie',
      origin: 'Шотландія / Англія',
      description: 'Надзвичайно розумна пастуша порода, яка розквітає на складних завданнях і тривалих навантаженнях.',
      care: [heading(2, 'Щоденне життя'), para('Бордер-колі не собака для дивана. Без достатньої фізичної та розумової роботи вони стають неспокійними.'), list(['Аджиліті, випас або пошукова робота', 'Довгі щоденні прогулянки', 'Раннє навчання контролю імпульсів'])],
    },
  },
  {
    slug: 'french-bulldog',
    category: 'companion',
    size: 'small',
    energy: 2,
    lifeSpan: '10–12 years',
    weightKg: 11,
    heightCm: 32,
    goodWithKids: true,
    temperaments: ['Affectionate', 'Playful', 'Calm'],
    en: {
      title: 'French Bulldog',
      name: 'French Bulldog',
      origin: 'France',
      description: 'A compact companion breed with a playful nature and a low exercise requirement.',
      care: [heading(2, 'Daily life'), para('French Bulldogs are sensitive to heat and should avoid strenuous activity in warm weather.'), list(['Short walks in cool parts of the day', 'Keep facial folds clean', 'Avoid overheating and overfeeding'])],
    },
    uk: {
      title: 'Французький бульдог',
      name: 'French Bulldog',
      origin: 'Франція',
      description: 'Компактна порода-компаньйон із гравливим характером і невисокою потребою у фізичних навантаженнях.',
      care: [heading(2, 'Щоденне життя'), para('Французькі бульдоги чутливі до спеки; у теплу погоду уникайте інтенсивних навантажень.'), list(['Короткі прогулянки в прохолодний час', 'Чистіть складки на мордочці', 'Уникайте перегрівання та переїдання'])],
    },
  },
  {
    slug: 'siberian-husky',
    category: 'herding',
    size: 'large',
    energy: 5,
    lifeSpan: '12–14 years',
    weightKg: 24,
    heightCm: 55,
    goodWithKids: true,
    temperaments: ['Independent', 'Energetic', 'Friendly'],
    en: {
      title: 'Siberian Husky',
      name: 'Siberian Husky',
      origin: 'Siberia',
      description: 'An endurance athlete with a strong independent streak and a love of running.',
      care: [heading(2, 'Daily life'), para('Huskies need substantial daily exercise and secure fencing; many will wander if bored.'), list(['Long runs or pulling sports', 'Secure garden and lead outdoors', 'Double coat needs regular brushing'])],
    },
    uk: {
      title: 'Сибірський хаскі',
      name: 'Siberian Husky',
      origin: 'Сибір',
      description: 'Витривалий спортсмен із незалежним характером і любов’ю до бігу.',
      care: [heading(2, 'Щоденне життя'), para('Хаскі потребують значної щоденної активності та надійної огорожі; від нудьги вони можуть тікати.'), list(['Довгий біг або упряжка', 'Надійний двір і повідок на вулиці', 'Густа подвійна шерсть потребує догляду'])],
    },
  },
];

export const articles = [
  {
    slug: 'choosing-your-first-dog',
    featured: true,
    en: {
      title: 'Choosing your first dog',
      excerpt: 'Match a breed to your routine, home and budget before you fall in love with a face.',
      description: [heading(2, 'Start with your lifestyle'), para('Count the hours you can realistically walk, train and supervise. A breed that fits your daily rhythm is easier to live with than one chosen by appearance alone.'), list(['Time available each day', 'Space and fencing', 'Long-term costs'])],
    },
    uk: {
      title: 'Як обрати першого собаку',
      excerpt: 'Спочатку порівняйте породу зі своїм ритмом життя, домом і бюджетом.',
      description: [heading(2, 'Почніть зі свого ритму'), para('Порахуйте, скільки часу ви реально можете гуляти, навчати й наглядати. Порода, що підходить до вашого дня, важливіша за зовнішність.'), list(['Час на день', 'Простір і огорожа', 'Довгострокові витрати'])],
    },
  },
  {
    slug: 'dog-body-language',
    featured: true,
    en: {
      title: 'Understanding dog body language',
      excerpt: 'Learn what relaxed, worried and playful signal before you interpret a behaviour.',
      description: [heading(2, 'Watch the whole dog'), para('Tail position matters less in isolation. Look at weight shift, ears, eyes and mouth together.'), quote('A wagging tail can mean excitement, fear or conflict — context decides.')],
    },
    uk: {
      title: 'Мова тіла собаки',
      excerpt: 'Спочатку навчіться розпізнавати розслаблення, тривогу й гру.',
      description: [heading(2, 'Дивіться на всю собаку'), para('Положення хвоста саме по собі мало що означає. Оцінюйте поставу, вуха, очі та пащу разом.'), quote('Хвіст, що побажав, може означати радість, страх або конфлікт — вирішує контекст.')],
    },
  },
  {
    slug: 'puppy-socialisation-checklist',
    featured: false,
    en: {
      title: 'Puppy socialisation checklist',
      excerpt: 'A short, practical list of new experiences for the first months.',
      description: [heading(2, 'Keep it positive'), para('Short, calm exposures are more useful than overwhelming trips. Pair each new thing with something the puppy enjoys.'), list(['Different surfaces underfoot', 'Quiet car rides', 'Gentle handling by strangers'])],
    },
    uk: {
      title: 'Чеклист соціалізації цуценяти',
      excerpt: 'Короткий практичний перелік нових вражень для перших місяців.',
      description: [heading(2, 'Тільки в позитиві'), para('Короткі спокійні знайомства корисніші за перевантажені прогулянки. Поєднуйте кожне нове враження з чимось приємним.'), list(['Різні поверхні під лапами', 'Спокійні поїздки в авто', 'М\'які дотики незнайомців'])],
    },
  },
  {
    slug: 'senior-dog-care',
    featured: false,
    en: {
      title: 'Senior dog care',
      excerpt: 'Small changes in routine can keep an older dog comfortable and active.',
      description: [heading(2, 'Notice gradual change'), para('Stiffness, weight change or drinking more water are worth discussing with a vet.'), list(['Shorter, more frequent walks', 'Regular weight checks', 'Soft sleeping area'])],
    },
    uk: {
      title: 'Догляд за собакою похилого віку',
      excerpt: 'Невеликі зміни в розпорядку допомагають старшому собаці залишатися активним.',
      description: [heading(2, 'Помічайте поступові зміни'), para('Скутість, зміна ваги або підвищена спрага — привід обговорити це з ветеринаром.'), list(['Коротші, частіші прогулянки', 'Регулярне зважування', 'М\'яке місце для сну'])],
    },
  },
];

const guideSet = {
  health: [
    {
      slug: 'vaccination-basics', severity: 'prevention',
      en: { title: 'Vaccination basics', summary: 'What core vaccines protect against and how schedules are set.', body: [heading(2, 'Core protection'), para('Core vaccines cover diseases with serious consequences. Your vet adapts timing to local risks and the dog’s age.'), list(['Keep a written record', 'Finish the puppy series', 'Discuss boosters annually'])], },
      uk: { title: 'Основи вакцинації', summary: 'Від чого захищають базові вакцини й як складається графік.', body: [heading(2, 'Базовий захист'), para('Базові вакцини захищають від важких хвороб. Ветеринар адаптує графік до місцевих ризиків і віку собаки.'), list(['Ведіть письмовий запис', 'Завершіть курс цуценяти', 'Обговорюйте ревакцинацію щороку'])], },
    },
    {
      slug: 'dental-care', severity: 'routine',
      en: { title: 'Dental care at home', summary: 'Daily habits that reduce plaque and make veterinary checks easier.', body: [heading(2, 'Small daily steps'), para('Brushing is the gold standard. Introduce it gradually with dog-safe toothpaste.'), list(['Brush several times weekly', 'Use approved chews', 'Check gums and breath'])], },
      uk: { title: 'Догляд за зубами вдома', summary: 'Щоденні звички, що зменшують наліт і спрощують огляд.', body: [heading(2, 'Маленькі щоденні кроки'), para('Чищення зубів — золотий стандарт. Вводьте його поступово з пастою для собак.'), list(['Чистіть кілька разів на тиждень', 'Використовуйте безпечні жуйки', 'Перевіряйте ясла та запах'])], },
    },
    {
      slug: 'heat-safety', severity: 'urgent',
      en: { title: 'Hot-weather safety', summary: 'Recognise overheating early and act quickly.', body: [heading(2, 'Heat does not wait'), para('Flat-faced and older dogs are at higher risk. Offer shade, water and cooler walking times.'), list(['Walk early or late', 'Never leave a dog in a car', 'Cool gradually, not with ice'])], },
      uk: { title: 'Безпека у спеку', summary: 'Вчасно розпізнайте перегрівання й дійте швидко.', body: [heading(2, 'Спека не чекає'), para('Короткоморді та літні собаки в групі ризику. Забезпечте тінь, воду й прохолодний час прогулянок.'), list(['Гуляйте вранці або ввечері', 'Ніколи не залишайте собаку в авто', 'Охолоджуйте поступово, не льодом'])], },
    },
  ],
  nutrition: [
    {
      slug: 'puppy-nutrition', lifeStage: 'puppy',
      en: { title: 'Feeding puppies', summary: 'Frequent small meals and a diet formulated for growth.', body: [heading(2, 'Growth needs structure'), para('Puppies need calorie-dense food and steady meal times. Large breeds benefit from controlled growth formulas.'), list(['3–4 meals for young puppies', 'Fresh water at all times', 'Introduce new food gradually'])], },
      uk: { title: 'Годування цуценят', summary: 'Часті невеликі порції та раціон для росту.', body: [heading(2, 'Ріст потребує структури'), para('Цуценятам потрібна калорійна їжа та стабільний розклад. Великим породам підходять формули контрольованого росту.'), list(['3–4 рази на день для найменших', 'Свіжа вода постійно', 'Змінюйте корм поступово'])], },
    },
    {
      slug: 'adult-maintenance', lifeStage: 'adult',
      en: { title: 'Adult maintenance', summary: 'Keep condition, not just weight, as the target.', body: [heading(2, 'Condition matters'), para('You should be able to feel ribs with light pressure and see a visible waist.'), list(['Measure portions', 'Limit treats to 10% of calories', 'Recheck body condition monthly'])], },
      uk: { title: 'Раціон дорослої собаки', summary: 'Орієнтуйтеся на кондицію, а не лише на вагу.', body: [heading(2, 'Важлива кондиція'), para('Ребра мають відчуватися при легкому натиску, а талія — бути помітною.'), list(['Вимірюйте порції', 'Ласощі — не більше 10% калорій', 'Щомісяця перевіряйте кондицію'])], },
    },
    {
      slug: 'senior-diets', lifeStage: 'senior',
      en: { title: 'Senior diets', summary: 'Adjust energy and protein with veterinary guidance.', body: [heading(2, 'Individual needs'), para('Older dogs may need more digestible food, but protein should not be cut automatically.'), list(['Monitor weight trends', 'Keep meals easy to chew', 'Ask your vet about supplements'])], },
      uk: { title: 'Харчування літніх собак', summary: 'Коригуйте енергію та білок разом із ветеринаром.', body: [heading(2, 'Індивідуальні потреби'), para('Літнім собакам може підходити легша їжа, але білок не варто виключати автоматично.'), list(['Слідкуйте за динамікою ваги', 'Їжа має бути зручною для жування', 'Обговоріть добавки з ветеринаром'])], },
    },
  ],
  training: [
    {
      slug: 'foundation-cues', difficulty: 'beginner', durationMinutes: 10,
      en: { title: 'Foundation cues', summary: 'Teach name, sit and come with short, rewarded sessions.', body: [heading(2, 'Keep sessions short'), para('Ten focused minutes are better than a long, frustrating practice. End while the dog is still succeeding.'), list(['One cue at a time', 'Reward immediately', 'Practise in quiet places first'])], },
      uk: { title: 'Базові команди', summary: 'Ім’я, сидіти й підійти — короткими сесіями з винагородою.', body: [heading(2, 'Короткі заняття'), para('Десять зосереджених хвилин кращі за довге заняття, що дратує. Закінчуйте, поки собака ще досягає успіху.'), list(['Одна команда за раз', 'Винагороджуйте одразу', 'Спочатку в тихих місцях'])], },
    },
    {
      slug: 'loose-lead-walking', difficulty: 'intermediate', durationMinutes: 20,
      en: { title: 'Loose-lead walking', summary: 'Make walking together calm and predictable.', body: [heading(2, 'Reward the slack'), para('Mark and reward the moments when the lead is loose before adding distance.'), list(['Use a front-clip harness if needed', 'Stop when the lead tightens', 'Increase duration gradually'])], },
      uk: { title: 'Ходьба на вільному повідку', summary: 'Зробіть прогулянки спокійними та передбачуваними.', body: [heading(2, 'Винагороджуйте slack'), para('Позначайте й винагороджуйте моменти, коли повідок вільний, перш ніж збільшувати відстань.'), list(['За потреби використовуйте шлею з переднім кріпленням', 'Зупиняйтесь, коли повідок натягнувся', 'Збільшуйте тривалість поступово'])], },
    },
    {
      slug: 'advanced-tricks', difficulty: 'advanced', durationMinutes: 15,
      en: { title: 'Advanced tricks', summary: 'Chain behaviours into fun, useful routines.', body: [heading(2, 'Build from known cues'), para('Tricks are easiest when each step is already reliable. Add a single new criterion at a time.'), list(['Start with a solid sit', 'Shape one action at a time', 'Keep a release cue'])], },
      uk: { title: 'Складні трюки', summary: 'Об’єднуйте навички в цікаві та корисні рутини.', body: [heading(2, 'Спирайтеся на відомі команди'), para('Трюки даються легше, коли кожен крок уже надійний. Додавайте лише один новий критерій.'), list(['Почніть з впевненого «сидіти»', 'Формуйте одну дію за раз', 'Майте команду «вільно»'])], },
    },
  ],
};

export const healthTopics = guideSet.health;
export const nutritionGuides = guideSet.nutrition;
export const trainingGuides = guideSet.training;

export const glossary = [
  { slug: 'alopecia', en: { term: 'Alopecia', definition: [para('Hair loss. It can be localised or widespread and has many causes, including skin disease and stress.')] }, uk: { term: 'Алопеція', definition: [para('Втрата шерсті. Може бути локальною або поширеною; причини різні — від хвороб шкіри до стресу.')] } },
  { slug: 'bloat', en: { term: 'Bloat', definition: [para('A life-threatening distension of the stomach. Sudden restlessness, retching and a swollen abdomen need emergency veterinary care.')] }, uk: { term: 'Здуття шлунка', definition: [para('Небезпечне для життя розширення шлунка. Раптове неспокій, спроби блювати й здутий живіт потребують термінової допомоги.')] } },
  { slug: 'canine', en: { term: 'Canine', definition: [para('Relating to dogs, from the Latin canis.')] }, uk: { term: 'Собачий', definition: [para('Те, що стосується собак; походить від латинського canis.')] } },
  { slug: 'crate-training', en: { term: 'Crate training', definition: [para('Teaching a dog to see a crate as a safe resting place, never as punishment.')] }, uk: { term: 'Привчання до клітки', definition: [para('Навчання собаки сприймати клітку як безпечне місце відпочинку, а не як покарання.')] } },
  { slug: 'gait', en: { term: 'Gait', definition: [para('The pattern and quality of a dog’s movement.')] }, uk: { term: 'Хода', definition: [para('Характер і якість рухів собаки.')] } },
  { slug: 'muzzle', en: { term: 'Muzzle', definition: [para('The front part of the face; also a safety device fitted over it.')] }, uk: { term: 'Морда / намордник', definition: [para('Передня частина обличчя; також захисний пристрій, що одягається на неї.')] } },
  { slug: 'spay-neuter', en: { term: 'Spay / neuter', definition: [para('Surgical removal of reproductive organs; timing should be discussed with a vet.')] }, uk: { term: 'Стерилізація', definition: [para('Хірургічне видалення органів розмноження; строки варто обговорити з ветеринаром.')] } },
  { slug: 'weaning', en: { term: 'Weaning', definition: [para('The gradual transition from mother’s milk to solid food.')] }, uk: { term: 'Відлучення', definition: [para('Поступовий перехід від молока матері до твердої їжі.')] } },
];

export const comparisons = [
  {
    slug: 'labrador-vs-golden-retriever', breeds: ['labrador-retriever', 'golden-retriever'],
    en: { title: 'Labrador vs Golden Retriever', summary: 'Two friendly retrievers with different energy and coat needs.', notes: [para('Both are excellent family dogs. Labradors are usually more driven by food; Golden Retrievers are often a little softer in temperament.')] },
    uk: { title: 'Лабрадор vs Золотистий ретрівер', summary: 'Два дружні ретрівери з різною енергією та доглядом за шерстю.', notes: [para('Обидва чудові сімейні собаки. Лабрадори зазвичай більше мотивовані їжею, золотисті ретрівери — м’якші за характером.')] },
  },
  {
    slug: 'border-collie-vs-german-shepherd', breeds: ['border-collie', 'german-shepherd'],
    en: { title: 'Border Collie vs German Shepherd', summary: 'Both need a job; the right one depends on the kind of work you enjoy.', notes: [para('Border Collies excel at fast, precise tasks. German Shepherds suit structured, purposeful roles and handler-focused training.')] },
    uk: { title: 'Бордер-колі vs Німецька вівчарка', summary: 'Обидві потребують роботи; вибір залежить від типу занять.', notes: [para('Бордер-колі кращі у швидких точних завданнях. Німецькі вівчарки підходять для структурованих ролей і роботи з господарем.')] },
  },
];

export const calculators = [
  {
    slug: 'food-calculator', kind: 'food',
    en: { title: 'Daily food estimate', description: [para('A rough starting point using body weight and activity. Always follow your vet and the food manufacturer for precise amounts.')] },
    uk: { title: 'Орієнтовна добова норма корму', description: [para('Грубий орієнтир за вагою та активністю. Точні норми уточнюйте у ветеринара й виробника корму.')] },
  },
  {
    slug: 'age-calculator', kind: 'age',
    en: { title: 'Dog age estimate', description: [para('A simple conversion by life stage. Size and genetics change the result considerably.')] },
    uk: { title: 'Обчислення віку собаки', description: [para('Простий перерахунок за етапами життя. Розмір і генетика суттєво впливають на результат.')] },
  },
  {
    slug: 'exercise-calculator', kind: 'exercise',
    en: { title: 'Daily exercise estimate', description: [para('Exercise needs combine body size, energy level and age. Split the total into shorter sessions.')] },
    uk: { title: 'Орієнтовна норма активності', description: [para('Потреба в русі залежить від розміру, енергії та віку. Розділіть загальний час на короткі сесії.')] },
  },
];
