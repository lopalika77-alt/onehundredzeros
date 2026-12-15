const textBank = [
    ['Что становится мокрым, пока сушит?', 'полотенце', 'Им вытираются после душа.'],
    ['У него есть города, но нет домов; леса, но нет деревьев; реки, но нет воды. Что это?', 'карта', 'Её удобно разложить на столе.'],
    ['Это твоё, но другие произносят это чаще тебя. Что это?', 'имя', 'Ты слышишь это, когда к тебе обращаются.'],
    ['Что может ответить, хотя у него нет рта и ушей?', 'эхо', 'Оно повторяет последний звук.'],
    ['У него много клавиш, но ни одна не открывает замок. Что это?', 'пианино', 'На нём играют музыку.'],
    ['Два отца и два сына съели три яблока — каждому досталось по одному. Сколько было людей?', '3', 'Один из отцов одновременно чей-то сын.'],
    ['Пять станков делают пять деталей за пять минут. За сколько минут сто таких станков сделают сто деталей?', ['5 минут', '5', 'пять минут'], 'Каждый станок работает с той же скоростью.'],
    ['Что тяжелее: килограмм пуха или килограмм железа?', ['одинаково', 'одинаковый вес'], 'В условии уже указана масса каждого.'],
    ['Часы пробили шесть раз за пять секунд. За сколько секунд они пробьют двенадцать раз?', ['11 секунд', '11', '11 сек'], 'Считай промежутки между ударами, а не сами удары.'],
    ['В скольких месяцах есть хотя бы 28 дней?', ['12', 'во всех', 'в каждом месяце'], 'Не ищи месяц, где ровно 28.'],
    ['Горели три свечи. Две погасили. Сколько свечей продолжает гореть?', '1', 'Погашенные больше не горят.'],
    ['В аквариуме было десять рыб. Две «утонули». Сколько рыб осталось в аквариуме?', '10', 'Рыбы не тонут в воде.'],
    ['Две монеты вместе стоят 30 рублей. Одна из них — не 10 рублей. Какие это монеты?', ['10 и 20', '20 и 10', '20 рублей и 10 рублей'], 'Фраза говорит только об одной монете.'],
    ['Из дюжины яиц взяли два, сварили два и съели два. Сколько яиц осталось?', ['10', 'десять'], 'Для всех действий хватило тех же двух яиц.'],
    ['Продолжи ряд: 2, 4, 8, 16, …', '32', 'Каждое следующее число вдвое больше.'],
    ['Продолжи ряд: 1, 1, 2, 3, 5, …', '8', 'Сложи два предыдущих числа.'],
    ['У фермера было 17 овец. Все, кроме девяти, убежали. Сколько осталось?', '9', '«Все, кроме девяти» — это важная часть условия.'],
    ['На столе лежат четыре монеты. Ты забрал две. Сколько монет теперь у тебя?', '2', 'Спрашивают не о столе.'],
    ['Самолёт упал на границе двух стран. Где хоронят выживших пассажиров?', ['нигде', 'не хоронят', 'их не хоронят'], 'Выжившие — это те, кто остался жив.'],
    ['Что может объехать весь мир, оставаясь в одном углу?', 'почтовая марка', 'Ищи ответ на конверте.'],
    ['У чего есть горлышко, но нет головы?', 'бутылка', 'Из неё можно налить воду.'],
    ['У чего есть стрелки и циферблат, но нет рук, чтобы хлопать?', 'часы', 'Они подсказывают время.'],
    ['Какая буква встречается один раз в слове «минута», дважды в слове «момент» и ни разу в «тысяче лет»?', ['м', 'буква м'], 'Проверь слова по буквам.'],
    ['Бита и мяч вместе стоят 110 рублей. Бита дороже мяча на 100 рублей. Сколько стоит мяч?', ['5 рублей', '5', 'пять рублей'], 'Если мяч стоит x, бита стоит x + 100.'],
    ['Три человека пожали друг другу руки по одному разу. Сколько всего было рукопожатий?', '3', 'Каждая пара здоровается только один раз.'],
    ['Улитка днём ползёт на 3 метра вверх, а ночью сползает на 2. За сколько дней она выберется из колодца глубиной 5 метров?', ['3 дня', '3', 'три дня'], 'В день, когда она достигнет края, вниз уже не сползёт.'],
    ['Чему равно произведение всех цифр на цифровой клавиатуре телефона?', '0', 'Среди цифр есть ноль.'],
    ['Сложи половину числа 8 и число 4.', '8', 'Половина от восьми — четыре.'],
    ['Сколько раз можно вычесть 10 из 100?', '1', 'После первого раза ты вычитаешь уже из 90.'],
    ['Врач дал три таблетки и велел принимать по одной каждые полчаса. Через сколько времени будут приняты все три?', ['1 час', '60 минут', 'один час'], 'Первая таблетка принимается сразу.'],
    ['Ты в тёмной комнате. Есть свеча, лампа и одна спичка. Что зажжёшь первым?', 'спичку', 'Без неё ничего не загорится.'],
    ['Продолжи ряд: 1, 4, 9, 16, …', '25', 'Это квадраты последовательных чисел.'],
    ['Продолжи ряд: 1, 3, 6, 10, 15, …', '21', 'Каждый раз прибавляется число на единицу больше предыдущего.'],
    ['Продолжи ряд: 3, 6, 12, 24, …', '48', 'Удваивай каждое число.'],
    ['Как записать римское число 9, добавив одну черту к X и ничего не стирая?', ['ix', '9', 'i перед x'], 'Поставь I перед X.'],
    ['Сколько рёбер у обычного куба?', '12', 'У куба по четыре ребра на каждом из трёх направлений.'],
    ['Как называется фигура с четырьмя равными сторонами и четырьмя прямыми углами?', 'квадрат', 'У неё все стороны одинаковой длины.'],
    ['Сколько нулей в числе 1000?', '3', 'Посчитай знаки после единицы.'],
    ['Если сегодня понедельник, какой день недели будет через 100 дней?', 'среда', '100 дней — это 14 полных недель и ещё 2 дня.'],
    ['Что больше: 2 в пятой степени или 5 в квадрате?', ['32', '2 в пятой степени', 'две в пятой степени'], 'Посчитай обе степени.'],
    ['Число и его половина вместе дают 18. Какое это число?', '12', 'Полторы такие величины составляют 18.'],
    ['Задуманное число удвоили, а потом прибавили 7. Получилось 19. Какое число задумали?', '6', 'Сначала вычти 7, затем раздели на 2.'],
    ['Сколько штук в дюжине дюжин?', '144', 'В одной дюжине 12 штук.'],
    ['Сколько получится, если к 9 прибавить 9, а затем прибавить ещё 9?', '27', 'Здесь нет подвоха. Пока.'],
    ['Сколько градусов в развёрнутом угле?', ['180', '180 градусов'], 'Он выглядит как прямая линия.'],
    ['Четыре принтера печатают четыре плаката за четыре минуты. За сколько минут восемь принтеров напечатают восемь плакатов?', ['4 минуты', '4', 'четыре минуты'], 'Каждый принтер печатает с постоянной скоростью.'],
    ['Сколько букв в слове «слово»?', '5', 'Просто пересчитай.'],
    ['Какое число находится ровно посередине между 10 и 20?', '15', 'Найди среднее двух чисел.'],
    ['Сколько будет: 100 разделить пополам, а затем прибавить 10?', ['60', 'шестьдесят'], 'Разделить пополам — значит разделить на 2.'],
    ['У квадратного стола отпилили один угол прямым срезом. Сколько углов стало у стола?', '5', 'Срез убирает один угол, но создаёт два новых.']
];

const choiceBank = [
    ['Какое слово всегда написано неправильно?', ['Неправильно', 'Правильно', 'Ошибочно'], 'Неправильно', 'Ответ спрятан в формулировке.'],
    ['Что можно увидеть с закрытыми глазами?', ['Сон', 'Темноту', 'Свет'], 'Сон', 'Это происходит, когда ты спишь.'],
    ['На какой вопрос нельзя честно ответить «да»?', ['Ты сейчас спишь?', 'Ты меня слышишь?', 'Тебе нравится чай?'], 'Ты сейчас спишь?', 'Если ты ответил, значит, уже не спишь.'],
    ['Что становится больше, если его перевернуть вверх ногами?', ['Число 6', 'Число 8', 'Число 3'], 'Число 6', 'Переверни цифру.'],
    ['У чего есть ключи, но нет замков, и есть пробел, но нет комнаты?', ['Клавиатура', 'Карта', 'Пианино'], 'Клавиатура', 'На этом набирают текст.'],
    ['Что идёт вверх и вниз, но никуда не перемещается?', ['Лестница', 'Лифт', 'Температура'], 'Лестница', 'Она стоит на месте.'],
    ['Какой месяц короче всех по написанию?', ['Май', 'Февраль', 'Июнь'], 'Май', 'У него меньше всего букв в названии.'],
    ['Что можно сломать, даже ни разу не коснувшись?', ['Обещание', 'Стакан', 'Карандаш'], 'Обещание', 'Оно существует, пока ты его держишь.'],
    ['Что имеет одно око, но ничего не видит?', ['Игла', 'Ураган', 'Картофелина'], 'Игла', 'В него продевают нитку.'],
    ['Что имеет много зубов, но не ест?', ['Расчёска', 'Облако', 'Стул'], 'Расчёска', 'Ею приводят волосы в порядок.'],
    ['Что можно держать в правой руке, но нельзя в левой?', ['Левый локоть', 'Правую ладонь', 'Левое ухо'], 'Левый локоть', 'Попробуй физически.'],
    ['Если ты обогнал бегуна, который был вторым, каким ты стал?', ['Вторым', 'Первым', 'Третьим'], 'Вторым', 'Ты занял его место.'],
    ['Сколько животных Моисей взял в ковчег?', ['Ни одного', 'По паре', 'Два'], 'Ни одного', 'Ковчегом командовал не Моисей.'],
    ['Что можно наполнить, ничего туда не кладя?', ['Комнату светом', 'Коробку воздухом', 'Стакан водой'], 'Комнату светом', 'Включи лампу.'],
    ['Что всегда впереди, но его невозможно увидеть?', ['Будущее', 'Нос', 'Горизонт'], 'Будущее', 'Оно ещё не наступило.'],
    ['У чего есть лицо и две руки, но нет ног?', ['Часы', 'Кукла', 'Манекен'], 'Часы', 'Посмотри на циферблат.'],
    ['Что нельзя съесть на завтрак?', ['Обед и ужин', 'Кашу', 'Бутерброд'], 'Обед и ужин', 'Внимательно прочитай, о каком приёме пищи спрашивают.'],
    ['Какое колесо не крутится, когда машина поворачивает направо?', ['Запасное', 'Переднее левое', 'Заднее правое'], 'Запасное', 'Оно обычно лежит в багажнике.'],
    ['Что имеет множество колец, но ни одного пальца?', ['Дерево', 'Телефон', 'Ключи'], 'Дерево', 'Кольца можно увидеть, если распилить ствол.'],
    ['Что можно поймать, но нельзя бросить?', ['Простуду', 'Мяч', 'Бумеранг'], 'Простуду', 'Надеемся, что не сегодня.']
];

const orderBank = [
    ['Расставь числа по возрастанию.', ['8', '2', '5'], ['2', '5', '8'], 'Начни с самого маленького.'],
    ['Собери слово из букв: К, А, Р, П.', ['Р', 'А', 'П', 'К'], ['П', 'А', 'Р', 'К'], 'Это место с дорожками, скамейками и деревьями.'],
    ['Расположи числа от меньшего к большему.', ['12', '3', '21', '9'], ['3', '9', '12', '21'], 'Сравни сначала десятки.'],
    ['Поставь дни недели в календарном порядке, начиная с понедельника.', ['Среда', 'Понедельник', 'Вторник'], ['Понедельник', 'Вторник', 'Среда'], 'Начало недели — понедельник.'],
    ['Собери слово, в котором живёт пчела: Й, Е, Л, У.', ['Й', 'Е', 'Л', 'У'], ['У', 'Л', 'Е', 'Й'], 'Это домик для пчёл.'],
    ['Расположи дроби от меньшей к большей.', ['3/4', '1/4', '1/2'], ['1/4', '1/2', '3/4'], 'Здесь у всех дробей одинаковый знаменатель.'],
    ['Расставь числа от самого большого к самому маленькому.', ['17', '71', '7'], ['71', '17', '7'], 'Сначала сравни количество десятков.'],
    ['Собери слово из букв: Ь, Л, О, С.', ['С', 'Ь', 'О', 'Л'], ['Л', 'О', 'С', 'Ь'], 'Это крупное лесное животное с рогами.'],
    ['Расположи времена суток от раннего к позднему.', ['Ночь', 'Утро', 'Вечер'], ['Утро', 'Вечер', 'Ночь'], 'Сначала просыпаются, потом засыпают.'],
    ['Расставь числа по возрастанию.', ['0', '-2', '4', '-5'], ['-5', '-2', '0', '4'], 'Отрицательное число меньше нуля.']
];

const captchaBank = [
    ['Выбери только светофоры. Не ведись на цвет.', ['🚦 светофор', '🔴 красный круг', '🚥 светофор', '🍅 помидор'], ['🚦 светофор', '🚥 светофор'], 'Красный цвет ещё не делает предмет светофором.'],
    ['Отметь все фрукты. Один вариант притворяется.', ['🍎 яблоко', '🥕 морковь', '🍐 груша', '🍅 помидор'], ['🍎 яблоко', '🍐 груша'], 'В ботанике помидор — фрукт, но здесь ищем то, что обычно кладут во фруктовую корзину.'],
    ['Выбери только то, что умеет летать само.', ['🦋 бабочка', '🪁 воздушный змей', '🐦 птица', '✈️ самолёт'], ['🦋 бабочка', '🐦 птица'], 'Змей и самолёт летают не сами по себе.'],
    ['Отметь предметы, которые показывают время.', ['⌚ часы', '⏳ песочные часы', '📸 фотоаппарат', '🧭 компас'], ['⌚ часы', '⏳ песочные часы'], 'Ориентироваться в пространстве — не то же самое, что узнавать время.'],
    ['Выбери всё, что является геометрической фигурой.', ['🔺 треугольник', '⚽ мяч', '⬜ квадрат', '🎲 кубик'], ['🔺 треугольник', '⬜ квадрат'], 'Ищи плоские фигуры, не объёмные предметы.'],
    ['Отметь только музыкальные инструменты.', ['🎸 гитара', '🎻 скрипка', '🎼 ноты', '📻 радио'], ['🎸 гитара', '🎻 скрипка'], 'Ноты — это запись музыки, а радио — устройство для её передачи.'],
    ['Выбери все предметы, которые можно использовать для письма.', ['✏️ карандаш', '🖊️ ручка', '📏 линейка', '🖍️ мелок'], ['✏️ карандаш', '🖊️ ручка', '🖍️ мелок'], 'Линейка помогает чертить, но не писать.'],
    ['Отметь только планеты Солнечной системы.', ['🌍 Земля', '🌙 Луна', '🔴 Марс', '☀️ Солнце'], ['🌍 Земля', '🔴 Марс'], 'Луна вращается вокруг планеты, а Солнце — звезда.'],
    ['Выбери то, что можно открыть ключом.', ['🔒 замок', '📖 книга', '🚪 запертая дверь', '🥫 консервная банка'], ['🔒 замок', '🚪 запертая дверь'], 'Банку открывают консервным ножом, а книга уже открыта.'],
    ['Капча: выбери карточки, где написано слово «кот». Не нажимай на кошек.', ['🐈 кот', 'кот', '🐕 пёс', 'КОТ'], ['кот', 'КОТ'], 'Пиксельный кот выглядит убедительно, но условие про надпись.']
];

const tapBank = [
    ['Найди единственное число, которое не делится на два без остатка.', ['8', '14', '11', '20'], '11', 'Нечётное число здесь только одно.'],
    ['Нажми на самый маленький угол.', ['45°', '90°', '30°', '60°'], '30°', 'Сравни величины углов.'],
    ['Найди слово, которое читается одинаково слева направо и справа налево.', ['стол', 'шалаш', 'лампа', 'окно'], 'шалаш', 'Проверь слово в обратном направлении.'],
    ['Нажми на результат, который не равен остальным.', ['3 × 4', '20 − 8', '2 × 6', '18 ÷ 2'], '18 ÷ 2', 'Три выражения дают одинаковое число.'],
    ['Найди фигуру с самым большим количеством сторон.', ['⬠ пятиугольник', '△ треугольник', '▱ четырёхугольник', '⬡ шестиугольник'], '⬡ шестиугольник', 'Сосчитай стороны каждой фигуры.'],
    ['Нажми на единственное слово без буквы «а».', ['лампа', 'снег', 'карта', 'сахар'], 'снег', 'Прочитай варианты по буквам.'],
    ['Найди число, которое меньше нуля.', ['4', '−2', '0', '1'], '−2', 'Ищи знак минус перед числом.'],
    ['Нажми на предмет, у которого нет углов.', ['мяч', 'книга', 'коробка', 'стол'], 'мяч', 'Форма без углов — круглая.'],
    ['Найди лишнее: три варианта — единицы длины, один — нет.', ['метр', 'литр', 'сантиметр', 'километр'], 'литр', 'Этим измеряют объём, а не длину.']
];

const puzzles = [];
textBank.forEach(([prompt, answer, hint], index) => puzzles.push({
    id: index + 1, type: 'text', prompt, answers: Array.isArray(answer) ? answer : [answer], hint
}));
choiceBank.forEach(([prompt, options, answer, hint], index) => puzzles.push({
    id: puzzles.length + 1, type: 'choice', prompt, options, answer, hint
}));
orderBank.forEach(([prompt, tiles, answer, hint], index) => puzzles.push({
    id: puzzles.length + 1, type: 'order', prompt, tiles, answer, hint
}));
captchaBank.forEach(([prompt, tiles, answer, hint], index) => puzzles.push({
    id: puzzles.length + 1, type: 'captcha', prompt, tiles, answer, hint
}));
tapBank.forEach(([prompt, options, answer, hint], index) => puzzles.push({
    id: puzzles.length + 1, type: 'tap', prompt, options, answer, hint
}));
puzzles.push({
    id: puzzles.length + 1,
    type: 'text',
    prompt: 'В названии сайта onehundredzeros спрятано число: «единица и сто нулей». Как называется это число?',
    answers: ['гугол', 'googol'],
    hint: 'Это не просто сто. Запиши единицу, а после неё — ровно сто нулей.'
});

const gameCard = document.querySelector('#game-card');
const progressCount = document.querySelector('#progress-count');
const progressCaption = document.querySelector('#progress-caption');
const progressBar = document.querySelector('#progress-bar');
const progressOrbit = document.querySelector('#progress-orbit');
const typeLabels = {
    text: 'ОТВЕТ ВРУЧНУЮ',
    choice: 'ВЫБЕРИ ОТВЕТ',
    order: 'СОБЕРИ ПО ПОРЯДКУ',
    captcha: 'КАПЧА С ПОДВОХОМ',
    tap: 'НАЖМИ НА ОТВЕТ'
};
const storageKeys = { solved: 'onehundredzeros-solved', last: 'onehundredzeros-last' };
let solvedIds = readSolvedIds();
let currentPuzzle;
let selectedChoice = null;
let selectedOrder = [];
let selectedCaptcha = new Set();
let textValue = '';
let hintVisible = false;
let feedback = null;

function readSolvedIds() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKeys.solved) || '[]');
        return new Set(Array.isArray(saved) ? saved : []);
    } catch (error) {
        return new Set();
    }
}

function saveSolvedIds() {
    try {
        localStorage.setItem(storageKeys.solved, JSON.stringify([...solvedIds]));
    } catch (error) {
        // Игра продолжает работать, даже если хранилище браузера недоступно.
    }
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
}

function normalizeAnswer(value) {
    return String(value).toLocaleLowerCase('ru-RU').replace(/ё/g, 'е')
        .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}

function updateProgress() {
    const count = Math.min(solvedIds.size, puzzles.length);
    const percent = count;
    progressCount.textContent = String(count).padStart(2, '0');
    progressBar.style.width = `${percent}%`;
    progressOrbit.style.setProperty('--progress', `${percent * 3.6}deg`);
    progressCaption.textContent = count === puzzles.length
        ? 'Все сто. Теперь можешь официально смотреть на мир иначе.'
        : count === 0 ? 'Каждая разгаданная — ещё один ноль из головы.'
            : `Уже разгадано ${count} ${count === 1 ? 'задача' : count < 5 ? 'задачи' : 'задач'}. Так держать.`;
}

function chooseRandomPuzzle() {
    if (solvedIds.size >= puzzles.length) {
        solvedIds.clear();
        saveSolvedIds();
    }
    const available = puzzles.filter(puzzle => !solvedIds.has(puzzle.id));
    let candidates = available;
    try {
        const lastId = Number(sessionStorage.getItem(storageKeys.last));
        const withoutLast = available.filter(puzzle => puzzle.id !== lastId);
        if (withoutLast.length) candidates = withoutLast;
    } catch (error) {
        // Случайный выбор работает и без sessionStorage.
    }
    currentPuzzle = candidates[Math.floor(Math.random() * candidates.length)];
    try {
        sessionStorage.setItem(storageKeys.last, String(currentPuzzle.id));
    } catch (error) {
        // Ничего сохранять не нужно для самой игры.
    }
    selectedChoice = null;
    selectedOrder = [];
    selectedCaptcha = new Set();
    textValue = '';
    hintVisible = false;
    feedback = null;
    updateProgress();
    renderPuzzle();
}

function renderPuzzle() {
    const puzzle = currentPuzzle;
    const index = String(puzzle.id).padStart(3, '0');
    let controls = '';

    if (puzzle.type === 'text') {
        controls = `<label class="answer-label" for="answer-input">ТВОЙ ОТВЕТ</label>
            <div class="text-answer-row"><input id="answer-input" name="answer" type="text" autocomplete="off" autocapitalize="none" placeholder="Напиши, что думаешь…" value="${escapeHtml(textValue)}" ${feedback && feedback.correct ? 'disabled' : ''}>
            <button class="submit-button" type="submit" ${feedback && feedback.correct ? 'disabled' : ''}>Проверить <span aria-hidden="true">↗</span></button></div>`;
    } else if (puzzle.type === 'choice' || puzzle.type === 'tap') {
        const options = puzzle.type === 'choice' ? puzzle.options : puzzle.options;
        controls = `<div class="option-list">${options.map((option, optionIndex) => {
            const active = selectedChoice === option;
            return `<button type="button" class="option-button${active ? ' is-selected' : ''}" data-option="${optionIndex}" aria-pressed="${active}" ${feedback && feedback.correct ? 'disabled' : ''}><span class="option-marker">${puzzle.type === 'tap' ? '↗' : String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(option)}</span><span class="option-check" aria-hidden="true">${active ? '✓' : ''}</span></button>`;
        }).join('')}</div><button class="submit-button" type="submit" ${selectedChoice === null || feedback && feedback.correct ? 'disabled' : ''}>Проверить <span aria-hidden="true">↗</span></button>`;
    } else if (puzzle.type === 'order') {
        controls = `<p class="interaction-label">НАЖИМАЙ ПО ОЧЕРЕДИ</p><div class="sequence-strip" aria-label="Выбранная последовательность">${selectedOrder.length ? selectedOrder.map(item => `<span>${escapeHtml(item)}</span>`).join('') : '<span class="sequence-placeholder">Твоя последовательность появится здесь</span>'}</div>
            <div class="tile-list">${puzzle.tiles.map((tile, tileIndex) => {
                const active = selectedOrder.includes(tile);
                return `<button type="button" class="tile-button${active ? ' is-used' : ''}" data-tile="${tileIndex}" ${active || feedback && feedback.correct ? 'disabled' : ''}>${escapeHtml(tile)}</button>`;
            }).join('')}</div><div class="interaction-actions"><button class="text-button" type="button" id="undo-order" ${selectedOrder.length ? '' : 'disabled'}>↶ Отменить последний</button><button class="submit-button" type="submit" ${selectedOrder.length !== puzzle.answer.length || feedback && feedback.correct ? 'disabled' : ''}>Проверить <span aria-hidden="true">↗</span></button></div>`;
    } else {
        controls = `<p class="interaction-label">ОТМЕТЬ ВСЁ ПОДХОДЯЩЕЕ</p><div class="captcha-grid">${puzzle.tiles.map((tile, tileIndex) => {
            const active = selectedCaptcha.has(tile);
            return `<button type="button" class="captcha-tile${active ? ' is-selected' : ''}" data-captcha="${tileIndex}" aria-pressed="${active}" ${feedback && feedback.correct ? 'disabled' : ''}><span class="captcha-check" aria-hidden="true">${active ? '✓' : ''}</span>${escapeHtml(tile)}</button>`;
        }).join('')}</div><button class="submit-button" type="submit" ${selectedCaptcha.size === 0 || feedback && feedback.correct ? 'disabled' : ''}>Проверить выбор <span aria-hidden="true">↗</span></button>`;
    }

    const feedbackMarkup = feedback ? `<div class="feedback-message ${feedback.correct ? 'is-correct' : 'is-wrong'}" role="status"><span aria-hidden="true">${feedback.correct ? '✳' : '↻'}</span><p>${escapeHtml(feedback.message)}</p></div>` : '';
    const hintMarkup = hintVisible ? `<p class="hint-copy"><span>МАЛЕНЬКАЯ ПОДСКАЗКА</span>${escapeHtml(puzzle.hint)}</p>` : '';

    gameCard.innerHTML = `<div class="card-topline"><span class="puzzle-number"><span class="number-dot"></span> ГОЛОВОЛОМКА <b>№ ${index}</b></span><span class="puzzle-type">${typeLabels[puzzle.type]}</span></div>
        <div class="question-wrap"><span class="question-mark" aria-hidden="true">?</span><h2>${escapeHtml(puzzle.prompt)}</h2></div>
        <form class="answer-form" id="answer-form">${controls}</form>
        ${feedbackMarkup}${hintMarkup}
        <div class="card-bottomline"><button class="hint-button" id="hint-button" type="button" aria-expanded="${hintVisible}">${hintVisible ? 'Спрятать подсказку' : 'Нужен намёк?'} <span aria-hidden="true">${hintVisible ? '−' : '+'}</span></button><button class="skip-button" id="next-puzzle" type="button">Другая задача <span aria-hidden="true">↗</span></button></div>`;

    const form = document.querySelector('#answer-form');
    form.addEventListener('submit', checkAnswer);
    const input = document.querySelector('#answer-input');
    if (input) input.addEventListener('input', event => { textValue = event.target.value; });
    document.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => {
        selectedChoice = currentPuzzle.options[Number(button.dataset.option)];
        feedback = null;
        renderPuzzle();
    }));
    document.querySelectorAll('[data-tile]').forEach(button => button.addEventListener('click', () => {
        selectedOrder.push(currentPuzzle.tiles[Number(button.dataset.tile)]);
        feedback = null;
        renderPuzzle();
    }));
    document.querySelector('#undo-order')?.addEventListener('click', () => {
        selectedOrder.pop();
        feedback = null;
        renderPuzzle();
    });
    document.querySelectorAll('[data-captcha]').forEach(button => button.addEventListener('click', () => {
        const tile = currentPuzzle.tiles[Number(button.dataset.captcha)];
        if (selectedCaptcha.has(tile)) selectedCaptcha.delete(tile);
        else selectedCaptcha.add(tile);
        feedback = null;
        renderPuzzle();
    }));
    document.querySelector('#hint-button').addEventListener('click', () => {
        hintVisible = !hintVisible;
        renderPuzzle();
    });
    document.querySelector('#next-puzzle').addEventListener('click', chooseRandomPuzzle);
    input?.focus({ preventScroll: true });
}

function checkAnswer(event) {
    event.preventDefault();
    let isCorrect = false;

    if (currentPuzzle.type === 'text') {
        isCorrect = currentPuzzle.answers.some(answer => normalizeAnswer(answer) === normalizeAnswer(textValue));
    } else if (currentPuzzle.type === 'choice' || currentPuzzle.type === 'tap') {
        isCorrect = selectedChoice === currentPuzzle.answer;
    } else if (currentPuzzle.type === 'order') {
        isCorrect = selectedOrder.length === currentPuzzle.answer.length && selectedOrder.every((item, index) => item === currentPuzzle.answer[index]);
    } else {
        const expected = new Set(currentPuzzle.answer);
        isCorrect = selectedCaptcha.size === expected.size && [...expected].every(item => selectedCaptcha.has(item));
    }

    if (isCorrect) {
        solvedIds.add(currentPuzzle.id);
        saveSolvedIds();
        feedback = { correct: true, message: 'Именно так. Хорошо замечено!' };
        updateProgress();
    } else {
        feedback = { correct: false, message: 'Пока нет. Перечитай условие — возможно, оно хитрее, чем кажется.' };
    }
    renderPuzzle();
}

if (puzzles.length === 100) {
    chooseRandomPuzzle();
} else {
    gameCard.innerHTML = '<p>Не удалось загрузить головоломки. Обнови страницу.</p>';
}
