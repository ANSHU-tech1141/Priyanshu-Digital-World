
document.documentElement.classList.add("js-ready");

// ======================================
// EMAILJS INITIALIZATION
// ======================================

(function () {
  if (window.emailjs) {
    window.emailjs.init({
      publicKey: "WT1Bhy1OVFSoKbalc"
    });
  }
})();

// ======================================
// PROFESSIONAL SVG ICONS
// ======================================

function getIcon(name) {
  const icons = {
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16"/>',
    zap: '<path d="m13 2-3 9h8L9 22l3-9H4z"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.5-2 5-2 5s3.5-.5 5-2c1-1 1.5-2.5.5-3.5s-2.5-.5-3.5.5ZM12 15l-3-3a22 22 0 0 1 2-3.5C14.5 4 19 3 21 3c0 2-1 6.5-5.5 10A22 22 0 0 1 12 15Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
    mute: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m17 9 5 6m0-6-5 6"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    recording: '<circle cx="12" cy="12" r="8"/>'
  };

  return `
    <svg viewBox="0 0 24 24"
      width="17" height="17"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true">
      ${icons[name] || ""}
    </svg>
  `;
}

// ======================================
// FOOTER YEAR
// ======================================

const year = new Date().getFullYear();
const yearElement = document.getElementById("year");
const footerYear = document.getElementById("footer-year");

if (yearElement) yearElement.textContent = year;
if (footerYear) footerYear.textContent = year;

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  function closeMenu() {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }

  function openMenu() {
    nav.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
    document.body.classList.add("menu-open");
  }

  menuToggle.addEventListener("click", () => {
    nav.classList.contains("open") ? closeMenu() : openMenu();
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

// ======================================
// REVEAL SECTIONS
// ======================================

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => {
    revealObserver.observe(el);
  });
} else {
  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("visible");
  });
}

// ======================================
// POINTER GLOW
// ======================================

const glow = document.querySelector(".cursor-glow");

if (glow) {
  window.addEventListener("pointermove", e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

// ======================================
// THREE.JS SCENE
// ======================================

async function initThreeScene() {
  const host = document.getElementById("three-scene");
  if (!host) return;

  try {
    const THREE = await import(
      "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
    );

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      host.clientWidth / host.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0.2, 8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);

    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));

    const key = new THREE.PointLight(0xff453d, 36, 18);
    key.position.set(2.4, 2.5, 3);
    scene.add(key);

    const fill = new THREE.PointLight(0x5c2734, 22, 20);
    fill.position.set(-3, -1, 1);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    const poly = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.75, 1),
      new THREE.MeshStandardMaterial({
        color: 0x8e2526,
        metalness: 0.72,
        roughness: 0.24,
        wireframe: true,
        transparent: true,
        opacity: 0.72
      })
    );

    group.add(poly);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.12, 2),
      new THREE.MeshStandardMaterial({
        color: 0x261216,
        metalness: 0.8,
        roughness: 0.32,
        transparent: true,
        opacity: 0.8
      })
    );

    group.add(inner);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.006, 8, 180),
      new THREE.MeshBasicMaterial({
        color: 0xf04b43,
        transparent: true,
        opacity: 0.48
      })
    );

    ring.rotation.x = 1.12;
    ring.rotation.y = 0.25;
    group.add(ring);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.004, 8, 180),
      new THREE.MeshBasicMaterial({
        color: 0x9d5555,
        transparent: true,
        opacity: 0.35
      })
    );

    ring2.rotation.x = 0.45;
    ring2.rotation.y = -0.55;
    group.add(ring2);

    const particles = new THREE.BufferGeometry();
    const count = 650;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }

    particles.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const stars = new THREE.Points(
      particles,
      new THREE.PointsMaterial({
        color: 0xffb2a9,
        size: 0.018,
        transparent: true,
        opacity: 0.65
      })
    );

    scene.add(stars);

    let targetX = 0;
    let targetY = 0;

    window.addEventListener("pointermove", e => {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.28;
      targetX = (e.clientY / window.innerHeight - 0.5) * 0.2;
    }, { passive: true });

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const t = clock.getElapsedTime();

      group.rotation.y +=
        (targetY + t * 0.045 - group.rotation.y) * 0.018;

      group.rotation.x +=
        (targetX + Math.sin(t * 0.24) * 0.08 - group.rotation.x) * 0.018;

      ring.rotation.z = t * 0.08;
      stars.rotation.y = t * 0.006;

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener("resize", () => {
      const w = host.clientWidth;
      const h = host.clientHeight;

      if (!w || !h) return;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

  } catch (error) {
    console.warn("Three.js could not load.", error);
    host.classList.add("three-unavailable");
  }
}

initThreeScene();

// ======================================
// PRIYANSHU AI CHATBOT
// ======================================

const panel = document.getElementById("chat-panel");
const launcher = document.getElementById("chat-launcher");
const closeChat = document.getElementById("chat-close");
const messages = document.getElementById("chat-messages");
const input = document.getElementById("chat-input");
const chatForm = document.getElementById("chat-form");
const sendButton = chatForm?.querySelector("button");

if (
  panel && launcher && closeChat &&
  messages && input && chatForm && sendButton
) {
  const WELCOME_MESSAGE =
    "Welcome to Priyanshu Digital World. I'm your AI assistant. How can I help you today?";

  const STORAGE_KEY = "priyanshu_ai_chat_history_v1";

  let conversation = [];
  let sessions = [];
  let currentSessionId = null;
  let isSending = false;

  // CHATBOT CSS
  const chatStyles = document.createElement("style");

  chatStyles.textContent = `
    .chat-toolbar {
      display:flex;
      align-items:center;
      justify-content:space-between;
      flex-wrap:wrap;
      gap:8px;
      padding:9px 12px;
      background:#111117;
      border-bottom:1px solid rgba(255,255,255,.08);
    }

    .chat-toolbar button,
    .chat-message-actions button {
      border:1px solid rgba(255,70,70,.3);
      background:#1c1c24;
      color:#eee;
      padding:7px 11px;
      border-radius:8px;
      font-size:11px;
      cursor:pointer;
      transition:.2s;
    }

    .chat-toolbar button:hover,
    .chat-message-actions button:hover {
      background:#351719;
      border-color:#ff5555;
    }

    .chat-toolbar button:disabled,
    .chat-message-actions button:disabled {
      opacity:.4;
      cursor:not-allowed;
    }

    .chat-history-box {
      display:none;
      max-height:180px;
      overflow-y:auto;
      padding:8px 12px;
      background:#17171e;
      border-bottom:1px solid rgba(255,255,255,.08);
    }

    .chat-history-box.visible {
      display:block;
    }

    .chat-history-item {
      display:block;
      width:100%;
      text-align:left;
      padding:9px;
      margin:4px 0;
      border:0;
      border-radius:7px;
      background:#22222a;
      color:#eee;
      font-size:12px;
      cursor:pointer;
      overflow:hidden;
      text-overflow:ellipsis;
      white-space:nowrap;
    }

    .chat-history-item:hover {
      background:#3a2024;
    }

    .chat-history-empty {
      color:#999;
      font-size:12px;
      padding:8px;
    }

    .chat-typing {
      display:flex;
      align-items:center;
      gap:5px;
      min-width:48px;
    }

    .chat-typing span {
      width:6px;
      height:6px;
      border-radius:50%;
      background:#ff5555;
      animation:priyanshuTyping .7s infinite alternate;
    }

    .chat-typing span:nth-child(2) { animation-delay:.2s; }
    .chat-typing span:nth-child(3) { animation-delay:.4s; }

    @keyframes priyanshuTyping {
      to { opacity:.25; transform:translateY(-4px); }
    }

    .chat-message-content {
      line-height:1.65;
      overflow-wrap:anywhere;
    }

    .chat-message-content h3 {
      font-size:14px;
      color:#ff7777;
      margin:10px 0 5px;
    }

    .chat-message-content p { margin:5px 0; }

    .chat-message-content ul {
      padding-left:20px;
      margin:7px 0;
    }

    .chat-message-content li { margin:4px 0; }

    .chat-message-content code {
      background:#29232a;
      color:#ffaaaa;
      padding:2px 5px;
      border-radius:4px;
      font-size:12px;
    }

    .chat-message-content pre {
      white-space:pre-wrap;
      overflow-wrap:anywhere;
      background:#09090d;
      border:1px solid #ffffff18;
      padding:10px;
      border-radius:8px;
      margin:8px 0;
      font-size:12px;
    }

    .chat-message-content pre code {
      background:transparent;
      padding:0;
      color:#eee;
    }

    .chat-message-actions {
      display:flex;
      gap:7px;
      margin-top:8px;
      flex-wrap:wrap;
    }

    .chat-message-actions button { padding:5px 9px; }

    .chat-message-time {
      display:block;
      margin-top:5px;
      color:#999;
      font-size:10px;
      opacity:.75;
    }
  `;

  document.head.appendChild(chatStyles);

  // CHAT TOOLBAR
  const toolbar = document.createElement("div");
  toolbar.className = "chat-toolbar";

  const newChatButton = document.createElement("button");
  newChatButton.type = "button";
  newChatButton.textContent = "+ New Chat";

  const historyButton = document.createElement("button");
  historyButton.type = "button";
  historyButton.textContent = "Chat History";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete Chat";

  toolbar.append(newChatButton, historyButton, deleteButton);

  const historyBox = document.createElement("div");
  historyBox.className = "chat-history-box";

  const chatHead = panel.querySelector(".chat-head");

  if (chatHead) {
    chatHead.insertAdjacentElement("afterend", toolbar);
    toolbar.insertAdjacentElement("afterend", historyBox);
  }

  // LOAD HISTORY
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    if (Array.isArray(saved)) {
      sessions = saved.filter(session =>
        session &&
        typeof session.id === "string" &&
        Array.isArray(session.messages)
      ).slice(0, 10);
    }
  } catch (error) {
    console.warn("Chat history could not be loaded.", error);
    sessions = [];
  }

  // SAVE HISTORY
  function saveHistory() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(sessions.slice(0, 10))
      );
    } catch (error) {
      console.warn("Chat history could not be saved.", error);
    }
  }

  function getCurrentSession() {
    return sessions.find(session => session.id === currentSessionId);
  }

  function saveCurrentSession() {
    const session = getCurrentSession();
    if (!session) return;

    session.messages = conversation.slice(-30);
    session.updatedAt = Date.now();

    const firstQuestion = conversation.find(
      message => message.role === "user"
    );

    if (firstQuestion) {
      session.title = firstQuestion.content.slice(0, 35);
    }

    sessions.sort((a, b) => b.updatedAt - a.updatedAt);
    sessions = sessions.slice(0, 10);

    saveHistory();
    renderHistory();
  }

  // CREATE SESSION
  function createSession() {
    const session = {
      id: String(Date.now()) + Math.random().toString(16).slice(2),
      title: "New conversation",
      messages: [],
      updatedAt: Date.now()
    };

    sessions.unshift(session);
    sessions = sessions.slice(0, 10);

    currentSessionId = session.id;
    conversation = [];

    saveHistory();
    renderConversation();
    renderHistory();
  }

  function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  // MESSAGE FORMATTING
  function formatMessage(text, container) {
    const lines = String(text).split("\n");

    let list = null;
    let codeBlock = false;
    let codeLines = [];

    function closeList() {
      if (list) {
        container.appendChild(list);
        list = null;
      }
    }

    function inlineFormat(text, parent) {
      const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

      parts.forEach(part => {
        if (part.startsWith("`") && part.endsWith("`")) {
          const code = document.createElement("code");
          code.textContent = part.slice(1, -1);
          parent.appendChild(code);
        } else if (part.startsWith("**") && part.endsWith("**")) {
          const strong = document.createElement("strong");
          strong.textContent = part.slice(2, -2);
          parent.appendChild(strong);
        } else {
          parent.appendChild(document.createTextNode(part));
        }
      });
    }

    lines.forEach(line => {
      if (line.trim().startsWith("```")) {
        closeList();

        if (codeBlock) {
          const pre = document.createElement("pre");
          const code = document.createElement("code");
          code.textContent = codeLines.join("\n");
          pre.appendChild(code);
          container.appendChild(pre);

          codeBlock = false;
          codeLines = [];
        } else {
          codeBlock = true;
        }
        return;
      }

      if (codeBlock) {
        codeLines.push(line);
        return;
      }

      if (!line.trim()) {
        closeList();
        return;
      }

      if (line.startsWith("### ")) {
        closeList();
        const heading = document.createElement("h3");
        inlineFormat(line.slice(4), heading);
        container.appendChild(heading);
        return;
      }

      if (/^[-*]\s+/.test(line)) {
        if (!list) list = document.createElement("ul");

        const item = document.createElement("li");
        inlineFormat(line.replace(/^[-*]\s+/, ""), item);
        list.appendChild(item);
        return;
      }

      closeList();

      const paragraph = document.createElement("p");
      inlineFormat(line, paragraph);
      container.appendChild(paragraph);
    });

    closeList();

    if (codeBlock) {
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = codeLines.join("\n");
      pre.appendChild(code);
      container.appendChild(pre);
    }
  }

  // ADD MESSAGE
  function addMessage(text, type, options = {}) {
    const el = document.createElement("div");

    el.className = type === "user" ? "user-message" : "bot-message";

    if (type === "bot") {
      const content = document.createElement("div");
      content.className = "chat-message-content";

      formatMessage(text, content);
      el.appendChild(content);

      if (options.actions !== false) {
        const actions = document.createElement("div");
        actions.className = "chat-message-actions";

        const copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.textContent = "Copy";

        copyButton.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(text);
            copyButton.textContent = "Copied!";

            setTimeout(() => {
              copyButton.textContent = "Copy";
            }, 1500);
          } catch {
            copyButton.textContent = "Copy unavailable";
          }
        });

        actions.appendChild(copyButton);

        if (options.regenerate) {
          const regenerateButton = document.createElement("button");
          regenerateButton.type = "button";
          regenerateButton.textContent = "Regenerate";
          regenerateButton.addEventListener("click", regenerateAnswer);
          actions.appendChild(regenerateButton);
        }

        el.appendChild(actions);
      }
    } else {
      el.textContent = text;
    }

    const timestamp = document.createElement("span");
    timestamp.className = "chat-message-time";
    timestamp.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    el.appendChild(timestamp);
    messages.appendChild(el);
    scrollToBottom();

    return el;
  }

  // TYPING ANIMATION
  function showTyping() {
    const el = document.createElement("div");
    el.className = "bot-message";

    const dots = document.createElement("div");
    dots.className = "chat-typing";
    dots.innerHTML = "<span></span><span></span><span></span>";

    el.appendChild(dots);
    messages.appendChild(el);
    scrollToBottom();

    return el;
  }

  // RENDER CONVERSATION
  function renderConversation() {
    messages.innerHTML = "";

    addMessage(WELCOME_MESSAGE, "bot", { actions: false });

    conversation.forEach((message, index) => {
      addMessage(
        message.content,
        message.role === "user" ? "user" : "bot",
        {
          regenerate:
            message.role === "assistant" &&
            index === conversation.length - 1
        }
      );
    });
  }

  // CHAT HISTORY
  function renderHistory() {
    historyBox.innerHTML = "";

    const savedSessions = sessions.filter(session =>
      session.messages && session.messages.length > 0
    );

    if (savedSessions.length === 0) {
      const empty = document.createElement("div");
      empty.className = "chat-history-empty";
      empty.textContent = "No previous chats yet.";
      historyBox.appendChild(empty);
      return;
    }

    savedSessions.forEach(session => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chat-history-item";
      button.textContent = session.title || "Conversation";

      button.addEventListener("click", () => {
        if (isSending) return;

        currentSessionId = session.id;
        conversation = session.messages.slice();
        historyBox.classList.remove("visible");
        renderConversation();
      });

      historyBox.appendChild(button);
    });
  }

  // OPEN / CLOSE CHAT
  function setChatOpen(open) {
    panel.classList.toggle("open", open);
    panel.setAttribute("aria-hidden", String(!open));

    if (open) setTimeout(() => input.focus(), 180);
  }

  launcher.addEventListener("click", () => {
    setChatOpen(!panel.classList.contains("open"));
  });

  closeChat.addEventListener("click", () => setChatOpen(false));

  // NEW CHAT
  newChatButton.addEventListener("click", () => {
    if (isSending) return;

    createSession();
    historyBox.classList.remove("visible");
    input.value = "";
    input.focus();
  });

  // HISTORY
  historyButton.addEventListener("click", () => {
    historyBox.classList.toggle("visible");
    renderHistory();
  });

  // DELETE CHAT
  deleteButton.addEventListener("click", () => {
    if (isSending) return;

    const confirmed = window.confirm("Delete this conversation?");
    if (!confirmed) return;

    sessions = sessions.filter(
      session => session.id !== currentSessionId
    );

    saveHistory();
    createSession();
    historyBox.classList.remove("visible");
  });

  // BUSY STATE
  function setBusy(busy) {
    isSending = busy;

    input.disabled = busy;
    sendButton.disabled = busy;
    newChatButton.disabled = busy;
    historyButton.disabled = busy;
    deleteButton.disabled = busy;
  }

  // API REQUEST
  async function requestAnswer() {
    setBusy(true);
    const pending = showTyping();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: conversation.slice(-10)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Server error");
      }

      const reply = String(data.reply || "No reply received.");

      pending.remove();

      conversation.push({
        role: "assistant",
        content: reply
      });

      if (conversation.length > 30) {
        conversation = conversation.slice(-30);
      }

      saveCurrentSession();
      renderConversation();

    } catch (error) {
      console.error("CHATBOT ERROR:", error);
      pending.textContent = "Sorry! " + error.message;
    } finally {
      setBusy(false);
      input.focus();
      scrollToBottom();
    }
  }

  // SEND MESSAGE
  async function sendQuestion(question) {
    const clean = question.trim().slice(0, 1000);

    if (!clean || isSending) return;

    if (!currentSessionId) createSession();

    conversation.push({
      role: "user",
      content: clean
    });

    addMessage(clean, "user");
    input.value = "";

    saveCurrentSession();
    await requestAnswer();
  }

  // REGENERATE
  async function regenerateAnswer() {
    if (isSending) return;

    if (
      conversation.length === 0 ||
      conversation[conversation.length - 1].role !== "assistant"
    ) return;

    conversation.pop();
    saveCurrentSession();
    renderConversation();

    await requestAnswer();
  }

  // CHAT FORM
  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendQuestion(input.value);
  });

  // START
  createSession();
}

// ======================================
// SMART ASSISTANT SUGGESTIONS
// ======================================

const quickQuestions = document.querySelector(".quick-questions");

if (quickQuestions) {
  const suggestions = [
    ["code", "About Priyanshu", "Tell me about Priyanshu"],
    ["zap", "My Skills", "What skills does Priyanshu have?"],
    ["rocket", "My Projects", "Show me Priyanshu's projects"],
    ["mail", "Contact Me", "How can I contact Priyanshu?"]
  ];

  quickQuestions.innerHTML = "";

  suggestions.forEach(([icon, title, question]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `${getIcon(icon)} <span>${title}</span>`;
    button.dataset.question = question;

    button.addEventListener("click", () => {
      const chatInput = document.getElementById("chat-input");
      const chatForm = document.getElementById("chat-form");

      if (chatInput && chatForm && !chatInput.disabled) {
        chatInput.value = question;
        chatForm.requestSubmit();
      }
    });

    quickQuestions.appendChild(button);
  });
}

// ======================================
// PRIYANSHU AI - VOICE ASSISTANT
// ======================================

(() => {
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  if (!chatForm || !chatInput || !chatMessages) return;

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  let recognition = null;
  let voiceEnabled = true;
  let isListening = false;
  let lastSpokenText = "";
  let pauseTimer = null;
  let speechVersion = 0;

  // MICROPHONE
  const micButton = document.createElement("button");
  micButton.type = "button";
  micButton.className = "voice-mic-button";
  micButton.innerHTML = getIcon("mic");
  micButton.title = "Speak your message";
  micButton.setAttribute("aria-label", "Start voice input");

  // VOICE ON/OFF
  const voiceButton = document.createElement("button");
  voiceButton.type = "button";
  voiceButton.className = "voice-toggle-button";
  voiceButton.innerHTML = getIcon("volume");
  voiceButton.title = "Voice replies ON";
  voiceButton.setAttribute("aria-label", "Toggle voice replies");

  // STOP
  const stopButton = document.createElement("button");
  stopButton.type = "button";
  stopButton.className = "voice-stop-button";
  stopButton.innerHTML = getIcon("stop");
  stopButton.title = "Stop voice";
  stopButton.setAttribute("aria-label", "Stop speaking");

  // LANGUAGE
  const languageSelect = document.createElement("select");
  languageSelect.className = "voice-language-select";
  languageSelect.innerHTML = `
    <option value="en-IN">English</option>
    <option value="hi-IN">Hindi</option>
  `;
  languageSelect.title = "Select voice language";

  chatForm.append(
    languageSelect,
    micButton,
    voiceButton,
    stopButton
  );

  // VOICE STYLES
  const style = document.createElement("style");

  style.textContent = `
    .voice-mic-button,
    .voice-toggle-button,
    .voice-stop-button {
      display:flex;
      align-items:center;
      justify-content:center;
      flex-shrink:0;
      min-width:35px;
      height:35px;
      border:1px solid rgba(255,80,80,.3);
      border-radius:9px;
      background:#21191d;
      color:white;
      cursor:pointer;
      transition:.2s;
    }

    .voice-mic-button svg,
    .voice-toggle-button svg,
    .voice-stop-button svg {
      width:17px;
      height:17px;
    }

    .voice-mic-button:hover,
    .voice-toggle-button:hover,
    .voice-stop-button:hover {
      background:#492126;
      transform:scale(1.05);
    }

    .voice-mic-button.listening {
      background:#8e2020;
      border-color:#ff5555;
      animation:voicePulse 1s infinite;
    }

    @keyframes voicePulse {
      50% {
        box-shadow:0 0 12px rgba(255,70,70,.65);
      }
    }

    .voice-mic-button:disabled {
      opacity:.45;
      cursor:not-allowed;
    }

    @media(max-width:600px) {
      .voice-mic-button,
      .voice-toggle-button,
      .voice-stop-button {
        min-width:31px;
        height:34px;
      }
    }
  `;

  document.head.appendChild(style);

  // STOP SPEECH
  function stopSpeech() {
    speechVersion++;

    if (pauseTimer) {
      clearTimeout(pauseTimer);
      pauseTimer = null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  // CLEAN SPEECH TEXT
  function cleanSpeechText(text) {
    return String(text)
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "")
      .replace(/[#*_`~]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3000);
  }

  // SPEAK WITH PAUSES
  function speakReply(text) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;

    const cleanText = cleanSpeechText(text);
    if (!cleanText) return;

    stopSpeech();

    const currentVersion = speechVersion;

    const sentences = cleanText
      .split(/(?<=[.!?;:।])\s*/)
      .map(part => part.trim())
      .filter(Boolean);

    let index = 0;

    const voices = window.speechSynthesis.getVoices();

    const selectedVoice =
      voices.find(v =>
        v.lang.toLowerCase() === languageSelect.value.toLowerCase()
      ) ||
      voices.find(v =>
        v.lang.toLowerCase().startsWith(languageSelect.value.slice(0, 2))
      );

    function speakNext() {
      if (
        !voiceEnabled ||
        currentVersion !== speechVersion ||
        index >= sentences.length
      ) return;

      const sentence = sentences[index++];
      const speech = new SpeechSynthesisUtterance(sentence);

      speech.lang = languageSelect.value;
      speech.rate = 1;
      speech.pitch = 1;

      if (selectedVoice) speech.voice = selectedVoice;

      speech.onend = () => {
        if (
          index < sentences.length &&
          currentVersion === speechVersion
        ) {
          pauseTimer = setTimeout(() => {
            pauseTimer = null;
            speakNext();
          }, 2000);
        }
      };

      speech.onerror = event => {
        console.warn("Speech error:", event.error);
      };

      window.speechSynthesis.speak(speech);
    }

    speakNext();
  }

  // VOICE ON/OFF
  voiceButton.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;

    voiceButton.innerHTML = voiceEnabled
      ? getIcon("volume")
      : getIcon("mute");

    voiceButton.title = voiceEnabled
      ? "Voice replies ON"
      : "Voice replies OFF";

    if (!voiceEnabled) stopSpeech();
  });

  // STOP BUTTON
  stopButton.addEventListener("click", stopSpeech);

  // MICROPHONE SUPPORT
  if (!SpeechRecognition) {
    micButton.disabled = true;
    micButton.title = "Speech recognition is not supported in this browser";
  } else {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      micButton.classList.add("listening");
      micButton.innerHTML = getIcon("recording");
      micButton.title = "Listening...";
    };

    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      chatInput.value = transcript;
      chatInput.focus();
      chatForm.requestSubmit();
    };

    recognition.onerror = event => {
      console.warn("Microphone error:", event.error);

      if (event.error === "not-allowed") {
        alert("Microphone permission allow karo.");
      } else if (event.error === "no-speech") {
        console.log("No speech detected.");
      }
    };

    recognition.onend = () => {
      isListening = false;
      micButton.classList.remove("listening");
      micButton.innerHTML = getIcon("mic");
      micButton.title = "Speak your message";
    };

    micButton.addEventListener("click", () => {
      if (isListening) {
        recognition.stop();
        return;
      }

      try {
        recognition.lang = languageSelect.value;
        recognition.start();
      } catch (error) {
        console.warn("Microphone could not start:", error);
      }
    });
  }

  // DETECT NEW AI REPLIES
  const observer = new MutationObserver(() => {
    const botMessages = chatMessages.querySelectorAll(".bot-message");
    const latestBotMessage = botMessages[botMessages.length - 1];

    if (!latestBotMessage) return;

    if (latestBotMessage.querySelector(".chat-typing")) return;

    const content = latestBotMessage.querySelector(".chat-message-content");
    if (!content) return;

    const reply = content.innerText.trim();

    if (!reply || reply === lastSpokenText) return;

    if (reply.startsWith("Welcome to Priyanshu Digital World")) return;

    lastSpokenText = reply;
    speakReply(reply);
  });

  observer.observe(chatMessages, {
    childList: true,
    subtree: true
  });
})();

// ======================================
// CONTACT FORM - EMAILJS
// ======================================

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    if (!window.emailjs) {
      contactStatus.textContent = "Email service is not available. Please try again later.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    contactStatus.textContent = "Sending your message...";

    try {
      const templateParams = {
        name: document.getElementById("contact-name").value.trim(),
        email: document.getElementById("contact-email").value.trim(),
        message: document.getElementById("contact-message").value.trim()
      };

      await window.emailjs.send(
        "service_1osr3kb",
        "template_eg6l6ng",
        templateParams
      );

      contactStatus.textContent =
        "Message sent successfully! Thank you for contacting me.";

      contactForm.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);

      contactStatus.textContent =
        "Message could not be sent. Please try again.";

    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send Message <span>↗</span>';
    }
  });
}

// ======================================
// PAGE LOADER
// ======================================

window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");

  if (loader) {
    loader.classList.add("hide");

    setTimeout(() => {
      loader.remove();
    }, 600);
  }
});
