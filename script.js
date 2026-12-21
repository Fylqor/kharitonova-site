// НАСТРОЙКИ TELEGRAM БОТА (ВПИШИТЕ СВОИ ДАННЫЕ)
const BOT_TOKEN = '9119723407:AAHV_xGH4lNM9ZOKbbHp1g3qG6qk9NCihrU';
const CHAT_ID = '6892959498';
const FALLBACK_TG_USERNAME = 'Xanxan13'; // Ник в Telegram без @ (если бот ещё не настроен)

// БАЗА ИЗ 38 ОТЗЫВОВ КЛИЕНТОВ
const reviewsData = [
    { name: "Елена и Дмитрий К.", city: "Москва", cat: "Ипотека", text: "Обратились к Анжелике после двух отказов в банках из-за того, что муж ИП. Она за неделю собрала правильный пакет документов и одобрила семейную ипотеку под 6%. Сэкономили огромную сумму на процентах!" },
    { name: "Светлана Морозова", city: "Санкт-Петербург", cat: "Сделки по РФ", text: "Покупали квартиру в Питере, сами живём в Сургуте. Анжелика всё организовала дистанционно: проверила застройщика, вычитала ДДУ, провела электронную регистрацию. Прилетели уже сразу на приёмку ключей." },
    { name: "Игорь Волков", city: "Казань", cat: "Вторичка", text: "Анжелика уберегла нас от покупки проблемной квартиры. При проверке выяснилось, что продавец в предбанкротном состоянии и использован маткапитал без выделения долей детям. Нашли другой вариант, чистый по всем базам." },
    { name: "Марина Соколова", city: "Краснодар", cat: "Новостройки", text: "Очень благодарна за честный разбор! Изначально хотела вложиться в один ЖК на этапе котлована, но Анжелика показала реальную аналитику по району и подобрала вариант с гораздо лучшей ликвидностью. И всё это без комиссии для меня." },
    { name: "Алексей Т.", city: "Екатеринбург", cat: "Вторичка", text: "Продавали сложную трёхкомнатную квартиру с обременением банка и встречной покупкой. Анжелика сама готовила все соглашения и договоры, вела переговоры с покупателями. Сделка прошла спокойно и без нервов." },
    { name: "Ольга и Павел Н.", city: "Самара", cat: "Ипотека", text: "Работаем с Анжеликой уже второй раз за 5 лет. Нравится, что она не перекидывает работу на помощников, а всё проверяет лично. В этот раз помогла ещё и существенно снизить стоимость страховки по ипотеке." },
    { name: "Наталья Белова", city: "Московская область", cat: "Вторичка", text: "Нужно было срочно продать квартиру по наследству и купить однушку ближе к работе. Анжелика расписала всю стратегию по налогам, чтобы не попасть на лишние выплаты, и провела обе сделки в один день." },
    { name: "Артём Громов", city: "Новосибирск", cat: "Ипотека", text: "Одобряли IT-ипотеку. Банк сначала запросил кучу дополнительных справок, но Анжелика точно знала, как правильно всё оформить. Одобрение получили за 2 дня, сделку закрыли быстро." },
    { name: "Татьяна Лебедева", city: "Сочи", cat: "Сделки по РФ", text: "Найти честного специалиста по недвижимости на юге — большая удача. Анжелика сразу отсекла все сомнительные стройки и жилые гаражи, подобрала законный объект по ФЗ-214 с безопасным эскроу-счётом." },
    { name: "Виктория Семёнова", city: "Нижний Новгород", cat: "Новостройки", text: "Первый раз покупала квартиру, жутко боялась ошибиться. На первом разборе Анжелика разложила всё по полочкам простым языком: от первоначального взноса до налогового вычета. Огромное спасибо за поддержку!" },
    { name: "Сергей и Анна Р.", city: "Тюмень", cat: "Сделки по РФ", text: "Переезжали в Санкт-Петербург, продавали жильё в Тюмени и покупали новостройку. Анжелика синхронизировала обе сделки по срокам, чтобы мы не остались на улице и не переплачивали за съём." },
    { name: "Юлия Ковалёва", city: "Ростов-на-Дону", cat: "Вторичка", text: "Заказывала у Анжелики юридическую проверку уже выбранной квартиры. Она запросила расширенные выписки, проверила продавца по всем судам и составила грамотный договор купли-продажи. Спала перед сделкой спокойно." },
    { name: "Денис Захаров", city: "Москва", cat: "Новостройки", text: "Анжелика помогла забронировать квартиру на закрытом старте продаж до повышения цен. За полгода объект вырос в цене на 1,4 млн рублей. Профессионал с большим опытом!" },
    { name: "Ирина Власова", city: "Уфа", cat: "Ипотека", text: "Была непростая ситуация: декретный отпуск и небольшой первоначальный взнос. Анжелика нашла банк с лояльными условиями и довела дело до подписания кредитного договора." },
    { name: "Константин П.", city: "Санкт-Петербург", cat: "Вторичка", text: "Грамотно поторговалась с продавцом на вторичке — скинули 350 тысяч рублей на аргументах по документам и состоянию квартиры. Услуги окупились многократно." },
    { name: "Екатерина Новикова", city: "Воронеж", cat: "Новостройки", text: "Сравнивали 6 жилых комплексов. Без Анжелики я бы точно купила квартиру с неудачной планировкой и окнами на шумную развязку. Спасибо за взгляд эксперта со стороны." },
    { name: "Максим Орлов", city: "Челябинск", cat: "Сделки по РФ", text: "Покупали апартаменты дистанционно. Анжелика контролировала каждый шаг менеджеров застройщика, поправила пару спорных пунктов в договоре. Очень ответственный подход." },
    { name: "Людмила Федорова", city: "Тольятти", cat: "Вторичка", text: "Продавали родительскую квартиру. Анжелика взяла на себя всё: от оценки и переговоров до подготовки всех справок. Мне оставалось только приехать на подписание в банк." },
    { name: "Роман и Кристина", city: "Красноярск", cat: "Ипотека", text: "Думали, что с нашей кредитной нагрузкой ипотеку не дадут. Анжелика подсказала, что нужно закрыть перед подачей заявки, и мы получили одобрение с первого раза." },
    { name: "Анастасия Гусева", city: "Москва", cat: "Вторичка", text: "Больше всего ценю, что человек работает на совесть и даёт гарантию на свою работу. Никакой суеты, всё чётко по времени и документам." },
    { name: "Владимир Кузнецов", city: "Пермь", cat: "Новостройки", text: "Покупали квартиру сыну-студенту в другом городе. Анжелика помогла выбрать район рядом с вузом и удобным транспортом, оформили всё онлайн за неделю." },
    { name: "Дарья Мельникова", city: "Калининград", cat: "Сделки по РФ", text: "Мечтали о квартире у моря, но боялись дистанционной покупки. Анжелика провела видео-разбор объектов, проверила застройщика и сопроводила сделку через аккредитив." },
    { name: "Олег Степанов", city: "Волгоград", cat: "Вторичка", text: "Сделка с органами опеки — это всегда головная боль, но с Анжеликой всё прошло как по маслу. Она заранее подготовила весь пакет бумаг, и разрешение выдали без замечаний." },
    { name: "Галина Николаева", city: "Саратов", cat: "Ипотека", text: "Рефинансировали старую дорогую ипотеку. Ежемесячный платёж уменьшился почти на 14 тысяч рублей. Жалею только, что не обратилась раньше." },
    { name: "Павел Тихонов", city: "Санкт-Петербург", cat: "Новостройки", text: "Чёткий, структурный подход. На первой же консультации получили расчёт по трём стратегиям покупки. Выбрали оптимальную и уже ждём ключи." },
    { name: "Ксения Абрамова", city: "Омск", cat: "Вторичка", text: "Покупали дом с земельным участком. Анжелика проверила границы участка, межевание, отсутствие обременений и корректность уведомлений о строительстве. Настоящий профи!" },
    { name: "Евгений Богданов", city: "Москва", cat: "Сделки по РФ", text: "Проводили альтернативную сделку между двумя регионами. Анжелика держала на контроле всех участников цепочки, включая банки и нотариусов." },
    { name: "Алина Шарипова", city: "Казань", cat: "Новостройки", text: "Очень комфортно общаться: нет давления «покупайте быстрее, завтра подорожает». Только факты, плюсы и минусы каждого застройщика." },
    { name: "Николай Верещагин", city: "Иркутск", cat: "Ипотека", text: "Покупали квартиру с использованием материнского капитала и военного сертификата. Документы были сложные, но Анжелика всё оформила безупречно." },
    { name: "Маргарита Егорова", city: "Краснодар", cat: "Вторичка", text: "Продавала квартиру, находясь за границей по доверенности. Анжелика организовала безопасные расчёты и полный контроль сделки. Полное доверие!" },
    { name: "Станислав Киселёв", city: "Екатеринбург", cat: "Новостройки", text: "Анжелика согласовала у застройщика индивидуальную рассрочку с удобным графиком платежей, хотя на сайте застройщика таких условий даже не было." },
    { name: "Вера Полякова", city: "Самара", cat: "Вторичка", text: "Спасибо за терпение и внимание к деталям! Пересмотрели много вариантов, пока не нашли ту самую квартиру с идеальными документами." },
    { name: "Тимур Хакимов", city: "Уфа", cat: "Ипотека", text: "Одобрили ипотеку без подтверждения дохода официальными справками (работаю на себя). Ставка получилась отличная, сделка прошла за 3 дня." },
    { name: "Оксана Дроздова", city: "Санкт-Петербург", cat: "Сделки по РФ", text: "Рекомендую Анжелику всем знакомым! Когда человек 10+ лет в профессии и сам вычитывает каждую букву договора — это чувствуется сразу." },
    { name: "Андрей Савельев", city: "Ярославль", cat: "Вторичка", text: "Заказывал составление договора купли-продажи и проверку продавца. Всё сделано в течение суток, с подробными пояснениями по каждому пункту." },
    { name: "Полина Чернова", city: "Москва", cat: "Новостройки", text: "Помогла выбрать квартиру для сдачи в аренду с хорошей окупаемостью. Уже на этапе выбора объяснила, какая планировка будет востребована у арендаторов." },
    { name: "Михаил Давыдов", city: "Ростов-на-Дону", cat: "Ипотека", text: "Сложная сделка по выкупу последней доли в квартире с использованием ипотечных средств. Анжелика провела переговоры с банком и довела до регистрации." },
    { name: "Лариса Комарова", city: "Нижний Новгород", cat: "Сделки по РФ", text: "Огромная благодарность Анжелике Владимировне за спокойствие и уверенность на каждом этапе! Продали старую квартиру и купили новую в другом городе без единой накладки." }
];

let currentCategory = 'all';
let showAll = false;

function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    const filtered = currentCategory === 'all'
        ? reviewsData
        : reviewsData.filter(r => r.cat === currentCategory);

    const visible = showAll ? filtered : filtered.slice(0, 6);

    grid.innerHTML = visible.map(r => `
        <div class="review-card">
            <div>
                <div class="review-head">
                    <div>
                        <div class="review-author">${r.name}</div>
                        <div class="review-city">${r.city}</div>
                    </div>
                    <span class="review-tag">${r.cat}</span>
                </div>
                <p class="review-text">«${r.text}»</p>
            </div>
            <div class="review-stars">★★★★★</div>
        </div>
    `).join('');

    const moreWrap = document.getElementById('load-more-wrap');
    const moreBtn = document.getElementById('load-more-btn');
    if (filtered.length <= 6 || showAll) {
        moreWrap.style.display = 'none';
    } else {
        moreWrap.style.display = 'block';
        moreBtn.textContent = `Показать все отзывы (${filtered.length})`;
    }
}

function showAllReviews() {
    showAll = true;
    renderReviews();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.cat;
        showAll = false;
        renderReviews();
    });
});

renderReviews();

// ИПОТЕЧНЫЙ КАЛЬКУЛЯТОР
let currentRate = 6;
const priceRange = document.getElementById('price-range');
const downRange = document.getElementById('down-range');
const yearsRange = document.getElementById('years-range');
const rateRange = document.getElementById('rate-range');

function formatRub(num) {
    return Math.round(num).toLocaleString('ru-RU') + ' ₽';
}

function updateMortgage() {
    let price = Number(priceRange.value);
    let down = Number(downRange.value);
    if (down >= price) {
        down = price - 100000;
        downRange.value = down;
    }
    const years = Number(yearsRange.value);
    const loan = Math.max(price - down, 0);

    document.getElementById('price-val').textContent = formatRub(price);
    document.getElementById('down-val').textContent = formatRub(down);
    document.getElementById('years-val').textContent = years + ' лет';
    if (document.getElementById('rate-val')) document.getElementById('rate-val').textContent = currentRate + '%';
    document.getElementById('loan-amount').textContent = formatRub(loan);

    const monthlyRate = currentRate / 12 / 100;
    const months = years * 12;
    const payment = loan > 0
        ? (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
        : 0;

    document.getElementById('monthly-payment').textContent = formatRub(payment);
}

document.querySelectorAll('.rate-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('.rate-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentRate = Number(pill.dataset.rate);
        if (rateRange) rateRange.value = currentRate;
        updateMortgage();
    });
});

if (rateRange) rateRange.addEventListener('input', () => { currentRate = Number(rateRange.value); document.querySelectorAll('.rate-pill').forEach(p => p.classList.remove('active')); updateMortgage(); });
[priceRange, downRange, yearsRange].forEach(el => el.addEventListener('input', updateMortgage));
updateMortgage();

function openCalcModal() {
    const pay = document.getElementById('monthly-payment').textContent;
    const loan = document.getElementById('loan-amount').textContent;
    openModal('Первый разбор по ипотеке');
    document.getElementById('client-note').value = `Расчёт с калькулятора: кредит ${loan}, ставка ${currentRate}%, платёж ~${pay}/мес.`;
}

// КАЛЬКУЛЯТОР НАЛОГА С ПРОДАЖИ
const taxAnswers = {
    less3: "<strong>Налог 13% (или 15%) возникает,</strong> если продаёте дороже цены покупки. Но его можно законно уменьшить на расходы покупки, вычет 1 млн ₽ или при покупке жилья для семьи с двумя детьми.",
    "3to5": "<strong>Налог платить не нужно (0 ₽),</strong> если это ваше единственное жильё (включая совместную собственность супругов) или квартира получена в наследство, по приватизации или дарению от близкого родственника.",
    "3to5buy": "<strong>Налог возникает при владении менее 5 лет,</strong> если в собственности есть другая недвижимость. На разборе посчитаем, как снизить базу за счёт расходов на покупку или ремонт.",
    more5: "<strong>Налог платить не нужно (0 ₽).</strong> Вы освобождаетесь от НДФЛ и подачи декларации при продаже недвижимости."
};

document.querySelectorAll('.tax-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tax-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tax-answer').innerHTML = taxAnswers[btn.dataset.tax];
    });
});

// МОДАЛЬНОЕ ОКНО И ОТПРАВКА В TELEGRAM БОТА
function openModal(topic) {
    document.getElementById('client-topic').value = topic || 'Запись на первый разбор';
    document.getElementById('form-status').style.display = 'none';
    document.getElementById('modal').classList.add('open');
}

function closeModal() {
    document.getElementById('modal').classList.remove('open');
}

async function handleFormSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const status = document.getElementById('form-status');

    const name = document.getElementById('client-name').value.trim();
    const contact = document.getElementById('client-contact').value.trim();
    const city = document.getElementById('client-city').value.trim() || 'Не указан';
    const topic = document.getElementById('client-topic').value.trim();
    const note = document.getElementById('client-note').value.trim();

    const text = `🔔 Новая заявка с сайта!\n\n👤 Имя: ${name}\n📞 Контакт: ${contact}\n📍 Город: ${city}\n📌 Тема: ${topic}${note ? '\n💬 Комментарий: ' + note : ''}`;

    // Если токен бота ещё не вписан — открываем обычный чат Telegram
    if (BOT_TOKEN.includes('ВСТАВЬТЕ') || CHAT_ID.includes('ВСТАВЬТЕ')) {
        const url = `https://t.me{FALLBACK_TG_USERNAME}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
        closeModal();
        return;
    }

    btn.disabled = true;
    btn.textContent = 'Отправляем...';

    try {
        const res = await fetch(`https://telegram.org{BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text
            })
        });

        if (res.ok) {
            status.style.display = 'block';
            status.style.color = '#1E463B';
            status.textContent = '✅ Заявка отправлена! Анжелика скоро свяжется с вами.';
            document.getElementById('lead-form').reset();
            setTimeout(() => closeModal(), 2200);
        } else {
            throw new Error('Ошибка отправки');
        }
    } catch (err) {
        status.style.display = 'block';
        status.style.color = '#C0392B';
        window.open('https://t.me' + encodeURIComponent(text), '_blank'); closeModal();
    } finally {
        btn.disabled = false;
        btn.textContent = 'Отправить заявку';
    }
}

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') closeModal();
});



