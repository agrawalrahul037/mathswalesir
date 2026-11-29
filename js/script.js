// Maths Wale Sir (mathswalesir.com) - Interactive Script

document.addEventListener('DOMContentLoaded', () => {
  // 1. Set dynamic copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Course / Learning Track Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      courseCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 4. Interactive MWS Quick Math Lab
  const questions = [
    {
      topic: 'Algebra',
      question: 'If 3x + 7 = 22, what is the value of x?',
      options: ['3', '5', '7', '15'],
      answer: '5',
      explanation: '3x = 22 - 7 = 15, so x = 15 / 3 = 5.'
    },
    {
      topic: 'Geometry',
      question: 'What is the sum of interior angles of a triangle?',
      options: ['90°', '180°', '270°', '360°'],
      answer: '180°',
      explanation: 'In Euclidean geometry, the three interior angles of any triangle always sum to 180°.'
    },
    {
      topic: 'Mensuration',
      question: 'What is the area of a circle with radius 7 cm? (Use π = 22/7)',
      options: ['44 cm²', '88 cm²', '154 cm²', '308 cm²'],
      answer: '154 cm²',
      explanation: 'Area = πr² = (22/7) × 7 × 7 = 22 × 7 = 154 cm².'
    },
    {
      topic: 'Speed Math',
      question: 'What is 25% of 240?',
      options: ['48', '60', '75', '80'],
      answer: '60',
      explanation: '25% is 1/4, and 240 ÷ 4 = 60.'
    },
    {
      topic: 'Number Systems',
      question: 'Which of the following is the smallest prime number?',
      options: ['0', '1', '2', '3'],
      answer: '2',
      explanation: '2 is the smallest prime number and the only even prime number.'
    }
  ];

  let currentIdx = 0;
  let score = 0;
  let attempted = 0;
  let answeredCurrent = false;

  const topicEl = document.getElementById('quizTopic');
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const feedbackEl = document.getElementById('quizFeedback');
  const scoreEl = document.getElementById('scoreCount');
  const totalEl = document.getElementById('totalCount');
  const nextBtn = document.getElementById('nextQuestionBtn');

  function renderQuestion() {
    const q = questions[currentIdx];
    answeredCurrent = false;
    topicEl.textContent = q.topic;
    questionEl.textContent = q.question;
    feedbackEl.textContent = '';
    feedbackEl.style.color = '#334155';
    optionsEl.innerHTML = '';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleAnswer(btn, opt));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedBtn, selectedVal) {
    if (answeredCurrent) return;
    answeredCurrent = true;
    attempted += 1;

    const q = questions[currentIdx];
    const allBtns = optionsEl.querySelectorAll('.option-btn');

    allBtns.forEach((b) => {
      b.disabled = true;
      if (b.textContent === q.answer) {
        b.classList.add('correct');
      }
    });

    if (selectedVal === q.answer) {
      score += 1;
      feedbackEl.textContent = 'Correct! ' + q.explanation;
      feedbackEl.style.color = '#15803d';
    } else {
      selectedBtn.classList.add('wrong');
      feedbackEl.textContent = 'Not quite. ' + q.explanation;
      feedbackEl.style.color = '#b91c1c';
    }

    scoreEl.textContent = String(score);
    totalEl.textContent = String(attempted);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIdx = (currentIdx + 1) % questions.length;
      renderQuestion();
    });
    renderQuestion();
  }

  // 5. Contact Form Validation & Mailto Handoff
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('studentName').value.trim();
      const email = document.getElementById('studentEmail').value.trim();
      const topic = document.getElementById('gradeTopic').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        formStatus.style.color = '#b91c1c';
        return;
      }

      const subject = encodeURIComponent(`[Maths Wale Sir] ${topic} - Query from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}
Email: ${email}
Topic: ${topic}

Message:
${message}`
      );

      formStatus.textContent = 'Opening your email client to send the message to Rahul Agrawal...';
      formStatus.style.color = '#15803d';
      window.location.href = `mailto:agrawal.rahul037@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
