const lessonsData = [
  {
    id: 0,
    title: "Информация и ее виды",
    shortDesc: "Текстовая, числовая, графическая, аудио и видеоинформация. Как ее хранить и передавать.",
    definition: "Информация — это сведения об окружающем мире, которые мы воспринимаем через органы чувств. В информатике выделяют несколько основных видов: текстовая (книги, сообщения), числовая (таблицы, коды), графическая (рисунки, фото), аудио (звук, музыка) и видео (движущиеся изображения).",
    example: "📌 Пример: Просмотр обучающего ролика на YouTube — получение видеоинформации. Запись голоса в диктофон — аудиоинформация. График температуры за неделю — числовая и графическая информация одновременно.",
    task: "🧠 Задание: Приведи 3 примера разных видов информации, которые ты получил сегодня до обеда. Запиши мысленно: какой вид самый частый в твоей жизни."
  },
  {
    id: 1,
    title: "Кодирование",
    shortDesc: "Почему компьютер «понимает» только числа, как работают двоичные коды и таблицы символов.",
    definition: "Кодирование — это представление информации с помощью некоторого кода. Компьютер работает с двоичной системой (0 и 1). Текст, картинки, звук — всё переводится в последовательности нулей и единиц.",
    example: "💡 Пример: Буква 'A' в ASCII кодируется числом 65, а в двоичном виде — 01000001. Цвет пикселя в RGB кодируется тремя числами от 0 до 255.",
    task: "✏️ Задание: Закодируй своё имя в десятичные коды по таблице ASCII и объясни однокласснику, зачем нужно кодирование."
  },
  {
    id: 2,
    title: "Алгоритмы",
    shortDesc: "Линейные, разветвляющиеся и циклические алгоритмы. Блок-схемы и пошаговое мышление.",
    definition: "Алгоритм — это точная последовательность действий, ведущая к результату. Бывают линейные, разветвляющиеся (есть выбор условия) и циклические (повторение действий).",
    example: "🍳 Пример: Рецепт яичницы — линейный алгоритм: 1) взять сковороду, 2) разбить яйца. Разветвляющийся: 'если лук есть — добавить'. Цикл: 'повторять перемешивание 5 раз'.",
    task: "🧪 Задание: Составь алгоритм перехода из твоей комнаты на кухню за стаканом воды. Определи, есть ли в нём ветвление."
  },
  {
    id: 3,
    title: "Компьютерные сети",
    shortDesc: "Что такое локальная сеть, интернет, IP-адрес и как данные попадают на сайт.",
    definition: "Компьютерная сеть — соединение устройств для обмена информацией. LAN (локальная), WAN (Интернет). IP-адрес уникален для каждого устройства. Данные передаются пакетами по протоколам TCP/IP.",
    example: "🌍 Когда ты вводишь адрес сайта, браузер отправляет запрос на DNS-сервер, который превращает название в IP-адрес, и сервер возвращает страницу.",
    task: "📡 Задание: Узнай IP-адрес своего компьютера (2ip.ru) и объясни, зачем нужны уникальные адреса."
  },
  {
    id: 4,
    title: "Безопасность в интернете",
    shortDesc: "Сильные пароли, двухфакторная защита, фишинг и правила цифровой гигиены.",
    definition: "Безопасность в сети — защита данных и устройств. Важно: сложные пароли, двухфакторка, проверка адресов сайтов, избегать фишинга.",
    example: "⚠️ Пример: Письмо 'Ваш аккаунт взломан, перейди по ссылке' — фишинг. Сильный пароль: 'gR8#kLp$9mNq'.",
    task: "🔐 Задание: Придумай три правила безопасного поведения в интернете для младшего брата."
  },
  {
    id: 5,
    title: "Основы программирования",
    shortDesc: "Переменная, условие, цикл, функция. Как написать понятный и полезный код.",
    definition: "Программирование — создание инструкций для компьютера. Переменные, if (условия), циклы (for, while), функции.",
    example: "🐍 Пример: переменная возраст = 12; если возраст >= 7 то вывести 'Ты можешь изучать информатику'. Цикл для вывода приветствия 3 раза.",
    task: "💻 Задание: Придумай алгоритм с условием и циклом (например, проверка пароля из 3 попыток)."
  }
];

const gridContainer = document.getElementById('lessonsGrid');
const modal = document.getElementById('lessonModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.getElementById('closeModalBtn');

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

function renderCards() {
  gridContainer.innerHTML = '';
  lessonsData.forEach(lesson => {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('data-id', lesson.id);
    card.innerHTML = `
      <h3>${escapeHtml(lesson.title)}</h3>
      <p>${escapeHtml(lesson.shortDesc)}</p>
    `;
    card.addEventListener('click', () => openLesson(lesson.id));
    gridContainer.appendChild(card);
  });
}

function openLesson(id) {
  const lesson = lessonsData.find(l => l.id === id);
  if (!lesson) return;
  
  modalTitle.innerText = lesson.title;
  modalBody.innerHTML = `
    <div class="lesson-definition">
      <h3>📖 Определение</h3>
      <p>${escapeHtml(lesson.definition)}</p>
    </div>
    <div class="lesson-example">
      <h3>✨ Пример</h3>
      <p>${escapeHtml(lesson.example)}</p>
    </div>
    <div class="lesson-task">
      <h3>🧩 Задание</h3>
      <div class="task-badge">⭐ мини-практика</div>
      <p>${escapeHtml(lesson.task)}</p>
    </div>
    <hr />
    <p style="font-size:0.85rem; color:#8ba2da;">💡 Выполни задание в тетради — это закрепит тему.</p>
  `;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.style.display === 'flex') closeModal(); });

renderCards();