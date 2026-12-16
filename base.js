    const levels = [
        { number: 1, phase: 'STERILE MINIMALISM', title: 'Начнём с простого.', copy: 'Продолжи последовательность. Ответь сам — интерфейс пока не будет тебе мешать.', hint: 'Каждое число после первых двух получается сложением двух предыдущих. Белая единица в левом верхнем углу листа — первый фрагмент ключа.', type: 'text' },
        { number: 25, phase: 'PHYSICS & CRACKS', title: 'У страницы появился вес.', copy: 'Заполни разрыв между числами. Перетащи верный груз в пустую ячейку — или нажми сначала на груз, потом на ячейку.', hint: 'Между 24 и 26 пропущено одно целое число. Внизу слева спрятан ноль — второй фрагмент ключа.', type: 'physics' },
        { number: 50, phase: 'FOURTH WALL', title: 'Я знаю, что ты здесь.', copy: 'На часах твоё местное время. А фраза ниже спрятана почти на виду: выдели её мышью или пальцем — или сфокусируй клавишей Tab и нажми Enter.', hint: 'Выделение фразы — ответ. Цифра в заголовке вкладки тоже часть ключа.', type: 'paranoia' },
        { number: 75, phase: 'GLITCH / SYSTEM CRASH', title: 'КРИТИЧЕСКАЯ ОШИБКА', copy: 'СИСТЕМА НЕ ОТВЕЧАЕТ. Прочитай дамп памяти и введи команду, которая вернёт управление.', hint: 'В дампе есть переменная BOOT_SEQUENCE. Её значение — нужная команда. 3 фрагмент ключа спрятан в исходном коде страницы:)) (Ctrl+U).', type: 'terminal' },
        { number: 100, phase: 'SINGULARITY', title: 'Найди то, чего почти нет.', copy: 'Перемещай фонарь по пустоте. Нажми на единственную светящуюся точку у верхнего правого края.', hint: 'Перемещай указатель или палец по темноте, чтобы вести фонарь. Цифра в правом нижнем углу вспыхивает, если подвести указатель к краю экрана.', type: 'singularity' }
    ];
    const card = document.querySelector('#level-card');
    const progressFill = document.querySelector('#progress-fill');
    const progressTrack = document.querySelector('#progress-track');
    const progressLabel = document.querySelector('#progress-label');
    const progressCaption = document.querySelector('#progress-caption');
    const solved = new Set(readStored('onehundredzeros-demo-solved', []).filter(number => levels.some(level => level.number === number)));
    // Level 0 is an in-run ending; a completed route starts over on the next visit.
    if (solved.size === levels.length) {
        solved.clear();
        persist();
    }
    const stageNames = ['НАЧАЛО', 'ТРЕЩИНЫ', 'НАБЛЮДЕНИЕ', 'СБОЙ', 'СИНГУЛЯРНОСТЬ'];
    const firstUnsolvedIndex = levels.findIndex(level => !solved.has(level.number));
    let currentIndex = firstUnsolvedIndex === -1 ? levels.length - 1 : firstUnsolvedIndex;
    let hintOpen = false;
    let dumpOpen = false;
    let selectedWeight = null;
    let levelCompleted = false;
    let advanceTimer = null;
    let edgeClueTimer = null;

    function readStored(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return Array.isArray(value) ? value : fallback;
        } catch (error) {
            return fallback;
        }
    }

    function persist() {
        try {
            localStorage.setItem('onehundredzeros-demo-solved', JSON.stringify([...solved]));
        } catch (error) {
            // Сохранение прогресса не требуется для самой игры.
        }
    }

    function updateClock() {
        const clock = document.querySelector('#clock-chip');
        if (clock) clock.textContent = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(new Date());
    }

    function updateProgress() {
        const stage = levels[currentIndex];
        progressLabel.textContent = `${String(stage.number).padStart(2, '0')} / 100`;
        progressFill.style.width = `${Math.round(solved.size / levels.length * 100)}%`;
        progressTrack.setAttribute('aria-valuenow', String(solved.size));
        progressTrack.setAttribute('aria-valuetext', `${solved.size} из ${levels.length} этапов пройдено`);
        progressCaption.textContent = solved.size === levels.length ? 'МАРШРУТ ЗАВЕРШЁН' : stageNames[currentIndex];
    }

    function renderLevel(index, focusControl = false) {
        clearTimeout(advanceTimer);
        clearTimeout(edgeClueTimer);
        document.querySelector('#edge-clue').hidden = true;
        currentIndex = Math.max(0, Math.min(levels.length - 1, index));
        hintOpen = false;
        dumpOpen = false;
        selectedWeight = null;
        levelCompleted = false;
        const level = levels[currentIndex];
        document.body.dataset.stage = String(level.number);
        document.title = `onehundredzeros — уровень ${String(level.number).padStart(2, '0')}${level.number === 50 ? ' · 0' : ''}`;
        const note = document.querySelector('#header-note');
        note.textContent = currentIndex < 2 ? 'ВСЁ РАБОТАЕТ КАК НАДО' : currentIndex === 2 ? 'ВИДИМОСТЬ: НАБЛЮДЕНИЕ' : currentIndex === 3 ? 'ИСКЛЮЧЕНИЕ НЕ ПЕРЕХВАЧЕНО' : 'NO SIGNAL';
        const mechanism = level.type === 'text'
            ? `${level.number === 1 ? '<p class="sequence-riddle">1 · 1 · 2 · 3 · 5 · ?</p>' : ''}<form class="answer-form" id="answer-form"><label class="visually-hidden" for="answer-input">Ответ</label><input class="answer-input" id="answer-input" type="text" autocomplete="off" placeholder="Твой ответ" aria-label="Твой ответ"><button class="action-button" type="submit">ПРОВЕРИТЬ <span aria-hidden="true">↗</span></button></form>`
            : level.type === 'physics'
                ? `<div class="number-track" aria-label="24, пропуск, 26"><span>24</span><button class="drop-slot" id="drop-slot" type="button" aria-label="Положить число в пропуск">?</button><span>26</span></div><div class="weight-list" aria-label="Выбери число"><button class="weight-token" type="button" draggable="true" aria-pressed="false" data-weight="12">12</button><button class="weight-token" type="button" draggable="true" aria-pressed="false" data-weight="25">25</button><button class="weight-token" type="button" draggable="true" aria-pressed="false" data-weight="0">0</button><button class="weight-token" type="button" draggable="true" aria-pressed="false" data-weight="42">42</button></div>`
                : level.type === 'paranoia'
                    ? `<div class="selection-zone" id="selection-zone">Здесь нет никакого сообщения. Просто кусок интерфейса. <span class="selection-secret" tabindex="0" role="button" aria-label="Подтвердить, что ты здесь">я знаю, что ты здесь</span> — теперь выдели это.</div>`
                    : level.type === 'terminal'
                        ? `<div class="terminal-window"><div class="terminal-bar"><span>RECOVERY CONSOLE</span><span>■ □ ×</span></div><div class="terminal-output"><span class="fault">FATAL: интерфейс потерял контроль.</span><span class="dump" id="dump-text">${dumpOpen ? 'MEMORY DUMP // BOOT_SEQUENCE=RESTART // END' : 'MEMORY DUMP // [ДАННЫЕ СВЁРНУТЫ]'}</span></div></div><form class="terminal-controls" id="answer-form"><label class="visually-hidden" for="answer-input">Команда восстановления</label><input class="answer-input" id="answer-input" type="text" autocomplete="off" placeholder="команда восстановления" aria-label="Команда восстановления"><button class="dump-button" id="dump-button" type="button">${dumpOpen ? 'ДАМП ОТКРЫТ' : 'ЧИТАТЬ ДАМП'}</button><button class="action-button" type="submit">↵</button></form>`
                        : `<div class="singularity-space" id="singularity-space" aria-label="Тёмное пространство; светящаяся точка находится у верхнего правого края"></div>`;
        card.innerHTML = `
            <div class="stage-meta"><span>УРОВЕНЬ ${String(level.number).padStart(2, '0')}</span><span class="stage-name">${level.phase}</span></div>
            <h1 class="stage-title">${level.title}</h1>
            <p class="stage-copy">${level.copy}</p>
            <div class="mechanic">${mechanism}</div>
            <p class="feedback" id="feedback" role="status" aria-live="polite"></p>
            <div class="stage-foot"><button class="hint-button" id="hint-button" type="button" aria-expanded="false">${currentIndex === 2 ? 'О ЧЁМ ЭТО?' : 'НУЖЕН НАМЁК?'}</button><span>${currentIndex === 4 ? 'СМОТРИ ТУДА, ГДЕ ТЕМНЕЕ' : 'НЕ ВСЁ ЯВЛЯЕТСЯ ТЕМ, ЧЕМ КАЖЕТСЯ'}</span></div>
            <p class="hint-copy" id="hint-copy" hidden>${level.hint}</p>`;
        updateProgress();
        bindMechanic(level);
        updateClock();
        if (focusControl) {
            const selectors = {
                text: '#answer-input',
                physics: '.weight-token',
                paranoia: '.selection-secret',
                terminal: '#answer-input',
                singularity: '.singularity-core'
            };
            card.querySelector(selectors[level.type]).focus({ preventScroll: true });
        } else if (level.type === 'text' && level.number !== 1) {
            document.querySelector('#answer-input').focus({ preventScroll: true });
        }
    }

    function feedback(message, correct = false) {
        const messageNode = document.querySelector('#feedback');
        if (!messageNode) return;
        messageNode.textContent = message;
        messageNode.className = `feedback ${correct ? 'is-right' : 'is-wrong'}`;
    }

    function completeLevel() {
        if (levelCompleted) return;
        levelCompleted = true;
        solved.add(levels[currentIndex].number);
        persist();
        updateProgress();
        feedback('Принято. Не закрывай глаза.', true);
        const inputs = card.querySelectorAll('input, button');
        inputs.forEach(control => { control.disabled = true; });
        advanceTimer = setTimeout(() => {
            if (currentIndex < levels.length - 1) {
                renderLevel(currentIndex + 1, true);
            } else {
                showLevelZero(true);
            }
        }, 1250);
    }

    function checkTextAnswer(event) {
        event.preventDefault();
        const input = document.querySelector('#answer-input');
        const answer = input.value.toLocaleLowerCase('ru-RU').replace(/\s+/g, ' ').trim();
        if ((currentIndex === 0 && ['8', 'восемь'].includes(answer)) || (currentIndex === 3 && ['restart', 'перезапуск'].includes(answer))) {
            completeLevel();
        } else {
            feedback('Нет. Попробуй прочитать условие не как текст, а как часть механики.');
        }
    }

    function dropWeight(value) {
        if (value === '25') {
            document.querySelector('#drop-slot').textContent = value;
            completeLevel();
        } else {
            feedback('Слишком лёгкий ответ. Или слишком тяжёлый.');
        }
    }

    function bindMechanic(level) {
        if (level.type === 'text' || level.type === 'terminal') {
            document.querySelector('#answer-form').addEventListener('submit', checkTextAnswer);
            if (level.type === 'terminal') {
                document.querySelector('#dump-button').addEventListener('click', () => {
                    dumpOpen = true;
                    document.querySelector('#dump-text').textContent = 'MEMORY DUMP // BOOT_SEQUENCE=RESTART // END';
                    document.querySelector('#dump-button').textContent = 'ДАМП ОТКРЫТ';
                });
            }
        }
        if (level.type === 'physics') {
            const slot = document.querySelector('#drop-slot');
            document.querySelectorAll('.weight-token').forEach(token => {
                token.addEventListener('pointerenter', event => {
                    if (event.pointerType === 'touch') return;
                    if (token.dataset.weight === '25' || token.dataset.escaped === 'true') return;
                    token.dataset.escaped = 'true';
                    const rect = token.getBoundingClientRect();
                    const dx = event.clientX < rect.left + rect.width / 2 ? 32 : -32;
                    const dy = event.clientY < rect.top + rect.height / 2 ? 18 : -18;
                    token.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx > 0 ? 8 : -8}deg)`;
                    token.style.pointerEvents = 'none';
                    setTimeout(() => {
                        token.style.transform = '';
                        token.style.pointerEvents = '';
                    }, 600);
                });
                token.addEventListener('click', () => {
                    selectedWeight = token.dataset.weight;
                    document.querySelectorAll('.weight-token').forEach(item => {
                        const picked = item === token;
                        item.classList.toggle('is-picked', picked);
                        item.setAttribute('aria-pressed', String(picked));
                    });
                    feedback(`Груз ${selectedWeight} выбран. Теперь найди место, где он нужен.`);
                });
                token.addEventListener('dragstart', event => event.dataTransfer.setData('text/plain', token.dataset.weight));
            });
            slot.addEventListener('click', () => {
                if (selectedWeight !== null) dropWeight(selectedWeight);
                else feedback('Сначала выбери один из грузов.');
            });
            slot.addEventListener('dragover', event => { event.preventDefault(); slot.classList.add('is-over'); });
            slot.addEventListener('dragleave', () => slot.classList.remove('is-over'));
            slot.addEventListener('drop', event => {
                event.preventDefault();
                slot.classList.remove('is-over');
                dropWeight(event.dataTransfer.getData('text/plain'));
            });
        }
        if (level.type === 'paranoia') {
            const secret = document.querySelector('.selection-secret');
            secret.addEventListener('click', completeLevel);
            secret.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    completeLevel();
                }
            });
        }
        if (level.type === 'singularity') {
            const space = document.querySelector('#singularity-space');
            const starPoints = [[12, 19], [21, 73], [34, 41], [67, 24], [77, 78], [87, 49], [55, 87], [42, 13], [94, 16], [7, 59], [72, 12], [29, 89], [61, 58], [18, 35]];
            starPoints.forEach(([x, y], i) => {
                const star = document.createElement('span');
                star.className = 'singularity-star';
                star.style.left = `${x}%`;
                star.style.top = `${y}%`;
                star.style.animationDelay = `${i * -.19}s`;
                space.append(star);
            });
            const core = document.createElement('button');
            core.className = 'singularity-core';
            core.type = 'button';
            core.setAttribute('aria-label', 'Найти светящуюся точку у верхнего правого края');
            core.addEventListener('click', completeLevel);
            space.append(core);
        }
        document.querySelector('#hint-button').addEventListener('click', event => {
            hintOpen = !hintOpen;
            const hint = document.querySelector('#hint-copy');
            hint.hidden = !hintOpen;
            event.currentTarget.setAttribute('aria-expanded', String(hintOpen));
        });
    }

    function showLevelZero(focusControl = false) {
        clearTimeout(advanceTimer);
        document.body.dataset.stage = '0';
        document.title = 'onehundredzeros — root / 000';
        document.querySelector('#header-note').textContent = 'ПАМЯТЬ НЕ СТЁРТА';
        updateProgress();
        progressCaption.textContent = 'КЛЮЧ НЕ СОБРАН';
        card.innerHTML = `<div class="stage-meta"><span>УРОВЕНЬ 0 // MEMORY CORE</span><span class="stage-name">ROOT ACCESS / LOCKED</span></div>
            <h1 class="stage-title">Ты прошёл 100 нулей.<br>Теперь собери ключ, чтобы стать Единицей.</h1>
            <p class="stage-copy">По одному фрагменту спрятано на этапах 01, 25, 50, 75 и 100. Собери их по порядку и верни системе то, чего ей не хватает.</p>
            <div class="mechanic zero-terminal"><div class="zero-terminal-bar"><span>onehundredzeros://root</span><span>● ● ●</span></div>
                <div class="zero-output"><span class="system-line">[BOOT] 100/100 нулей пройдены.</span><br>[MEMORY] Пять фрагментов ключа ожидают сборки.<br><span id="zero-status">[AUTH] Введи восстановленный пароль.</span></div>
                <form class="zero-form" id="final-form"><label class="visually-hidden" for="final-key">Финальный пароль</label><span class="zero-prompt">root@zeros:~$</span><input class="answer-input" id="final-key" type="text" autocomplete="off" autocapitalize="none" placeholder="введи ключ" aria-label="Финальный пароль"><button class="action-button" type="submit">EXECUTE ↵</button></form>
            </div>
            <p class="feedback" id="zero-feedback" role="status" aria-live="polite"></p>
            <div class="memory-actions"><button class="memory-button" id="memory-toggle" type="button" aria-expanded="false">КАРТА ПАМЯТИ [${solved.size}]</button><span class="stage-copy">локальный архив / ${solved.size} записей</span></div>
            <nav class="memory-map" id="memory-map" aria-label="Карта пройденных уровней" hidden></nav>`;
        document.querySelector('#final-form').addEventListener('submit', event => {
            event.preventDefault();
            const key = document.querySelector('#final-key').value.toLocaleLowerCase('ru-RU').replace(/\s/g, '');
            if (key === '100x0') showVictory();
            else {
                document.querySelector('#zero-status').textContent = '[AUTH] Ключ не совпадает. Проверь порядок фрагментов.';
                const message = document.querySelector('#zero-feedback');
                message.textContent = 'Доступ отклонён. Память всё ещё доступна.';
                message.className = 'feedback is-wrong';
            }
        });
        const map = document.querySelector('#memory-map');
        map.innerHTML = levels.filter(level => solved.has(level.number)).map(level => {
            const index = levels.findIndex(item => item.number === level.number);
            return `<button type="button" data-memory-index="${index}" aria-label="Вернуться к пройденному уровню ${level.number}">УРОВЕНЬ ${level.number}</button>`;
        }).join('');
        map.querySelectorAll('[data-memory-index]').forEach(button => button.addEventListener('click', () => renderLevel(Number(button.dataset.memoryIndex), true)));
        document.querySelector('#memory-toggle').addEventListener('click', event => {
            map.hidden = !map.hidden;
            event.currentTarget.setAttribute('aria-expanded', String(!map.hidden));
            event.currentTarget.textContent = map.hidden ? `КАРТА ПАМЯТИ [${solved.size}]` : 'СВЕРНУТЬ КАРТУ';
        });
        if (focusControl) document.querySelector('#final-key').focus({ preventScroll: true });
    }

    function showVictory() {
        clearTimeout(advanceTimer);
        document.body.dataset.stage = 'victory';
        document.title = 'onehundredzeros — единица';
        document.querySelector('#header-note').textContent = 'ROOT ACCESS GRANTED';
        progressCaption.textContent = 'ЕДИНИЦА';
        card.innerHTML = '<div class="stage-meta"><span>AUTHENTICATION / SUCCESS</span><span class="stage-name">ACCESS GRANTED</span></div><h1 class="stage-title">Ноль больше не один.</h1><p class="stage-copy">Ключ собран. Ты нашёл единицу внутри ста нулей — и стал частью этой истории.</p><div class="victory-mark">[ 1 ]</div><p class="feedback is-right">onehundredzeros://session complete</p>';
        const heading = card.querySelector('.stage-title');
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }

    document.querySelector('#secret-trigger').addEventListener('click', event => {
        const panel = document.querySelector('#secret-panel');
        panel.hidden = !panel.hidden;
        event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
        if (!panel.hidden) document.querySelector('#secret-code').focus();
    });
    document.querySelector('#secret-form').addEventListener('submit', event => {
        event.preventDefault();
        const code = document.querySelector('#secret-code').value.toLocaleLowerCase('ru-RU').replace(/\s/g, '');
        const levelsNav = document.querySelector('#secret-levels');
        if (code !== '100x0') {
            document.querySelector('#secret-error').textContent = 'Дверь не узнаёт этот код.';
            levelsNav.hidden = true;
            return;
        }
        document.querySelector('#secret-error').textContent = 'Доступ открыт. Выбирай любой из пяти уровней.';
        levelsNav.innerHTML = levels.map((level, index) => `<button type="button" data-level-index="${index}" aria-label="Перейти к уровню ${level.number}">${String(level.number).padStart(2, '0')}</button>`).join('');
        levelsNav.hidden = false;
        levelsNav.querySelectorAll('[data-level-index]').forEach(button => button.addEventListener('click', () => {
            renderLevel(Number(button.dataset.levelIndex), true);
            document.querySelector('#secret-panel').hidden = true;
            document.querySelector('#secret-trigger').setAttribute('aria-expanded', 'false');
        }));
    });

    document.addEventListener('selectionchange', () => {
        if (levels[currentIndex].type !== 'paranoia' || levelCompleted) return;
        const selection = window.getSelection()?.toString().toLocaleLowerCase('ru-RU').replace(/ё/g, 'е') || '';
        if (selection.includes('я знаю, что ты здесь')) completeLevel();
    });
    document.addEventListener('visibilitychange', () => {
        if (document.body.dataset.stage === '50') {
            document.title = document.hidden ? 'Я всё ещё здесь. 0' : 'onehundredzeros — уровень 50 · Сюрприз! 0';
        }
    });
    window.addEventListener('blur', () => {
        if (document.body.dataset.stage === '50') document.title = 'Не уходи. 0';
    });
    window.addEventListener('focus', () => {
        if (document.body.dataset.stage === '50') document.title = 'onehundredzeros — уровень 50 · Сюрприз! 0';
    });
    window.addEventListener('pointermove', event => {
        if (document.body.dataset.stage === '50') {
            const cardRect = card.getBoundingClientRect();
            card.style.setProperty('--watch-x', `${event.clientX - cardRect.left}px`);
            card.style.setProperty('--watch-y', `${event.clientY - cardRect.top}px`);
            return;
        }
        if (document.body.dataset.stage !== '100') return;
        const cardRect = card.getBoundingClientRect();
        card.style.setProperty('--light-x', `${event.clientX - cardRect.left}px`);
        card.style.setProperty('--light-y', `${event.clientY - cardRect.top}px`);
        const nearEdge = event.clientX <= 28 || event.clientY <= 28 || event.clientX >= window.innerWidth - 28 || event.clientY >= window.innerHeight - 28;
        const clue = document.querySelector('#edge-clue');
        if (nearEdge && clue.hidden) {
            clue.hidden = false;
            edgeClueTimer = setTimeout(() => { clue.hidden = true; }, 2500);
        }
    }, { passive: true });

    renderLevel(currentIndex);
    setInterval(updateClock, 30000);