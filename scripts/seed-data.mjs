// Deterministic demo content for the local Dogpedia stack.
// Both locales are filled, every entry is published, and slugs match the
// fixture slugs where the site already has stable URLs.

export const para = (text) => ({ type: 'paragraph', children: [{ type: 'text', text }] });
export const heading = (level, text) => ({ type: 'heading', level, children: [{ type: 'text', text }] });
export const listBlock = (items, format = 'unordered') => ({
  type: 'list',
  format,
  children: items.map((text) => ({ type: 'list-item', children: [{ type: 'text', text }] })),
});
export const blocks = (title, paragraphs, bullets) => [
  heading(2, title),
  ...paragraphs.map(para),
  listBlock(bullets),
];
export const seo = (title, description) => ({
  metaTitle: title,
  metaDescription: description,
  noIndex: false,
});

export const countries = {
  uk: ['United Kingdom', 'Велика Британія'],
  us: ['United States', 'США'],
  de: ['Germany', 'Німеччина'],
  fr: ['France', 'Франція'],
  au: ['Australia', 'Австралія'],
  ca: ['Canada', 'Канада'],
  ru: ['Russia', 'Росія'],
  ch: ['Switzerland', 'Швейцарія'],
  it: ['Italy', 'Італія'],
  be: ['Belgium', 'Бельгія'],
  nl: ['Netherlands', 'Нідерланди'],
  hu: ['Hungary', 'Угорщина'],
  ie: ['Ireland', 'Ірландія'],
  pt: ['Portugal', 'Португалія'],
  mt: ['Malta', 'Мальта'],
  mg: ['Madagascar', 'Мадагаскар'],
  za: ['South Africa', 'Південна Африка'],
  ar: ['Argentina', 'Аргентина'],
  tr: ['Turkey', 'Туреччина'],
  ge: ['Caucasus', 'Кавказ'],
  kz: ['Central Asia', 'Середня Азія'],
  cn: ['China', 'Китай'],
  zw: ['Zimbabwe', 'Зімбабве'],
  hr: ['Croatia', 'Хорватія'],
  af: ['Afghanistan', 'Афганстан'],
  ir: ['Iran', 'Іран'],
  no: ['Norway', 'Норвегія'],
  fi: ['Finland', 'Фінляндія'],
  mx: ['Mexico', 'Мексика'],
};

export const groups = {
  sporting: {
    en: { title: 'Sporting dogs', description: 'Energetic partners bred to hunt and work alongside people.' },
    uk: { title: 'Мисливські та спортивні', description: 'Енергійні партнери, виведені для полювання та роботи поруч із людиною.' },
    word: { en: 'sporting', uk: 'мисливська' },
    traits: ['Eager', 'Trainable', 'Outgoing'],
    traitsUk: ['запальність', 'здатність до навчання', 'товариськість'],
    exercise: ['High — daily running and games', 'Висока — щоденні пробіжки й ігри'],
    coat: ['Regular brushing, moderate shedding', 'Регулярне вичісування, помірне линяння'],
    profile: { size: ['medium', 'large'], energy: [4, 5], weight: [20, 29], height: [48, 58], life: ['10–12 years', '10–12 років'] },
  },
  herding: {
    en: { title: 'Herding dogs', description: 'Smart, responsive breeds originally used to move livestock.' },
    uk: { title: 'Вівчарські', description: 'Розумні, чутливі породи, яких колись використовували для випасу худоби.' },
    word: { en: 'herding', uk: 'вівчарська' },
    traits: ['Focused', 'Quick to learn', 'Sensitive'],
    traitsUk: ['зосередженість', 'швидке навчання', 'чутливість'],
    exercise: ['Very high — needs a job', 'Дуже висока — потреба в роботі'],
    coat: ['Weekly brushing, seasonal shedding', 'Щотижневе вичісування, сезонне линяння'],
    profile: { size: ['medium', 'large'], energy: [4, 5], weight: [18, 30], height: [46, 60], life: ['10–14 years', '10–14 років'] },
  },
  companion: {
    en: { title: 'Companion dogs', description: 'Small and medium breeds bred primarily for human company.' },
    uk: { title: 'Компаньйони', description: 'Невеликі й середні породи, виведені насамперед для спілкування з людиною.' },
    word: { en: 'companion', uk: 'компаньйонська' },
    traits: ['Affectionate', 'Alert', 'Adaptable'],
    traitsUk: ['прихильність', 'уважність', 'здатність адаптуватися'],
    exercise: ['Moderate — short daily walks', 'Помірна — короткі щоденні прогулянки'],
    coat: ['Minimal to moderate grooming', 'Мінімальний до помірного догляд'],
    profile: { size: ['small', 'medium'], energy: [2, 3], weight: [7, 22], height: [28, 48], life: ['12–15 years', '12–15 років'] },
  },
  working: {
    en: { title: 'Working dogs', description: 'Strong, steady breeds that excel at guarding and pulling tasks.' },
    uk: { title: 'Робочі', description: 'Сильні, витривалі породи, які добре виконують охоронні та тягові завдання.' },
    word: { en: 'working', uk: 'робоча' },
    traits: ['Loyal', 'Confident', 'Protective'],
    traitsUk: ['вірність', 'впевненість', 'захисні риси'],
    exercise: ['High — long daily exercise', 'Висока — довгі щоденні прогулянки'],
    coat: ['Regular brushing, heavy seasonal shedding', 'Регулярне вичісування, сильне сезонне линяння'],
    profile: { size: ['large', 'giant'], energy: [3, 5], weight: [30, 60], height: [55, 75], life: ['9–13 years', '9–13 років'] },
  },
  hound: {
    en: { title: 'Hounds', description: 'Independent scent and sight hounds bred for tracking and coursing.' },
    uk: { title: 'Гончаки', description: 'Самостійні породи, виведені для пошуку сліду та переслідування здобичі.' },
    word: { en: 'hound', uk: 'гончацька' },
    traits: ['Independent', 'Curious', 'Determined'],
    traitsUk: ['самостійність', 'допитливість', 'наполегливість'],
    exercise: ['High — secure area for running', 'Висока — безпечне місце для бігу'],
    coat: ['Weekly brushing, low maintenance', 'Щотижневе вичісування, невибагливий догляд'],
    profile: { size: ['medium', 'large'], energy: [3, 4], weight: [16, 35], height: [38, 68], life: ['10–13 years', '10–13 років'] },
  },
  terrier: {
    en: { title: 'Terriers', description: 'Bold, energetic dogs originally bred to hunt vermin.' },
    uk: { title: 'Тер’єри', description: 'Сміливі, енергійні собаки, яких спершу використовували для полювання на гризунів.' },
    word: { en: 'terrier', uk: 'тер’єрська' },
    traits: ['Bold', 'Lively', 'Tenacious'],
    traitsUk: ['сміливість', 'жвавість', 'наполегливість'],
    exercise: ['Moderate to high — daily play', 'Помірна до високої — щоденні ігри'],
    coat: ['Regular stripping or brushing', 'Регулярне тримінговання або вичісування'],
    profile: { size: ['small', 'medium'], energy: [3, 5], weight: [5, 16], height: [25, 48], life: ['12–15 years', '12–15 років'] },
  },
  toy: {
    en: { title: 'Toy dogs', description: 'Small breeds bred to be close companions.' },
    uk: { title: 'Декоративні', description: 'Дрібні породи, виведені для того, щоб бути поруч із людиною.' },
    word: { en: 'toy', uk: 'декоративна' },
    traits: ['Playful', 'Alert', 'Affectionate'],
    traitsUk: ['грайливість', 'уважність', 'прихильність'],
    exercise: ['Low to moderate — short walks', 'Нижча до помірної — короткі прогулянки'],
    coat: ['Frequent gentle brushing', 'Часте м’яке вичісування'],
    profile: { size: ['toy', 'small'], energy: [2, 3], weight: [2, 8], height: [18, 33], life: ['13–16 years', '13–16 років'] },
  },
};

// [English name, Ukrainian name, group, country code]
export const breedList = [
  ['Labrador Retriever', 'Лабрадор-ретрівер', 'sporting', 'uk'],
  ['Golden Retriever', 'Золотий ретрівер', 'sporting', 'uk'],
  ['German Shorthaired Pointer', 'Німецький короткошерстий пойнтер', 'sporting', 'de'],
  ['Weimaraner', 'Веймаранер', 'sporting', 'de'],
  ['Vizsla', 'Віжла', 'sporting', 'hu'],
  ['Irish Setter', 'Ірландський сеттер', 'sporting', 'ie'],
  ['English Setter', 'Англійський сеттер', 'sporting', 'uk'],
  ['Gordon Setter', 'Сеттер Гордона', 'sporting', 'uk'],
  ['Brittany', 'Бретонський епаньйол', 'sporting', 'fr'],
  ['Portuguese Water Dog', 'Португальський водяний пес', 'sporting', 'pt'],
  ['Cocker Spaniel', 'Кокер-спанієль', 'sporting', 'uk'],
  ['Springer Spaniel', 'Спрингер-спанієль', 'sporting', 'uk'],
  ['Clumber Spaniel', 'Кламбер-спанієль', 'sporting', 'uk'],
  ['Sussex Spaniel', 'Сассекс-спанієль', 'sporting', 'uk'],
  ['Field Spaniel', 'Філд-спанієль', 'sporting', 'uk'],
  ['Irish Water Spaniel', 'Ірландський водяний спанієль', 'sporting', 'ie'],
  ['Chesapeake Bay Retriever', 'Ретрівер затоки Чесапік', 'sporting', 'us'],
  ['Curly Coated Retriever', 'Кучерявий ретрівер', 'sporting', 'uk'],
  ['Flat Coated Retriever', 'Плоскошерстий ретрівер', 'sporting', 'uk'],
  ['Nova Scotia Duck Tolling Retriever', 'Ретрівер Нової Шотландії', 'sporting', 'ca'],

  ['German Shepherd', 'Німецька вівчарка', 'herding', 'de'],
  ['Border Collie', 'Бордер-коллі', 'herding', 'uk'],
  ['Australian Shepherd', 'Австралійська вівчарка', 'herding', 'us'],
  ['Shetland Sheepdog', 'Шетландська вівчарка', 'herding', 'uk'],
  ['Welsh Corgi', 'Вельський коргі', 'herding', 'uk'],
  ['Old English Sheepdog', 'Староанглійська вівчарка', 'herding', 'uk'],
  ['Australian Cattle Dog', 'Австралійський скотарський пес', 'herding', 'au'],
  ['Belgian Malinois', 'Бельгійська вівчарка малінуа', 'herding', 'be'],
  ['Dutch Shepherd', 'Голландська вівчарка', 'herding', 'nl'],
  ['Briard', 'Бріар', 'herding', 'fr'],
  ['Komondor', 'Комондор', 'herding', 'hu'],
  ['Kuvasz', 'Кувас', 'herding', 'hu'],
  ['Collie', 'Коллі', 'herding', 'uk'],
  ['Pembroke Welsh Corgi', 'Пембрукський вельський коргі', 'herding', 'uk'],
  ['Cardigan Welsh Corgi', 'Кардиганський вельський коргі', 'herding', 'uk'],

  ['French Bulldog', 'Французький бульдог', 'companion', 'fr'],
  ['Poodle', 'Пудель', 'companion', 'fr'],
  ['Bulldog', 'Бульдог', 'companion', 'uk'],
  ['Labradoodle', 'Лабрадудль', 'companion', 'au'],
  ['Goldendoodle', 'Голдендудль', 'companion', 'us'],
  ['Boston Terrier', 'Бостон-тер’єр', 'companion', 'us'],
  ['Bichon Frise', 'Бішон-фрізе', 'companion', 'fr'],
  ['Maltese', 'Мальтійська болонка', 'companion', 'mt'],
  ['Coton de Tulear', 'Котон де Тулеар', 'companion', 'mg'],
  ['Lowchen', 'Левхен', 'companion', 'fr'],

  ['Siberian Husky', 'Сибірський хаскі', 'working', 'ru'],
  ['Alaskan Malamute', 'Аляскинський маламут', 'working', 'us'],
  ['Samoyed', 'Самоїд', 'working', 'ru'],
  ['Bernese Mountain Dog', 'Бернський гірський пес', 'working', 'ch'],
  ['Rottweiler', 'Ротвейлер', 'working', 'de'],
  ['Doberman Pinscher', 'Доберман', 'working', 'de'],
  ['Great Dane', 'Німецький дог', 'working', 'de'],
  ['Boxer', 'Боксер', 'working', 'de'],
  ['Saint Bernard', 'Сен-бернар', 'working', 'ch'],
  ['Newfoundland', 'Ньюфаундленд', 'working', 'ca'],
  ['Pyrenean Mountain Dog', 'Піренейський гірський пес', 'working', 'fr'],
  ['Mastiff', 'Мастиф', 'working', 'uk'],
  ['Bullmastiff', 'Бульмастиф', 'working', 'uk'],
  ['Cane Corso', 'Кане корсо', 'working', 'it'],
  ['Boerboel', 'Буребуль', 'working', 'za'],
  ['Dogo Argentino', 'Аргентинський дог', 'working', 'ar'],
  ['Anatolian Shepherd', 'Анатолійська вівчарка', 'working', 'tr'],
  ['Caucasian Shepherd', 'Кавказька вівчарка', 'working', 'ge'],
  ['Central Asian Shepherd', 'Середньоазіатська вівчарка', 'working', 'kz'],
  ['Tibetan Mastiff', 'Тибетський мастиф', 'working', 'cn'],

  ['Beagle', 'Бігль', 'hound', 'uk'],
  ['Dachshund', 'Такса', 'hound', 'de'],
  ['Rhodesian Ridgeback', 'Родезійський ріджбек', 'hound', 'zw'],
  ['Dalmatian', 'Далматинець', 'hound', 'hr'],
  ['Basset Hound', 'Басет-гаунд', 'hound', 'uk'],
  ['Bloodhound', 'Бладгаунд', 'hound', 'be'],
  ['Greyhound', 'Грейгаунд', 'hound', 'uk'],
  ['Whippet', 'Віппет', 'hound', 'uk'],
  ['Afghan Hound', 'Афганський гаунд', 'hound', 'af'],
  ['Saluki', 'Салюкі', 'hound', 'ir'],
  ['Borzoi', 'Борзой', 'hound', 'ru'],
  ['Irish Wolfhound', 'Ірландський вовкодав', 'hound', 'ie'],
  ['Scottish Deerhound', 'Шотландський оленячий гаунд', 'hound', 'uk'],
  ['Norwegian Elkhound', 'Норвезький елкгаунд', 'hound', 'no'],
  ['Finnish Spitz', 'Фінський шпіц', 'hound', 'fi'],

  ['Yorkshire Terrier', 'Йоркширський тер’єр', 'terrier', 'uk'],
  ['Miniature Schnauzer', 'Мініатюрний шнауцер', 'terrier', 'de'],
  ['Wire Fox Terrier', 'Жорсткошерстий фокс-тер’єр', 'terrier', 'uk'],
  ['Smooth Fox Terrier', 'Гладкошерстий фокс-тер’єр', 'terrier', 'uk'],
  ['Jack Russell Terrier', 'Джек-рассел-тер’єр', 'terrier', 'uk'],
  ['Scottish Terrier', 'Шотландський тер’єр', 'terrier', 'uk'],
  ['West Highland White Terrier', 'Вест-хайленд-вайт-тер’єр', 'terrier', 'uk'],
  ['Cairn Terrier', 'Керн-тер’єр', 'terrier', 'uk'],
  ['Airedale Terrier', 'Ердель-тер’єр', 'terrier', 'uk'],
  ['Bedlington Terrier', 'Бедлінгтон-тер’єр', 'terrier', 'uk'],
  ['Border Terrier', 'Бордер-тер’єр', 'terrier', 'uk'],
  ['Norwich Terrier', 'Норвіч-тер’єр', 'terrier', 'uk'],
  ['Norfolk Terrier', 'Норфолк-тер’єр', 'terrier', 'uk'],
  ['Lakeland Terrier', 'Лейкленд-тер’єр', 'terrier', 'uk'],
  ['Soft Coated Wheaten Terrier', 'М’якошерстий пшеничний тер’єр', 'terrier', 'ie'],

  ['Chihuahua', 'Чіуауа', 'toy', 'mx'],
  ['Shih Tzu', 'Ши-цзу', 'toy', 'cn'],
  ['Pomeranian', 'Померанський шпіц', 'toy', 'de'],
  ['Cavalier King Charles Spaniel', 'Кавалер-кінг-чарльз-спанієль', 'toy', 'uk'],
  ['Miniature Pinscher', 'Мініатюрний пінчер', 'toy', 'de'],
];

export const slugify = (value) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function breedPayload(entry, index) {
  const [nameEn, nameUk, groupKey, countryKey] = entry;
  const group = groups[groupKey];
  const profile = group.profile;
  const variant = index % 2;
  const size = profile.size[variant];
  const energy = profile.energy[0] + (index % (profile.energy[1] - profile.energy[0] + 1));
  const weight = profile.weight[0] + (index % 6) * 2;
  const height = profile.height[0] + (index % 5) * 3;
  const goodWithKids = groupKey !== 'working' && !(groupKey === 'terrier' && index % 3 === 0);
  const [countryEn, countryUk] = countries[countryKey];
  const slug = slugify(nameEn);
  const common = {
    slug, size, energy, weightKg: weight, heightCm: height,
    lifeSpan: profile.life[0], goodWithKids,
    temperaments: group.traits,
  };
  return {
    slug,
    common,
    en: {
      ...common,
      title: nameEn, name: nameEn, origin: countryEn, lifeSpan: profile.life[0],
      description: `${nameEn} is a ${size} ${group.word.en} breed from ${countryEn}. It is valued for being ${group.traits.join(', ').toLowerCase()} and thrives with an active family that enjoys daily walks and consistent, kind training.`,
      care: blocks('Daily life', [
        `${nameEn} needs regular exercise and clear boundaries. Early socialisation helps the dog stay calm in new places.`,
        `Plan ${energy === 5 ? 'two long walks' : 'a daily walk'} plus interactive play, and keep training sessions short and rewarding.`,
      ], [`${group.exercise[0]}.`, `${group.coat[0]}.`, 'Yearly veterinary checks and a consistent routine.']),
      seo: seo(`${nameEn} — breed guide`, `Facts, temperament and daily care for the ${nameEn}.`),
    },
    uk: {
      ...common,
      title: nameUk, name: nameUk, origin: countryUk, lifeSpan: profile.life[1],
      description: `${nameUk} — ${group.word.uk} порода. Походження: ${countryUk}. Її цінують за ${group.traitsUk.join(', ')}; вона добре почувається в активній родині, де щоденні прогулянки й послідовне, м’яке навчання є звичкою.`,
      care: blocks('Догляд щодня', [
        `${nameUk} потребує регулярної фізичної активності та чітких правил. Рання соціалізація допомагає собаці спокійно почуватися в нових місцях.`,
        `Передбачте ${energy === 5 ? 'дві довгі прогулянки' : 'щоденну прогулянку'} та ігри, а заняття проводьте коротко й із заохоченням.`,
      ], [`${group.exercise[1]}.`, `${group.coat[1]}.`, 'Щорічні ветеринарні огляди й сталий режим дня.']),
      seo: seo(`${nameUk} — довідник породи`, `Факти, темперамент і догляд за породою ${nameUk}.`),
    },
  };
}

const articleCats = [
  ['care', 'Dog care', 'Догляд за собакою'],
  ['training', 'Training', 'Навчання'],
  ['health', 'Health', 'Здоров’я'],
  ['nutrition', 'Nutrition', 'Харчування'],
  ['lifestyle', 'Lifestyle', 'Спосіб життя'],
  ['breed-guides', 'Breed guides', 'Довідники порід'],
];
export const articleCategories = articleCats.map(([slug, titleEn, titleUk]) => ({
  slug,
  en: { title: titleEn, description: `Practical ${titleEn.toLowerCase()} articles for dog owners.`, seo: seo(titleEn, `Articles about ${titleEn.toLowerCase()}.`) },
  uk: { title: titleUk, description: `Корисні статті про ${titleUk.toLowerCase()} для власників собак.`, seo: seo(titleUk, `Статті про ${titleUk.toLowerCase()}.`) },
}));

const articleSeed = [
  ['choosing-your-first-dog', 'care', 'Choosing your first dog', 'Вибір першого собаки', 'How to match a breed to your home, time and budget before you bring a puppy home.'],
  ['dog-body-language', 'lifestyle', 'Understanding dog body language', 'Мова тіла собаки', 'Learn the signals that tell you whether a dog is relaxed, worried or ready to play.'],
  ['puppy-socialisation-checklist', 'training', 'Puppy socialisation checklist', 'Чеклист соціалізації цуценяти', 'A simple checklist for exposing a puppy to new people, places and sounds safely.'],
  ['senior-dog-care', 'care', 'Caring for a senior dog', 'Догляд за літнім собакою', 'Comfort, exercise and veterinary care ideas for the later years of a dog’s life.'],
  ['first-week-at-home', 'care', 'The first week at home', 'Перший тиждень удома', 'Set up a calm routine, a safe space and realistic expectations for your new dog.'],
  ['reading-dog-signals', 'lifestyle', 'Reading dog signals', 'Як читати сигнали собаки', 'Notice stress signals early and give your dog room to feel comfortable.'],
  ['house-training-basics', 'training', 'House training basics', 'Основи привчання до туалету', 'A consistent schedule and positive reinforcement make house training easier.'],
  ['walking-on-lead', 'training', 'Walking calmly on lead', 'Спокійна прогулянка на повідку', 'Practical steps for loose-lead walking without pulling or frustration.'],
  ['food-and-weight', 'nutrition', 'Food and healthy weight', 'Харчування й здорова вага', 'How to judge body condition and adjust portions without guesswork.'],
  ['seasonal-care', 'health', 'Seasonal care for dogs', 'Сезонний догляд за собакою', 'Heat, cold, rain and pollen: what changes in everyday dog care.'],
  ['meeting-other-dogs', 'lifestyle', 'Meeting other dogs', 'Знайомство з іншими собаками', 'How to arrange calm, supervised introductions in neutral places.'],
  ['breed-research-guide', 'breed-guides', 'How to research a breed', 'Як обрати породу', 'Compare energy, size, grooming and temperament before making a decision.'],
];
const ukSummaries = [
  'Як узгодити породу з вашим домом, часом і бюджетом перед тим, як забрати цуценя.',
  'Сигнали, за якими можна зрозуміти, чи собака розслаблена, стурбована або готова гратися.',
  'Простий чеклист знайомства цуценяти з новими людьми, місцями й звуками.',
  'Ідеї щодо комфорту, активності та ветеринарного догляду в літньому віці.',
  'Спокійний режим, безпечний простір і реалістичні очікування для нового собаки.',
  'Помічайте сигнали стресу вчасно й дайте собаці відчуття безпеки.',
  'Сталий розклад і позитивне заохочення полегшують привчання до туалету.',
  'Практичні кроки для прогулянки на вільному повідку без ривків.',
  'Як оцінити кондицію тіла й коригувати порції без здогадок.',
  'Спека, холод, дощ і пилок: що змінюється у щоденному догляді.',
  'Як організувати спокійне знайомство з іншими собаками в нейтральному місці.',
  'Порівняйте енергію, розмір, догляд і темперамент перед рішенням.',
];
export const posts = articleSeed.map(([slug, category, titleEn, titleUk, excerptEn], index) => ({
  slug, category,
  featured: index < 4,
  en: {
    title: titleEn, excerpt: excerptEn,
    description: blocks('What to know', [excerptEn, 'Start with observation, keep the routine simple, and ask a veterinarian when something changes.'], [
      'Write down your questions before the next appointment.',
      'Change one thing at a time and note how your dog responds.',
      'Reward calm behaviour consistently.',
    ]),
    seo: seo(titleEn, excerptEn),
  },
  uk: {
    title: titleUk, excerpt: ukSummaries[index],
    description: blocks('Що важливо знати', [ukSummaries[index], 'Спостерігайте за собакою, тримайте режим простим і звертайтеся до ветеринара, коли щось змінюється.'], [
      'Перед наступним прийомом запишіть свої запитання.',
      'Змінюйте по одному чиннику й помічайте реакцію собаки.',
      'Послідовно заохочуйте спокійну поведінку.',
    ]),
    seo: seo(titleUk, ukSummaries[index]),
  },
}));

const guideSeed = {
  health: [
    ['vaccination-basics', 'Vaccination basics', 'Основи вакцинації', 'prevention', 'Core vaccines, timing and records for puppies and adult dogs.'],
    ['dental-care', 'Dental care', 'Догляд за зубами', 'routine', 'Daily brushing and checks that keep a dog’s mouth comfortable.'],
    ['heat-safety', 'Heat safety', 'Безпека у спеку', 'emergency', 'Recognising overheating and what to do while you reach a vet.'],
    ['parasite-prevention', 'Parasite prevention', 'Профілактика паразитів', 'prevention', 'A practical year-round plan for fleas, ticks and worms.'],
    ['arthritis-support', 'Arthritis support', 'Підтримка при артриті', 'routine', 'Weight, movement and home changes that help older dogs.'],
    ['skin-and-coat', 'Skin and coat health', 'Здоров’я шкіри й шерсті', 'routine', 'When itching needs investigation and how to support the skin barrier.'],
    ['poisoning-response', 'Poisoning response', 'Реагування на отруєння', 'emergency', 'Immediate steps and information to bring to the vet.'],
    ['routine-checkups', 'Routine checkups', 'Планові огляди', 'routine', 'What a yearly veterinary visit usually covers.'],
  ],
  nutrition: [
    ['puppy-nutrition', 'Puppy nutrition', 'Харчування цуценяти', 'puppy', 'Frequent meals and growth-appropriate food for the first months.'],
    ['adult-maintenance', 'Adult maintenance', 'Харчування дорослого собаки', 'adult', 'Portion control and a balanced diet for a steady weight.'],
    ['senior-diets', 'Senior diets', 'Харчування літніх собак', 'senior', 'Adjusting food for changing energy needs and digestion.'],
    ['reading-food-labels', 'Reading food labels', 'Як читати етикетки корму', 'all', 'Understand ingredients, guarantees and feeding guides.'],
    ['hydration', 'Hydration', 'Водний баланс', 'all', 'Fresh water, wet food and signs of dehydration.'],
    ['treats-and-training', 'Treats and training', 'Ласощі й навчання', 'all', 'Using rewards without unbalancing the daily diet.'],
    ['food-transitions', 'Food transitions', 'Перехід на новий корм', 'all', 'A gradual switch that is easier on the digestive system.'],
    ['weight-management', 'Weight management', 'Контроль ваги', 'adult', 'Body condition scoring and safe, gradual changes.'],
  ],
  training: [
    ['foundation-cues', 'Foundation cues', 'Базові команди', 'beginner', 'Sit, down, come and stay taught with positive reinforcement.'],
    ['loose-lead-walking', 'Loose lead walking', 'Прогулянка без ривків', 'intermediate', 'Reward the dog for staying beside you on a relaxed lead.'],
    ['advanced-tricks', 'Advanced tricks', 'Складні трюки', 'advanced', 'Chaining behaviours and building precision with a clear cue.'],
    ['recall-training', 'Recall training', 'Прихід на заклик', 'intermediate', 'Make coming back reliable in distracting places.'],
    ['crate-training', 'Crate training', 'Привчання до клітки', 'beginner', 'Introducing a crate as a safe resting place.'],
    ['calm-greetings', 'Calm greetings', 'Спокійні зустрічі', 'intermediate', 'Greeting people without jumping or pulling.'],
    ['cue-reliability', 'Cue reliability', 'Надійність команд', 'advanced', 'Generalising cues across places and distractions.'],
    ['puppy-routines', 'Puppy routines', 'Режим цуценяти', 'beginner', 'Short sessions, naps and predictable daily patterns.'],
  ],
};
const ukGuideSummaries = {
  health: ['Основні вакцини, строки та облік для цуценят і дорослих собак.', 'Щоденне чищення й огляд, щоб рот собаки був здоровим.', 'Як розпізнати перегрівання й що робити дорогою до ветеринара.', 'Практичний цілорічний план боротьби з блохами, кліщами й гельмінтами.', 'Вага, рух і зміни вдома, які допомагають літнім собакам.', 'Коли свербіж потребує обстеження й як підтримати шкірний бар’єр.', 'Негайні дії та інформація, яку варто передати ветеринару.', 'Що зазвичай входить до щорічного ветеринарного огляду.'],
  nutrition: ['Часті приймання їжі та корм для росту в перші місяці.', 'Контроль порцій і збалансований раціон для стабільної ваги.', 'Адаптація раціону до змінених потреб і травлення.', 'Інгредієнти, гарантії та рекомендації з годування.', 'Свіжа вода, вологий корм і ознаки зневоднення.', 'Як використовувати заохочення без порушення раціону.', 'Поступовий перехід, який менше навантажує травлення.', 'Оцінка кондиції тіла та безпечні повільні зміни.'],
  training: ['Сидіти, лежати, підійти й стояти через позитивне заохочення.', 'Заохочуйте собаку йти поруч на вільному повідку.', 'Поєднання навичок і точність за чітким сигналом.', 'Зробіть повернення надійним навіть серед відволікань.', 'Введіть клітку як безпечне місце відпочинку.', 'Зустрічі з людьми без стрибків і ривків.', 'Перенесення команд на інші місця й ситуації.', 'Короткі заняття, сон і передбачуваний режим дня.'],
};
export const guides = Object.fromEntries(Object.entries(guideSeed).map(([kind, rows], kindIndex) => [kind,
  rows.map(([slug, titleEn, titleUk, level, summaryEn], index) => ({
    slug, level,
    en: {
      title: titleEn,
      summary: summaryEn,
      body: blocks('How to start', [summaryEn, 'Keep sessions short, watch the dog’s body language, and stop on a good note.'], [
        'Choose a quiet place for the first attempts.',
        'Reward immediately and keep the cue consistent.',
        'Ask a veterinarian or trainer if progress stalls.',
      ]),
      seo: seo(titleEn, summaryEn),
    },
    uk: {
      title: titleUk,
      summary: ukGuideSummaries[kind][index],
      body: blocks('З чого почати', [ukGuideSummaries[kind][index], 'Проведіть заняття коротко, спостерігайте за мовою тіла й завершуйте на позитиві.'], [
        'Для перших спроб оберіть тихе місце.',
        'Заохочуйте одразу й використовуйте один і той самий сигнал.',
        'Якщо прогрес зупинився, зверніться до ветеринара або тренера.',
      ]),
      seo: seo(titleUk, ukGuideSummaries[kind][index]),
    },
  })),
]));

export const glossarySeed = [
  ['alopecia', 'Alopecia', 'Алопеція', 'Hair loss; it can be local or widespread and has several causes.'],
  ['bloat', 'Bloat', 'Здуття шлунка', 'A life-threatening stomach distension that needs emergency veterinary care.'],
  ['canine', 'Canine', 'Собачий', 'Relating to dogs, from the Latin canis.'],
  ['crate-training', 'Crate training', 'Привчання до клітки', 'Teaching a dog to treat a crate as a safe resting place.'],
  ['gait', 'Gait', 'Хода', 'The pattern and quality of a dog’s movement.'],
  ['muzzle', 'Muzzle', 'Морда / намордник', 'The front part of the face, or a safety device fitted over it.'],
  ['spay-neuter', 'Spay / neuter', 'Стерилізація', 'Surgical removal of reproductive organs; timing should be discussed with a vet.'],
  ['weaning', 'Weaning', 'Відлучення', 'The gradual move from mother’s milk to solid food.'],
  ['body-condition-score', 'Body condition score', 'Оцінка кондиції тіла', 'A simple scale for judging whether a dog is underweight, ideal or overweight.'],
  ['come', 'Recall', 'Прихід на заклик', 'A reliable cue that makes a dog return to its handler.'],
  ['crossbreed', 'Crossbreed', 'Поміс', 'A dog whose parents are two different recognised breeds.'],
  ['dewclaw', 'Dewclaw', 'П’ятий палець', 'The small toe on the inner side of the leg.'],
  ['elbow-dysplasia', 'Elbow dysplasia', 'Дисплазія ліктя', 'A developmental joint problem that can cause lameness.'],
  ['enthalpic', 'Enthusiastic', 'Енергійний', 'A dog that responds eagerly and with high energy.'],
  ['flea', 'Flea', 'Блоха', 'A small parasite that feeds on blood and causes itching.'],
  ['grooming', 'Grooming', 'Грумінг', 'Brushing, bathing and trimming that keep the coat healthy.'],
  ['hip-dysplasia', 'Hip dysplasia', 'Дисплазія стегна', 'A hereditary joint condition affecting the hip socket.'],
  ['kennel-cough', 'Kennel cough', 'Кеннельський кашель', 'A contagious respiratory infection seen after close contact with dogs.'],
  ['lead', 'Lead', 'Повідок', 'A strap or line used to keep a dog close and safe in public.'],
  ['lure-coursing', 'Lure coursing', 'Переслідування приманки', 'A sport where hounds chase a mechanical lure across a field.'],
  ['microchip', 'Microchip', 'Мікрочип', 'A small implanted tag used to identify a lost dog.'],
  ['muzzle-training', 'Muzzle training', 'Привчання до намордника', 'Teaching a dog to wear a muzzle calmly and voluntarily.'],
  ['neutering', 'Neutering', 'Кастрація', 'A procedure that removes reproductive organs and can change behaviour.'],
  ['puppy', 'Puppy', 'Цуценя', 'A young dog, usually in the first year of life.'],
  ['rabies', 'Rabies', 'Сказу', 'A fatal viral disease affecting the nervous system, preventable by vaccination.'],
  ['senior', 'Senior dog', 'Літній пес', 'An older dog whose needs change with age.'],
  ['tick', 'Tick', 'Кліщ', 'An external parasite that can transmit serious diseases.'],
  ['vaccination', 'Vaccination', 'Вакцинація', 'Stimulating immunity with a vaccine to prevent infectious disease.'],
  ['weaning-puppy', 'Weaning puppy', 'Цуценя на відлученні', 'A puppy making the transition from milk to solid food.'],
  ['zoomies', 'Zoomies', 'Зуммі', 'Sudden bursts of energetic running, usually when a dog is happy.'],
];
const glossaryUk = [
  'Втрата шерсті; може бути локальною або поширеною й мати кілька причин.',
  'Небезпечне для життя розширення шлунка, що потребує термінової ветеринарної допомоги.',
  'Те, що стосується собак; походить від латинського canis.',
  'Навчання собаки сприймати клітку як безпечне місце відпочинку.',
  'Характер і якість рухів собаки.',
  'Передня частина обличчя або захисний пристрій, що на неї одягається.',
  'Хірургічне видалення органів розмноження; строки варто обговорити з ветеринаром.',
  'Поступовий перехід від молока матері до твердої їжі.',
  'Проста шкала для оцінки, чи собака має занижену, нормальну або надлишкову вагу.',
  'Надійний сигнал, за яким собака повертається до господаря.',
  'Собака, чиї батьки належать до двох різних визнаних порід.',
  'Невеликий палець із внутрішнього боку ноги.',
  'Вроджена проблема суглоба, яка може спричиняти кульгавість.',
  'Собака, який реагує охоче й дуже енергійно.',
  'Дрібний паразит, що живиться кров’ю й викликає свербіж.',
  'Вичісування, купання й підстригання для здоров’я шерсті.',
  'Спадкова проблема суглоба, що вражає кульшову западину.',
  'Заразна інфекція дихальних шляхів після тісного контакту з собаками.',
  'Ремінь або шнур, щоб тримати собаку поруч і в безпеці.',
  'Вид спорту, де гончаки переслідують механічну приманку.',
  'Маленький імплантований ідентифікатор для знайденого собаки.',
  'Навчання собаки спокійно й добровільно носити намордник.',
  'Процедура видалення органів розмноження, що може змінити поведінку.',
  'Молодий собака, зазвичай у перший рік життя.',
  'Смертельна вірусна хвороба нервової системи; її можна попередити вакцинацією.',
  'Літній собака, потреби якого змінюються з віком.',
  'Зовнішній паразит, здатний переносити серйозні хвороби.',
  'Стимулювання імунітету вакциною для профілактики інфекцій.',
  'Цуценя, яке переходить від молока до твердої їжі.',
  'Раптовий приплив енергії, зазвичай коли собака щаслива.',
];
export const glossary = glossarySeed.map(([slug, termEn, termUk, defEn], index) => ({
  slug,
  en: { term: termEn, definition: blocks(termEn, [defEn], ['Ask a professional if the sign is new or worrying.']), seo: seo(termEn, defEn) },
  uk: { term: termUk, definition: blocks(termUk, [glossaryUk[index]], ['Якщо ознака нова або викликає занепокоєння, зверніться до фахівця.']), seo: seo(termUk, glossaryUk[index]) },
}));

export const comparisons = [
  ['labrador-vs-golden-retriever', ['labrador-retriever', 'golden-retriever'], 'Labrador vs Golden Retriever', 'Лабрадор проти золотого ретрівера'],
  ['border-collie-vs-german-shepherd', ['border-collie', 'german-shepherd'], 'Border Collie vs German Shepherd', 'Бордер-коллі проти німецької вівчарки'],
  ['husky-vs-malamute', ['siberian-husky', 'alaskan-malamute'], 'Husky vs Malamute', 'Хаскі проти маламута'],
  ['bulldog-vs-french-bulldog', ['bulldog', 'french-bulldog'], 'Bulldog vs French Bulldog', 'Бульдог проти французького бульдога'],
  ['poodle-vs-labradoodle', ['poodle', 'labradoodle'], 'Poodle vs Labradoodle', 'Пудель проти лабрадудля'],
  ['beagle-vs-dachshund', ['beagle', 'dachshund'], 'Beagle vs Dachshund', 'Бігль проти такси'],
  ['rottweiler-vs-doberman', ['rottweiler', 'doberman-pinscher'], 'Rottweiler vs Doberman', 'Ротвейлер проти добермана'],
  ['border-collie-vs-australian-shepherd', ['border-collie', 'australian-shepherd'], 'Border Collie vs Australian Shepherd', 'Бордер-коллі проти австралійської вівчарки'],
  ['yorkie-vs-chihuahua', ['yorkshire-terrier', 'chihuahua'], 'Yorkie vs Chihuahua', 'Йоркширський тер’єр проти чіуауа'],
  ['boxer-vs-bullmastiff', ['boxer', 'bullmastiff'], 'Boxer vs Bullmastiff', 'Боксер проти бульмастифа'],
].map(([slug, pair, enTitle, ukTitle]) => ({
  slug, pair,
  en: {
    title: enTitle, summary: `A practical comparison of ${pair.length} breeds.`,
    notes: blocks('Key differences', ['Energy, grooming and training needs matter more than appearance.'], ['Compare your daily routine with the breed profile.', 'Meet responsible breeders or rescues before deciding.']),
    seo: seo(enTitle, `Compare ${enTitle}.`),
  },
  uk: {
    title: ukTitle, summary: `Практичне порівняння ${pair.length} порід.`,
    notes: blocks('Головні відмінності', ['Енергія, догляд і потреби в навчанні важливіші за зовнішність.'], ['Порівняйте свій режим із профілем породи.', 'Перед рішенням поспілкуйтеся з заводчиком або притулком.']),
    seo: seo(ukTitle, `Порівняння: ${ukTitle}.`),
  },
}));

export const calculators = [
  ['food-calculator', 'food', 'Food calculator', 'Калькулятор харчування', 'Estimate a daily food amount from weight and activity.'],
  ['age-calculator', 'age', 'Dog age calculator', 'Калькулятор віку собаки', 'Translate dog years into human years by size and age.'],
  ['exercise-calculator', 'exercise', 'Exercise planner', 'Планувальник активності', 'Plan daily exercise by breed energy and age.'],
].map(([slug, kind, enTitle, ukTitle, enDesc]) => {
  const ukDesc = {
    'food-calculator': 'Орієнтовна добова норма корму залежно від ваги та активності.',
    'age-calculator': 'Переведення собачого віку в людські роки з урахуванням розміру.',
    'exercise-calculator': 'План щоденної активності за енергією породи та віком.',
  }[slug];
  return {
    slug, kind,
    en: { title: enTitle, description: blocks('How it works', [enDesc], ['Use the result as a starting point.', 'Adjust for your dog’s body condition and vet advice.']), seo: seo(enTitle, enDesc) },
    uk: { title: ukTitle, description: blocks('Як це працює', [ukDesc], ['Використовуйте результат як орієнтир.', 'Коригуйте з урахуванням кондиції та порад ветеринара.']), seo: seo(ukTitle, ukDesc) },
  };
});

export const siteSettings = {
  en: {
    siteTitle: 'Dogpedia',
    tagline: 'Know the dog before you choose the dog.',
    heroTitle: 'The dog encyclopedia that helps you choose well',
    heroText: 'Explore breeds, health, nutrition, training and practical tools — grounded in clear, useful information.',
    socialLinks: [{ label: 'About Dogpedia', url: '/en/articles/choosing-your-first-dog/' }],
    seo: seo('Dogpedia — dog encyclopedia', 'Independent guides to dog breeds, care, health and training.'),
  },
  uk: {
    siteTitle: 'Dogpedia',
    tagline: 'Пізнай собаку, перш ніж обрати собаку.',
    heroTitle: 'Енциклопедія собак, яка допомагає обрати свідомо',
    heroText: 'Породи, здоров’я, харчування, навчання та практичні інструменти — зрозуміло й корисно.',
    socialLinks: [{ label: 'Про Dogpedia', url: '/uk/articles/choosing-your-first-dog/' }],
    seo: seo('Dogpedia — енциклопедія собак', 'Незалежні довідники про породи, догляд, здоров’я та навчання собак.'),
  },
};

export const counters = [
  { name: 'Breeds in the guide', value: breedList.length },
  { name: 'Articles published', value: posts.length },
];
