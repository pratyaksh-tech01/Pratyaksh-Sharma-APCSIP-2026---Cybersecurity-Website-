const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const mobileToggle = document.getElementById('mobile-toggle');
const chatToggle = document.getElementById('chat-toggle');
const chatPanel = document.getElementById('chat-panel');
const chatClose = document.getElementById('chat-close');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatBody = document.getElementById('chat-body');
const mainNav = document.querySelector('.main-nav');
const scrollProgress = document.getElementById('scroll-progress');

const applyTheme = (theme) => {
  if (theme === 'light') {
    root.classList.add('light');
    localStorage.setItem('portfolio-theme', 'light');
  } else {
    root.classList.remove('light');
    localStorage.setItem('portfolio-theme', 'dark');
  }
};

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') applyTheme('light');
else applyTheme('dark');

themeToggle.addEventListener('click', () => {
  applyTheme(root.classList.contains('light') ? 'dark' : 'light');
});

mobileToggle.addEventListener('click', () => {
  mainNav.classList.toggle('mobile-open');
  if (mainNav.classList.contains('mobile-open')) {
    mainNav.style.display = 'flex';
    mainNav.style.position = 'absolute';
    mainNav.style.top = '78px';
    mainNav.style.left = '16px';
    mainNav.style.right = '16px';
    mainNav.style.padding = '18px';
    mainNav.style.background = 'rgba(15, 23, 42, 0.96)';
    mainNav.style.border = '1px solid rgba(148, 163, 184, 0.2)';
    mainNav.style.borderRadius = '18px';
    mainNav.style.flexDirection = 'column';
    mainNav.style.alignItems = 'flex-start';
  } else {
    mainNav.style.display = '';
    mainNav.style.position = '';
    mainNav.style.top = '';
    mainNav.style.left = '';
    mainNav.style.right = '';
    mainNav.style.padding = '';
    mainNav.style.background = '';
    mainNav.style.border = '';
    mainNav.style.borderRadius = '';
    mainNav.style.flexDirection = '';
    mainNav.style.alignItems = '';
  }
});

const addMessage = (text, sender = 'bot') => {
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
};

const quickReplies = {
  'Tell me about Pratyaksh Sharma': 'Pratyaksh Sharma is a cybersecurity and digital forensics enthusiast focused on OSINT, threat investigation, malware analysis, and practical learning through the UP Police APCSIP-2026 fellowship.',
  'What is APCSIP-2026?': 'APCSIP-2026 is the Amroha Police Cyber Security Internship Program, where participants learn OSINT, digital forensics, mobile investigations, SOC basics, and cybercrime investigation workflows.',
  'What cybersecurity domains does Pratyaksh focus on?': 'His focus includes OSINT, mobile forensics, CDR/IPDR analysis, malware analysis, cyber laws, SOC understanding, and financial fraud investigation basics.',
  'How can I contact Pratyaksh?': 'You can reach him through GitHub or LinkedIn. GitHub: github.com/pratyaksh-tech01 and LinkedIn: linkedin.com/in/pratyaksh-sharma-97a744390',
};

const sendPrompt = (prompt) => {
  addMessage(prompt, 'user');
  const response = quickReplies[prompt] || 'I am still learning more about Pratyaksh Sharma. You can connect with him via GitHub or LinkedIn for direct updates.';
  setTimeout(() => addMessage(response, 'bot'), 250);
};

chatToggle.addEventListener('click', () => {
  chatPanel.classList.toggle('open');
  if (chatPanel.classList.contains('open')) {
    chatInput.focus();
  }
});

chatClose.addEventListener('click', () => chatPanel.classList.remove('open'));

document.querySelectorAll('[data-prompt]').forEach((button) => {
  button.addEventListener('click', () => sendPrompt(button.dataset.prompt));
});

chatSend.addEventListener('click', () => {
  const value = chatInput.value.trim();
  if (!value) return;
  sendPrompt(value);
  chatInput.value = '';
});

chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    const value = chatInput.value.trim();
    if (!value) return;
    sendPrompt(value);
    chatInput.value = '';
  }
});

window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const percent = total > 0 ? (window.scrollY / total) * 100 : 0;
  scrollProgress.style.width = `${percent}%`;
});

const counters = document.querySelectorAll('[data-count]');
const animateCounter = (el) => {
  const target = Number(el.dataset.count);
  const suffix = target >= 10 ? '+' : '';
  let current = 0;
  const speed = 140;
  const timer = setInterval(() => {
    current += 1;
    el.textContent = `${current}${suffix}`;
    if (current >= target) {
      clearInterval(timer);
    }
  }, speed);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach((counter) => observer.observe(counter));
