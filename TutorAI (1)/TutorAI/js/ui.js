// ─────────────────────────────────────────
//  ui.js  —  All DOM / rendering functions
// ─────────────────────────────────────────

/**
 * Build the welcome card HTML for a given subject.
 * Called on page load and every time the user switches subject.
 */
function buildWelcomeCard(subject) {
  const prompts = SUBJECT_PROMPTS[subject] || [];

  const chips = prompts
    .map(p => `<button class="qchip" onclick="askQ('${p.prompt.replace(/'/g, "\\'")}')">${p.icon} ${p.label}</button>`)
    .join('');

  return `
    <div class="welcome-wrap" id="welcome">
      <div class="welcome-card">
        <div class="w-icon">🎓</div>
        <div class="w-title">Hi Jihad, ready to learn?</div>
        <p class="w-sub">Ask me any ${subject} question and I'll walk you through it step by step — building real understanding, not just giving answers.</p>
        <div class="quick-grid">${chips}</div>
      </div>
    </div>`;
}

/**
 * Show (or replace) the welcome screen with subject-specific prompts.
 */
function renderWelcome(subject) {
  const chat = document.getElementById('chat');
  const existing = document.getElementById('welcome');
  if (existing) existing.remove();

  // Only show welcome if chat is empty
  if (chat.children.length === 0) {
    chat.insertAdjacentHTML('afterbegin', buildWelcomeCard(subject));
  }
}

/**
 * Auto-grow the textarea as the user types.
 */
function grow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 110) + 'px';
}

/**
 * Add a message bubble to the chat.
 * role: 'user' | 'ai'
 * html: already-formatted HTML string
 */
function addMsg(role, html) {
  // Remove welcome screen on first message
  const welcome = document.getElementById('welcome');
  if (welcome) welcome.remove();

  const chat = document.getElementById('chat');
  const row = document.createElement('div');
  row.className = 'msg-row ' + (role === 'user' ? 'user' : 'ai');

  const av = document.createElement('div');
  av.className = 'msg-av';
  av.textContent = role === 'user' ? 'JHH' : '🎓';

  const bub = document.createElement('div');
  bub.className = 'msg-bub';
  bub.innerHTML = html;

  row.appendChild(av);
  row.appendChild(bub);
  chat.appendChild(row);
  chat.scrollTop = chat.scrollHeight;
}

/**
 * Show the animated typing indicator.
 */
function showTyping() {
  const welcome = document.getElementById('welcome');
  if (welcome) welcome.remove();

  const chat = document.getElementById('chat');
  const row = document.createElement('div');
  row.className = 'typing-row';
  row.id = 'typing';
  row.innerHTML = `
    <div class="typing-av">🎓</div>
    <div class="msg-bub" style="background:#fff;border:1px solid rgba(0,0,0,0.07);padding:14px 16px;">
      <div class="dots">
        <span></span><span></span><span></span>
      </div>
    </div>`;
  chat.appendChild(row);
  chat.scrollTop = chat.scrollHeight;
}

/**
 * Remove the typing indicator.
 */
function removeTyping() {
  const t = document.getElementById('typing');
  if (t) t.remove();
}

/**
 * Show an error banner that disappears after 7 seconds.
 */
function showErr(msg) {
  document.getElementById('err-wrap').innerHTML =
    `<div class="err-box">
      <i class="ti ti-alert-circle" style="font-size:16px;flex-shrink:0;"></i>
      ${msg}
    </div>`;
  setTimeout(() => {
    document.getElementById('err-wrap').innerHTML = '';
  }, 7000);
}

// ── Text Formatters ──────────────────────

function escHTML(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatUser(text) {
  return '<p>' + escHTML(text).replace(/\n/g, '<br>') + '</p>';
}

function formatAI(text) {
  let h = escHTML(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Turn numbered steps (1. 2. 3.) into styled step blocks
  h = h.replace(
    /(?:^|\n)(\d+)\.\s+([^\n]+)/g,
    (_, n, body) =>
      `<div class="step-block"><div class="step-label">Step ${n}</div>${body}</div>`
  );

  // Wrap remaining text in paragraphs
  h = '<p>' + h.replace(/\n\n+/g, '</p><p>').replace(/\n/g, '<br>') + '</p>';
  return h;
}

function formatCantAnswer(reason) {
  return `
    <div class="cant-box">
      <div class="cant-title">⚠️ I can't help with that</div>
      ${escHTML(reason)}
    </div>`;
}
