const MASTER_QUESTIONS = [
  {
    text: "Что такое алгоритм?",
    options: [
      "Последовательность шагов для решения задачи",
      "Любой рисунок на экране компьютера",
      "Компьютерная игра",
      "Название языка программирования"
    ],
    correct: 0
  },
  {
    text: "Какое устройство является устройством ввода?",
    options: ["Монитор", "Клавиатура", "Принтер", "Колонки"],
    correct: 1
  },
  {
    text: "Что из перечисленного делает пароль максимально надежным?",
    options: ["Только цифры", "Имя питомца", "Буквы, цифры и спецсимволы", "Дата рождения"],
    correct: 2
  },
  {
    text: "Что такое IP-адрес?",
    options: [
      "Уникальный идентификатор устройства в сети",
      "Программа для просмотра сайтов",
      "Вид компьютерного вируса",
      "Текстовый редактор"
    ],
    correct: 0
  },
  {
    text: "Как называется двоичная система счисления?",
    options: ["Использует цифры 0 и 1", "Использует цифры 0-7", "Использует 0-9", "Использует буквы A-F"],
    correct: 0
  },
  {
    text: "Что такое 'фишинг'?",
    options: [
      "Вид спорта",
      "Мошенничество с целью кражи данных",
      "Антивирусная программа",
      "Редактирование фото"
    ],
    correct: 1
  },
  {
    text: "Какая из программ является браузером?",
    options: ["Microsoft Word", "Photoshop", "Google Chrome", "Excel"],
    correct: 2
  },
  {
    text: "Что обозначает понятие 'цикл' в программировании?",
    options: [
      "Повторение блока команд несколько раз",
      "Однократное выполнение условия",
      "Создание переменной",
      "Ошибка в коде"
    ],
    correct: 0
  },
  {
    text: "Для чего нужна локальная сеть?",
    options: [
      "Для соединения компьютеров в одном здании",
      "Для выхода в глобальный интернет",
      "Только для игр",
      "Для печати документов"
    ],
    correct: 0
  },
  {
    text: "Какой цвет в RGB имеет код (0, 0, 0)?",
    options: ["Белый", "Красный", "Черный", "Синий"],
    correct: 2
  },
  {
    text: "Что такое переменная в коде?",
    options: [
      "Контейнер для хранения данных",
      "Название программы",
      "Клавиша на клавиатуре",
      "Постоянное значение"
    ],
    correct: 0
  },
  {
    text: "Как расшифровывается CPU?",
    options: [
      "Central Processing Unit (центральный процессор)",
      "Computer Personal Unit",
      "Central Program Utility",
      "Core Pixel Unit"
    ],
    correct: 0
  },
  {
    text: "Какое действие помогает защитить аккаунт лучше всего?",
    options: [
      "Двухфакторная аутентификация",
      "Один простой пароль на всех сайтах",
      "Запись пароля в блокнот",
      "Отключение антивируса"
    ],
    correct: 0
  },
  {
    text: "Что такое URL?",
    options: [
      "Адрес веб-страницы",
      "Тип компьютера",
      "Язык программирования",
      "Файл изображения"
    ],
    correct: 0
  },
  {
    text: "Какой операционной системы НЕ существует?",
    options: ["Windows", "Linux", "macOS", "OceanOS"],
    correct: 3
  },
  {
    text: "Что такое облачное хранилище?",
    options: [
      "Хранение файлов на удаленных серверах",
      "Флешка в виде облака",
      "Физический жесткий диск",
      "Только для фотографий"
    ],
    correct: 0
  }
];

let currentQuestions = [];

function getRandomQuestions(count = 3) {
  const shuffled = [...MASTER_QUESTIONS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

function escapeHtml(str) {
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

function renderQuiz() {
  const container = document.getElementById("quizDynamicArea");
  if (!container) return;
  if (!currentQuestions.length) {
    currentQuestions = getRandomQuestions(3);
  }

  let html = '';
  currentQuestions.forEach((q, idx) => {
    const groupName = `q_${idx}`;
    html += `
      <div class="q-card" data-qidx="${idx}">
        <div class="question-text">${escapeHtml(q.text)}</div>
        <div class="options">
    `;
    q.options.forEach((opt, optIdx) => {
      html += `
        <label class="opt-label">
          <input type="radio" name="${groupName}" value="${optIdx}">
          <span>${escapeHtml(opt)}</span>
        </label>
      `;
    });
    html += `</div></div>`;
  });
  container.innerHTML = html;
  const resultDiv = document.getElementById("resultPanel");
  if (resultDiv) resultDiv.style.display = "none";
}

function showResultMessage(content, isHtml = true) {
  const resultDiv = document.getElementById("resultPanel");
  if (!resultDiv) return;
  if (isHtml) {
    resultDiv.innerHTML = content;
  } else {
    resultDiv.innerHTML = `<div style="color: #ffb347;">⚠️ ${escapeHtml(content)}</div>`;
  }
  resultDiv.style.display = "block";
  resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function calculateAndShowScore() {
  let allAnswered = true;
  const answers = [];
  for (let i = 0; i < currentQuestions.length; i++) {
    const selectedRadio = document.querySelector(`input[name="q_${i}"]:checked`);
    if (selectedRadio) {
      answers.push(parseInt(selectedRadio.value));
    } else {
      allAnswered = false;
      answers.push(null);
    }
  }

  if (!allAnswered) {
    const notAnsweredIndices = [];
    answers.forEach((val, idx) => { if (val === null) notAnsweredIndices.push(idx + 1); });
    showResultMessage(`⚠️ Вы ответили не на все вопросы! Пропущены: ${notAnsweredIndices.join(', ')}. Ответьте на каждый, чтобы получить результат.`, false);
    return;
  }

  let score = 0;
  for (let i = 0; i < currentQuestions.length; i++) {
    if (answers[i] === currentQuestions[i].correct) {
      score++;
    }
  }
  const total = currentQuestions.length;
  const percent = Math.round((score / total) * 100);

  let feedback = "";
  if (score === total) {
    feedback = "🏆 Поздравляем! Абсолютный победитель! Ты отлично знаешь информатику.";
  } else if (score >= total - 1) {
    feedback = "🌟 Отлично! Ты почти мастер. Повтори пару нюансов и будет идеально!";
  } else if (score >= 1) {
    feedback = "📚 Хорошая попытка! Есть куда расти, повтори темы — и в следующий раз будет 3/3!";
  } else {
    feedback = "📖 Начни с уроков! Информатика станет твоим любимым предметом, когда разберёшься с базой.";
  }

  const resultHtml = `
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div>🎯 Твой результат: <span class="score-highlight">${score}/${total}</span> (${percent}%)</div>
      <div style="font-size: 1rem; color: #b9ceff;">${feedback}</div>
      <div style="font-size: 0.9rem; margin-top: 8px;">✨ Чтобы пройти новый набор вопросов, нажми «Новый квиз».</div>
    </div>
  `;
  showResultMessage(resultHtml, true);
}

function startNewQuiz() {
  currentQuestions = getRandomQuestions(3);
  renderQuiz();
}

function initQuiz() {
  if (!currentQuestions.length) {
    currentQuestions = getRandomQuestions(3);
  }
  renderQuiz();

  const checkBtn = document.getElementById("checkQuizBtn");
  if (checkBtn) {
    checkBtn.addEventListener("click", calculateAndShowScore);
  }
  const newBtn = document.getElementById("newQuizBtn");
  if (newBtn) {
    newBtn.addEventListener("click", () => {
      startNewQuiz();
    });
  }
}

initQuiz();