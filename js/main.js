// ── Personalise these ─────────────────────────────────────────────────────────
const YOUR_NAME    = 'Your Name';
const YOUR_TAGLINE = 'Beginner developer building cool things with HTML, CSS & JavaScript.';

// ── Projects list — add your own! ─────────────────────────────────────────────
const projects = [
  {
    title: 'MyFirstApp',
    desc:  'Displays a personalised greeting using JavaScript DOM manipulation.',
    tag:   'JavaScript',
    link:  '#'
  },
  {
    title: 'To-Do List',
    desc:  'Add, complete, and remove tasks. Data saved to localStorage.',
    tag:   'JavaScript',
    link:  '#'
  },
  {
    title: 'Portfolio Site',
    desc:  'This site! Built with pure HTML, CSS, and vanilla JavaScript.',
    tag:   'HTML · CSS',
    link:  '#'
  },
];
const categories = [
  { name: 'News', icon: '📰', id: 'news' },
  { name: 'Entertainment', icon: '🎬', id: 'entertainment' },
  // ... 10 more categories
];

const sampleData = {
  news: [
    { title: 'Breaking News', desc: '...', tag: 'World' },
    // ... more articles
  ],
  entertainment: [
    // ...
  ],
};
// ── Render greeting ───────────────────────────────────────────────────────────
document.getElementById('name').textContent    = YOUR_NAME;
document.getElementById('tagline').textContent = YOUR_TAGLINE;

// ── Render project cards ──────────────────────────────────────────────────────
const grid = document.getElementById('project-grid');

projects.forEach(p => {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <h3><a href="${p.link}">${p.title}</a></h3>
    <p>${p.desc}</p>
    <span class="tag">${p.tag}</span>
  `;
  grid.appendChild(card);
});

// ── Set footer year automatically ─────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Smooth scroll for nav links ───────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
