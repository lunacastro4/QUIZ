const users = JSON.parse(localStorage.getItem('users')) || {};
let currentUser = null;
let questions = [
  { q: "Qual é a capital do Brasil?", a: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"], c: 1 },
  { q: "Quanto é 5 + 3?", a: ["6", "8", "10", "9"], c: 1 },
  { q: "Quem pintou a Mona Lisa?", a: ["Van Gogh", "Da Vinci", "Picasso", "Michelangelo"], c: 1 },
  { q: "Qual planeta é conhecido como Planeta Vermelho?", a: ["Terra", "Vênus", "Marte", "Júpiter"], c: 2 },
];

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showLogin() { showScreen('login-screen'); }
function showRegister() { showScreen('register-screen'); }
function showHowToPlay() { showScreen('howto-screen'); }
function backToMenu() { showScreen('menu-screen'); }
function showRanking() {
  const ranking = Object.entries(users)
    .sort((a,b) => b[1].score - a[1].score);
  const list = document.getElementById('ranking-list');
  list.innerHTML = '';
  ranking.forEach(([name, data]) => {
    const li = document.createElement('li');
    li.textContent = `${name} — ${data.score} pts`;
    list.appendChild(li);
  });
  showScreen('ranking-screen');
}

function register() {
  const name = document.getElementById('newUsername').value.trim();
  const pass = document.getElementById('newPassword').value.trim();
  if (!name || !pass) return alert("Preencha todos os campos!");
  if (users[name]) return alert("Usuário já existe!");
  users[name] = { password: pass, score: 0 };
  localStorage.setItem('users', JSON.stringify(users));
  alert("Cadastro feito com sucesso!");
  showLogin();
}

function login() {
  const name = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();
  if (users[name] && users[name].password === pass) {
    currentUser = name;
    document.getElementById('playerName').textContent = currentUser;
    showScreen('menu-screen');
  } else alert("Usuário ou senha incorretos!");
}

function logout() {
  currentUser = null;
  showLogin();
}

function startGame() {
  showScreen('game-screen');
}

function drawQuestion() {
  const q = questions[Math.floor(Math.random() * questions.length)];
  const area = document.getElementById('question-area');
  const answersDiv = document.getElementById('answers');
  area.textContent = q.q;
  answersDiv.innerHTML = '';
  q.a.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.textContent = ans;
    btn.onclick = () => {
      if (i === q.c) {
        alert("Acertou! 🌟");
        users[currentUser].score += 10;
      } else {
        alert("Errou! 😢");
        users[currentUser].score -= 5;
      }
      localStorage.setItem('users', JSON.stringify(users));
      drawQuestion();
    };
    answersDiv.appendChild(btn);
  });
}
