document.getElementById('year').textContent = new Date().getFullYear();

const API = window.API_BASE_URL;

/* ---------------- Projects ---------------- */
async function loadProjects() {
  const statusEl = document.getElementById('projects-status');
  const grid = document.getElementById('projects-grid');

  try {
    const res = await fetch(`${API}/projects`);
    if (!res.ok) throw new Error(`Server responded ${res.status}`);
    const projects = await res.json();

    if (!projects.length) {
      statusEl.textContent = 'No projects yet — run "npm run seed" in /backend, or add one via the API.';
      return;
    }

    statusEl.remove();
    grid.innerHTML = projects.map(renderProjectCard).join('');
  } catch (err) {
    statusEl.textContent = `Couldn't load projects (${err.message}). Is the backend running at ${API}?`;
    statusEl.classList.add('status-msg--error');
  }
}

function renderProjectCard(p) {
  const statusClass = { shipped: 'badge--shipped', 'in-progress': 'badge--in-progress', archived: 'badge--archived' }[p.status] || '';
  const chips = (p.techStack || []).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('');
  const links = [
    p.liveUrl ? `<a href="${escapeAttr(p.liveUrl)}" target="_blank" rel="noopener">Live site →</a>` : '',
    p.repoUrl ? `<a href="${escapeAttr(p.repoUrl)}" target="_blank" rel="noopener">Source →</a>` : '',
  ].join('');

  return `
    <article class="card">
      <div class="card__top">
        <h3>${escapeHtml(p.title)}</h3>
        <span class="badge ${statusClass}">${escapeHtml(p.status || '')}</span>
      </div>
      <p>${escapeHtml(p.summary)}</p>
      <div class="card__meta">${chips}</div>
      ${links ? `<div class="card__links">${links}</div>` : ''}
    </article>
  `;
}

/* ---------------- Skills ---------------- */
async function loadSkills() {
  const statusEl = document.getElementById('skills-status');
  const container = document.getElementById('skills-groups');

  try {
    const res = await fetch(`${API}/skills`);
    if (!res.ok) throw new Error(`Server responded ${res.status}`);
    const skills = await res.json();

    if (!skills.length) {
      statusEl.textContent = 'No skills yet — run "npm run seed" in /backend, or add one via the API.';
      return;
    }

    statusEl.remove();
    const groups = groupBy(skills, 'category');
    container.innerHTML = Object.entries(groups)
      .map(([category, items]) => `
        <div class="skill-group">
          <h3>${escapeHtml(category)}</h3>
          ${items.map(renderSkillRow).join('')}
        </div>
      `)
      .join('');
  } catch (err) {
    statusEl.textContent = `Couldn't load skills (${err.message}). Is the backend running at ${API}?`;
    statusEl.classList.add('status-msg--error');
  }
}

function renderSkillRow(s) {
  const pct = Math.max(0, Math.min(5, s.level)) * 20;
  return `
    <div class="skill-row">
      <span>${escapeHtml(s.name)}</span>
      <span class="skill-bar"><span class="skill-bar__fill" style="width:${pct}%"></span></span>
    </div>
  `;
}

function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = item[key] || 'other';
    (acc[k] = acc[k] || []).push(item);
    return acc;
  }, {});
}

/* ---------------- Contact form ---------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = 'Sending…';
    statusEl.className = 'status-msg';

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json();

      if (!res.ok) throw new Error(body.error || 'Failed to send message');

      statusEl.textContent = 'Message sent — thanks! I\u2019ll get back to you soon.';
      statusEl.className = 'status-msg status-msg--success';
      form.reset();
    } catch (err) {
      statusEl.textContent = err.message;
      statusEl.className = 'status-msg status-msg--error';
    }
  });
}

/* ---------------- utils ---------------- */
function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
function escapeAttr(str = '') {
  return escapeHtml(str);
}

loadProjects();
loadSkills();
initContactForm();
