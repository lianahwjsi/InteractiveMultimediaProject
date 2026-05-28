// ── NAVBAR TOGGLE ──
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.tip-card, .team-card, .ref-card, .stat-box, .gallery-item')
  .forEach(el => observer.observe(el));

// ── GALLERY FILTER ──
function filterGallery(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.gallery-item').forEach(item => {
    if (cat === 'all' || item.dataset.cat === cat) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

// ── GALLERY MODAL ──
const modalData = {
  'safety1.jpg':  { title: 'Password Safety',  desc: 'A strong password is your first line of defense. Use at least 12 characters, mix upper and lowercase, and add numbers and symbols. Never reuse passwords across accounts.' },
  'safety2.webp': { title: 'Online Privacy',   desc: 'Your personal data is valuable. Review app permissions regularly, limit what you share on social media, and use privacy-focused browsers and search engines when possible.' },
  'safety3.png':  { title: 'Avoiding Scams',   desc: 'Cybercriminals use phishing emails, fake websites, and impersonation to steal your data. Always verify sources before clicking links or providing personal information.' },
};

function openModal(el) {
  const img = el.querySelector('img');
  if (!img) return;
  const src = img.src.split('/').pop();
  const data = modalData[src] || {};
  document.getElementById('modal-img').src = img.src;
  document.getElementById('modal-title').textContent = data.title || 'Digital Safety';
  document.getElementById('modal-desc').textContent = data.desc || '';
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal')?.classList.remove('open');
}

// ── QUIZ ──
const questions = [
  {
    q: "What makes a strong password?",
    options: ["Your name + birthday", "A mix of letters, numbers & symbols", "A single long word", "Your pet's name"],
    answer: 1
  },
  {
    q: "What is phishing?",
    options: ["A type of fishing sport", "Tricking users into revealing info via fake messages", "A secure browser feature", "A type of encryption"],
    answer: 1
  },
  {
    q: "What does 2FA stand for?",
    options: ["Two File Access", "Two-Factor Authentication", "Trusted Firewall Alert", "Two-Form Authorization"],
    answer: 1
  },
  {
    q: "Which network is safest to use for banking?",
    options: ["Public café Wi-Fi", "Your home secured network", "Any free hotspot", "Library open Wi-Fi"],
    answer: 1
  },
  {
    q: "Why should you keep your software updated?",
    options: ["For new emojis", "To use more storage", "To patch security vulnerabilities", "To change the interface"],
    answer: 2
  }
];

let current = 0, score = 0;

function loadQuestion() {
  const q = questions[current];
  document.getElementById('question-text').textContent = `${current + 1}. ${q.q}`;
  document.getElementById('progress-text').textContent = `Question ${current + 1} of ${questions.length}`;
  document.getElementById('progress-fill').style.width = `${((current) / questions.length) * 100}%`;

  const container = document.getElementById('options-container');
  if (!container) return;
  container.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i, btn);
    container.appendChild(btn);
  });
}

function selectAnswer(idx, btn) {
  const q = questions[current];
  const allBtns = document.querySelectorAll('.option-btn');
  allBtns.forEach(b => b.disabled = true);

  if (idx === q.answer) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    allBtns[q.answer].classList.add('correct');
  }

  setTimeout(() => {
    current++;
    if (current < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  document.getElementById('quiz-content').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  document.getElementById('progress-fill').style.width = '100%';
  document.getElementById('progress-text').textContent = 'Complete!';

  const pct = score / questions.length;
  let icon, title, desc;
  if (pct === 1) {
    icon = '🏆'; title = 'Perfect Score!'; desc = `You got ${score}/${questions.length}! You're a Digital Safety expert! 🎉`;
  } else if (pct >= 0.6) {
    icon = '👍'; title = 'Good Job!'; desc = `You got ${score}/${questions.length}. Keep learning to stay even safer online!`;
  } else {
    icon = '📚'; title = 'Keep Studying!'; desc = `You got ${score}/${questions.length}. Review our tips and try again!`;
  }

  document.getElementById('result-icon').textContent = icon;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-desc').textContent = desc;
}

function restartQuiz() {
  current = 0; score = 0;
  document.getElementById('quiz-content').classList.remove('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  loadQuestion();
}

if (document.getElementById('question-text')) loadQuestion();