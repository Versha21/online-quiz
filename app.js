let currentTopic = null;
let qIndex = 0, score = 0, totalTime = 0;
const PER_Q_TIME = 20;
let timerId = null, remaining = PER_Q_TIME;

// ---------- VIEWS ----------
const views = ["home", "topic", "quiz", "result", "scores", "login"];

function show(name) {
  views.forEach(v =>
    document.getElementById("view-" + v).classList.toggle("hidden", v !== name)
  );
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- NAV ----------
function showHome() {
  stopTimer();
  renderTopics();
  show("home");
}

function showScores() {
  renderScores();
  show("scores");
}

function showLogin() {
  stopTimer();
  show("login");
}

// ---------- LOGIN ----------
let isLogin = true;

function toggleForm() {
  isLogin = !isLogin;
  document.getElementById("form-title").innerText =
    isLogin ? "Login" : "Signup";
}

async function submitForm() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const endpoint = isLogin ? "/login" : "/signup";

  try {
    const res = await fetch("http://localhost:3000" + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message);

    if (data.message.includes("successful")) {
      showHome();
    }

  } catch (err) {
    alert("Server not running ❌");
    console.log(err);
  }
}

// ---------- TOPICS ----------
function renderTopics() {
  document.getElementById("topic-grid").innerHTML = TOPICS.map(t => `
    <div class="card topic-card" onclick="openTopic('${t.id}')">
      <div class="emoji">${t.emoji}</div>
      <h3>${t.title}</h3>
      <p class="muted">${t.description}</p>
      <p class="muted">${t.questions.length} questions</p>
    </div>
  `).join("");
}

function openTopic(id) {
  currentTopic = TOPICS.find(t => t.id === id);

  document.getElementById("topic-header").innerHTML = `
    <div class="hero" style="text-align:left;display:flex;gap:1rem;">
      <div class="emoji" style="font-size:3rem;">${currentTopic.emoji}</div>
      <div>
        <h1>${currentTopic.title}</h1>
        <p>${currentTopic.description}</p>
      </div>
    </div>`;

  document.getElementById("topic-notes").innerHTML =
    renderMarkdown(currentTopic.notes);

  show("topic");
}

// ---------- QUIZ ----------
function startQuiz() {
  qIndex = 0;
  score = 0;
  totalTime = 0;

  document.getElementById("quiz-title").textContent =
    `${currentTopic.emoji} ${currentTopic.title}`;

  show("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = currentTopic.questions[qIndex];

  document.getElementById("qcount").textContent =
    `Question ${qIndex + 1} / ${currentTopic.questions.length} · Score: ${score}`;

  document.getElementById("progress-bar").style.width =
    (qIndex / currentTopic.questions.length * 100) + "%";

  document.getElementById("question").textContent = q.q;

  const opts = document.getElementById("options");
  opts.innerHTML = "";

  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = opt;
    b.onclick = () => answer(i);
    opts.appendChild(b);
  });

  startTimer();
}

// ---------- TIMER ----------
function startTimer() {
  remaining = PER_Q_TIME;
  updateTimer();
  stopTimer();

  timerId = setInterval(() => {
    remaining--;
    totalTime++;
    updateTimer();

    if (remaining <= 0) answer(-1);
  }, 1000);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function updateTimer() {
  const el = document.getElementById("timer");
  el.textContent = remaining;
  el.classList.toggle("warn", remaining <= 5);
}

// ---------- ANSWER ----------
function answer(i) {
  stopTimer();

  const q = currentTopic.questions[qIndex];

  document.querySelectorAll(".opt").forEach((b, idx) => {
    b.disabled = true;
    if (idx === q.answer) b.classList.add("correct");
    else if (idx === i) b.classList.add("wrong");
  });

  if (i === q.answer) score++;

  setTimeout(() => {
    qIndex++;
    if (qIndex >= currentTopic.questions.length) finish();
    else renderQuestion();
  }, 900);
}

// ---------- FINISH ----------
function finish() {
  document.getElementById("final-score").textContent =
    `${score}/${currentTopic.questions.length}`;

  document.getElementById("final-time").textContent =
    `Time: ${totalTime}s`;

  saveScore({
    topic: currentTopic.id,
    title: currentTopic.title,
    emoji: currentTopic.emoji,
    score: score,
    total: currentTopic.questions.length,
    time: totalTime,
    date: Date.now()
  });

  show("result");
}

// ---------- SCORE SYSTEM ----------
const KEY = "quizzly.scores.v1";

function saveScore(s) {
  const all = getScores();

  all.push(s);

  all.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.time - b.time;
  });

  localStorage.setItem(KEY, JSON.stringify(all.slice(0, 20)));
}

function getScores() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

function renderScores() {
  const all = getScores();
  const el = document.getElementById("scoreboard");

  if (!all.length) {
    el.innerHTML = `<p class="muted" style="text-align:center;padding:2rem;">No scores yet. Play a quiz!</p>`;
    return;
  }

  el.innerHTML = all.map((s, i) => {
    const rank =
      i === 0 ? "🥇" :
      i === 1 ? "🥈" :
      i === 2 ? "🥉" : `#${i + 1}`;

    const date = new Date(s.date).toLocaleDateString();

    return `
      <div class="score-row">
        <div>${rank} ${s.emoji} ${s.title} <span class="muted">(${date})</span></div>
        <div><b>${s.score}/${s.total}</b> · ${s.time}s</div>
      </div>
    `;
  }).join("");
}

function clearScores() {
  localStorage.removeItem(KEY);
  renderScores();
}

// ---------- MARKDOWN ----------
function renderMarkdown(md) {
  const lines = md.split("\n");
  let html = "", inList = false;

  const inline = s =>
    s.replace(/&/g, "&amp;")
     .replace(/</g, "&lt;")
     .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
     .replace(/\*(.+?)\*/g, "<em>$1</em>");

  for (const raw of lines) {
    const line = raw.trim();

    if (!line) {
      if (inList) { html += "</ul>"; inList = false; }
      continue;
    }

    if (line.startsWith("# ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h1>${inline(line.slice(2))}</h1>`;
    }
    else if (line.startsWith("## ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h2>${inline(line.slice(3))}</h2>`;
    }
    else if (line.startsWith("- ")) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${inline(line.slice(2))}</li>`;
    }
    else {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<p>${inline(line)}</p>`;
    }
  }

  if (inList) html += "</ul>";
  return html;
}

// ---------- INIT ----------
renderTopics();