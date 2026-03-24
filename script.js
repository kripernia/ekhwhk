const beginning = [
  'Кто рано встает, ',
  'Не бойся ошибаться, ',
  'Когда меня рожали, ',
  'Каждый может кинуть камень в волка, ',
  'Нельзя стоять, когда другие работают, ',
  'Иногда, жизнь — это жизнь, '
];

const ending = [
  'тот потом пожалеет о своем решении.',
  'собственно, тогда я и родился.',
  'но не каждый может кинуть волка в камень.',
  'надо лежать.',
  'а ты в ней — иногда.',
  'бойся не ошибаться.'
];

const quoteText = document.querySelector('.quote');
const button = document.querySelector('.generate-btn');

function generateQuote() {
  // случайные индексы
  const randomBeginningIndex = Math.floor(Math.random() * beginning.length);
  const randomEndingIndex = Math.floor(Math.random() * ending.length);

  // собираем цитату
  const finalQuote = beginning[randomBeginningIndex] + ending[randomEndingIndex];

  // анимация исчезновения
  quoteText.classList.remove('show');

  // смена текста с задержкой
  setTimeout(() => {
    quoteText.textContent = finalQuote;
    quoteText.classList.add('show');
  }, 200);
}

// обработчик клика
button.addEventListener('click', generateQuote);

// чтобы при загрузке уже была первая цитата
generateQuote();