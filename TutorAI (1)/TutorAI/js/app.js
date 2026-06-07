// ─────────────────────────────────────────
//  app.js  —  App state & event handlers
// ─────────────────────────────────────────

// ── State ──────────────────────────────
let subject       = 'Mathematics';
let history       = [];       // [{role, content}]
let busy          = false;
let currentSessId = null;     // ID of the active DB session

// ── Boot ───────────────────────────────
window.addEventListener('DOMContentLoaded', async () => {
  renderWelcome(subject);
  await loadHistoryPanel();
});

// ── Subject Switcher ───────────────────
function setSub(btn) {
  subject = btn.dataset.subject;
  document.getElementById('sub-pill').textContent = subject;
  document.querySelectorAll('.sbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Refresh welcome prompts if chat is empty
  const welcome = document.getElementById('welcome');
  if (welcome) {
    welcome.remove();
    document.getElementById('chat').insertAdjacentHTML('afterbegin', buildWelcomeCard(subject));
  }
}

// ── New Chat ───────────────────────────
function clearChat() {
  history       = [];
  currentSessId = null;
  const chat = document.getElementById('chat');
  chat.innerHTML = '';
  chat.insertAdjacentHTML('afterbegin', buildWelcomeCard(subject));
  document.getElementById('err-wrap').innerHTML = '';
  // deselect history items
  document.querySelectorAll('.hist-item').forEach(el => el.classList.remove('active'));
}

// ── Quick Prompt ───────────────────────
function askQ(question) {
  document.getElementById('q-in').value = question;
  send();
}

// ── Input helpers ──────────────────────
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    send();
  }
}

// ── Send Message ───────────────────────
async function send() {
  if (busy) return;

  const input    = document.getElementById('q-in');
  const question = input.value.trim();
  if (!question) return;

  input.value = '';
  input.style.height = 'auto';
  busy = true;
  document.getElementById('send-btn').disabled = true;

  addMsg('user', formatUser(question));
  history.push({ role: 'user', content: question });
  showTyping();

  try {
    const reply = await callTutorAPI(subject, history);
    removeTyping();

    if (reply.startsWith('CANNOT_ANSWER:')) {
      const reason = reply.replace('CANNOT_ANSWER:', '').trim();
      addMsg('ai', formatCantAnswer(reason));
    } else {
      addMsg('ai', formatAI(reply));
    }

    history.push({ role: 'assistant', content: reply });

    // ── Persist to IndexedDB ──
    if (!currentSessId) {
      // First message in this chat → create new session
      currentSessId = await saveSession(subject, question, history);
      await loadHistoryPanel();           // refresh sidebar list
    } else {
      await updateSession(currentSessId, history);
    }

  } catch (err) {
    removeTyping();
    history.pop();
    showErr('Could not reach TutorAI: ' + err.message);
  } finally {
    busy = false;
    document.getElementById('send-btn').disabled = false;
    document.getElementById('q-in').focus();
  }
}

// ── Load a past session into chat ───────
async function loadSession(id) {
  try {
    const sess = await getSession(id);
    if (!sess) return;

    // Switch state
    subject       = sess.subject;
    history       = sess.messages;
    currentSessId = sess.id;

    // Update subject pill + sidebar button
    document.getElementById('sub-pill').textContent = subject;
    document.querySelectorAll('.sbtn').forEach(b => {
      b.classList.toggle('active', b.dataset.subject === subject);
    });

    // Replay messages into chat
    const chat = document.getElementById('chat');
    chat.innerHTML = '';
    document.getElementById('err-wrap').innerHTML = '';

    for (const msg of history) {
      if (msg.role === 'user') {
        addMsg('user', formatUser(msg.content));
      } else {
        const content = msg.content || '';
        if (content.startsWith('CANNOT_ANSWER:')) {
          addMsg('ai', formatCantAnswer(content.replace('CANNOT_ANSWER:', '').trim()));
        } else {
          addMsg('ai', formatAI(content));
        }
      }
    }

    // Highlight active history item
    document.querySelectorAll('.hist-item').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.id) === id);
    });

  } catch (err) {
    showErr('Could not load session: ' + err.message);
  }
}

// ── Delete a session ────────────────────
async function removeSession(e, id) {
  e.stopPropagation();   // don't trigger loadSession
  await deleteSession(id);
  if (currentSessId === id) clearChat();
  await loadHistoryPanel();
}

// ── Render the history panel ────────────
async function loadHistoryPanel() {
  const panel = document.getElementById('history-list');
  if (!panel) return;

  try {
    const sessions = await getAllSessions();

    if (sessions.length === 0) {
      panel.innerHTML = '<p class="hist-empty">No history yet</p>';
      return;
    }

    panel.innerHTML = sessions.map(s => `
      <div class="hist-item ${s.id === currentSessId ? 'active' : ''}"
           data-id="${s.id}"
           onclick="loadSession(${s.id})">
        <span class="hist-subject">${subjectIcon(s.subject)}</span>
        <span class="hist-title">${escHTMLSafe(s.title)}</span>
        <button class="hist-del" onclick="removeSession(event, ${s.id})" title="Delete">
          <i class="ti ti-x"></i>
        </button>
      </div>`).join('');

  } catch (err) {
    panel.innerHTML = '<p class="hist-empty">Could not load history</p>';
  }
}

function subjectIcon(sub) {
  const icons = {
    'Mathematics': '∑', 'Physics': '⚛', 'Chemistry': '⚗',
    'Biology': '🧬', 'English': '✍', 'History': '📜', 'Computer Science': '💻'
  };
  return icons[sub] || '📚';
}

function escHTMLSafe(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
