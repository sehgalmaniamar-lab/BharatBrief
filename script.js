let questions = [];
let filtered = [];

const quizDiv = document.getElementById('quiz');
const loadBtn = document.getElementById('loadBtn');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const themeBtn = document.getElementById('themeBtn');

async function fetchQuiz() {
  quizDiv.innerHTML = "Loading...";
  const res = await fetch('https://opentdb.com/api.php?amount=10');
  const data = await res.json();
  questions = data.results;
  filtered = [...questions];
  render();
}

function decodeHTML(html) {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
}

function render() {
  quizDiv.innerHTML = "";
  filtered.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question';

    const answers = [...q.incorrect_answers, q.correct_answer]
      .sort(() => Math.random() - 0.5);

    div.innerHTML = `
      <p><b>Q${index + 1}:</b> ${decodeHTML(q.question)}</p>
      ${answers.map(ans =>
        `<button onclick="checkAnswer(this, '${q.correct_answer}')">
          ${decodeHTML(ans)}
        </button>`
      ).join('')}
    `;

    quizDiv.appendChild(div);
  });
}

function checkAnswer(btn, correct) {
  if (btn.innerText === decodeHTML(correct)) {
    btn.style.background = 'green';
  } else {
    btn.style.background = 'red';
  }
}

function filterQuestions() {
  const query = searchInput.value.toLowerCase();
  filtered = questions.filter(q =>
    decodeHTML(q.question).toLowerCase().includes(query)
  );
  render();
}

function sortQuestions() {
  const type = sortSelect.value;

  if (type === 'easy') {
    filtered.sort((a, b) => a.difficulty.localeCompare(b.difficulty));
  } else if (type === 'hard') {
    filtered.sort((a, b) => b.difficulty.localeCompare(a.difficulty));
  } else {
    filtered = [...questions];
  }

  render();
}

function toggleTheme() {
  if (document.body.classList.contains('dark')) {
    document.body.classList.remove('dark');
    document.body.classList.add('light');
  } else {
    document.body.classList.remove('light');
    document.body.classList.add('dark');
  }
}

loadBtn.addEventListener('click', fetchQuiz);
searchInput.addEventListener('input', filterQuestions);
sortSelect.addEventListener('change', sortQuestions);
themeBtn.addEventListener('click', toggleTheme);