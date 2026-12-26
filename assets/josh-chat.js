/* Josh, the practice's chat assistant. One script tag on a page adds the chat button.
   All text goes in through textContent, and only https links become links. */
(function () {
  var API = 'https://forms-robynmidgley.vercel.app/api/josh/chat';
  var GREETING = "Hi there! I'm Josh, Robyn Midgley's AI patient concierge. It's lovely to have you here. Are you looking for help with a hand or upper-limb problem, or would you like to book a consultation?";
  var KEY = 'josh-chat-v1';
  var WHATSAPP = 'Please WhatsApp the practice on +27 83 650 3022 and they’ll help you.';

  var css = '\
.jc-btn{position:fixed;right:20px;bottom:20px;z-index:9998;display:flex;align-items:center;gap:8px;background:#0C1A28;color:#fff;border:0;border-radius:999px;padding:13px 20px;font:600 15px/1 Inter,Arial,sans-serif;cursor:pointer;box-shadow:0 0 0 2px #fff,0 6px 20px rgba(12,26,40,.35)}\
.jc-btn:hover{background:#17293b}\
.jc-btn:focus-visible,.jc-x:focus-visible,.jc-send:focus-visible,.jc-pay:focus-visible{outline:3px solid #2FC7BF;outline-offset:2px}\
.jc-btn svg{width:18px;height:18px;fill:currentColor}\
.jc-panel{position:fixed;right:20px;bottom:20px;z-index:9999;width:380px;max-width:calc(100vw - 32px);height:600px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);display:flex;flex-direction:column;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 12px 44px rgba(12,26,40,.3);font:15px/1.45 Inter,Arial,sans-serif;color:#1B2523}\
.jc-panel[hidden],.jc-btn[hidden]{display:none}\
.jc-head{display:flex;align-items:center;gap:10px;background:#0C1A28;color:#fff;padding:12px 14px}\
.jc-head b{display:block;font-size:15px}\
.jc-head span{display:block;font-size:12px;color:#c4d0da}\
.jc-x{margin-left:auto;background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;width:36px;height:36px;border-radius:8px}\
.jc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#FBF9F5}\
.jc-m{max-width:86%;padding:9px 12px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere}\
.jc-m a{color:#1a6f69;text-decoration:underline}\
.jc-josh{align-self:flex-start;background:#fff;border:1px solid #E6E4DF;border-bottom-left-radius:4px}\
.jc-me{align-self:flex-end;background:#0C1A28;color:#fff;border-bottom-right-radius:4px}\
.jc-me a{color:#fff}\
.jc-dots{align-self:flex-start;color:#5b6a67;font-size:13px;padding:2px 4px}\
.jc-card{align-self:stretch;background:#fff;border:1px solid #E6E4DF;border-left:4px solid #F17F76;border-radius:10px;padding:12px}\
.jc-card b{display:block;margin-bottom:2px}\
.jc-card p{margin:0 0 10px;font-size:13px;color:#45524F}\
.jc-card.ok{border-left-color:#299F98}\
.jc-card.ok p{margin:0}\
.jc-pay{display:block;text-align:center;background:#D95F55;color:#fff!important;text-decoration:none!important;border-radius:8px;padding:11px;font-weight:600}\
.jc-pay:hover{background:#c5514a}\
.jc-form{display:flex;gap:8px;padding:10px;border-top:1px solid #E6E4DF;background:#fff}\
.jc-form textarea{flex:1;resize:none;border:1px solid #cfd4d2;border-radius:8px;padding:9px 10px;font:16px/1.3 Inter,Arial,sans-serif;color:#1B2523;background:#fff;max-height:110px}\
.jc-send{background:#0C1A28;color:#fff;border:0;border-radius:8px;padding:0 14px;font:600 14px Inter,Arial,sans-serif;cursor:pointer}\
.jc-send:disabled{opacity:.5;cursor:default}\
.jc-note{margin:0;padding:0 10px 8px;background:#fff;font-size:11px;color:#5b6a67}\
@media(max-width:520px){.jc-panel{right:0;bottom:0;width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0}.jc-btn{right:16px;bottom:16px}}\
@media(prefers-color-scheme:dark){.jc-panel{background:#14212e;color:#e8edf0}.jc-log{background:#0f1a25}.jc-josh,.jc-card{background:#1b2a39;border-color:#2c3e50}.jc-m a{color:#7fdcd6}.jc-me{background:#2b6f6a}.jc-form,.jc-note{background:#14212e;border-color:#2c3e50}.jc-form textarea{background:#0f1a25;color:#e8edf0;border-color:#2c3e50}.jc-send{background:#2b6f6a}.jc-card p,.jc-note,.jc-dots{color:#a8b5bf}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var btn = el('button', 'jc-btn');
  btn.type = 'button';
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></svg>';
  btn.appendChild(document.createTextNode('Chat with Josh'));

  var panel = el('div', 'jc-panel');
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Chat with Josh');

  var head = el('div', 'jc-head');
  var who = el('div');
  who.appendChild(el('b', '', 'Josh'));
  who.appendChild(el('span', '', "Robyn Midgley's AI assistant"));
  var close = el('button', 'jc-x', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close chat');
  head.appendChild(who);
  head.appendChild(close);

  var log = el('div', 'jc-log');
  log.setAttribute('aria-live', 'polite');

  var form = el('form', 'jc-form');
  var box = el('textarea');
  box.rows = 1;
  box.maxLength = 1000;
  box.placeholder = 'Type your message';
  box.setAttribute('aria-label', 'Your message');
  var send = el('button', 'jc-send', 'Send');
  form.appendChild(box);
  form.appendChild(send);

  var note = el('p', 'jc-note', 'Josh is an AI, not a clinician, and can’t give medical advice. Chats are kept for 90 days. Please don’t share card or medical aid details here.');

  panel.appendChild(head);
  panel.appendChild(log);
  panel.appendChild(form);
  panel.appendChild(note);
  document.body.appendChild(btn);
  document.body.appendChild(panel);

  // What's on screen is remembered for this tab only, so moving to another page keeps the chat.
  var state = { chat: null, items: [], open: false };
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  try { var saved = JSON.parse(sessionStorage.getItem(KEY)); if (saved && saved.items) state = saved; } catch (e) {}

  function fill(node, text) {
    node.textContent = '';
    var parts = text.replace(/\*\*/g, '').split(/(https:\/\/[^\s<>"')\]]+)/);
    parts.forEach(function (p, i) {
      if (i % 2 === 0) { if (p) node.appendChild(document.createTextNode(p)); return; }
      var trail = (p.match(/[.,;:!?]+$/) || [''])[0];
      var url = trail ? p.slice(0, -trail.length) : p;
      var a = el('a', '', url.replace(/^https:\/\/(www\.)?/, ''));
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      node.appendChild(a);
      if (trail) node.appendChild(document.createTextNode(trail));
    });
  }
  function atEnd() { log.scrollTop = log.scrollHeight; }
  function bubble(who, text) {
    var m = el('div', 'jc-m ' + (who === 'me' ? 'jc-me' : 'jc-josh'));
    fill(m, text);
    log.appendChild(m);
    atEnd();
    return m;
  }
  function card(c) {
    var d = el('div', 'jc-card' + (c.kind === 'booked' ? ' ok' : ''));
    var where = c.virtual ? 'Virtual consultation on Zoom' : 'Houghton Medical Suites';
    d.appendChild(el('b', '', c.when));
    if (c.kind === 'pay' && c.full) {
      var amt = 'R' + String(c.amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      d.appendChild(el('p', '', where + '. Held for 15 minutes. It is booked once your payment of ' + amt + ' comes through, and the Zoom link is in your confirmation email. With 24 hours’ notice it can be moved.'));
      var f = el('a', 'jc-pay', 'Pay ' + amt + ' securely');
      f.href = c.url;
      d.appendChild(f);
    } else if (c.kind === 'pay') {
      d.appendChild(el('p', '', where + '. Held for 15 minutes. The R500 deposit comes off your consultation fee. With 24 hours’ notice it can be moved or refunded; with less notice, or if you don’t arrive, the full fee applies.'));
      var a = el('a', 'jc-pay', 'Pay R500 deposit securely');
      a.href = c.url;
      d.appendChild(a);
    } else {
      d.appendChild(el('p', '', where + '. Booked. Your confirmation email is on its way.'));
    }
    log.appendChild(d);
    atEnd();
  }
  function draw() {
    log.textContent = '';
    bubble('josh', GREETING);
    state.items.forEach(function (it) { if (it.card) card(it.card); else bubble(it.who, it.text); });
  }

  function setOpen(open) {
    state.open = open;
    panel.hidden = !open;
    btn.hidden = open;
    save();
    if (open) { atEnd(); box.focus(); } else { btn.focus(); }
  }
  btn.addEventListener('click', function () { setOpen(true); });
  close.addEventListener('click', function () { setOpen(false); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
  });

  var sending = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = box.value.trim();
    if (!text || sending) return;
    sending = true;
    send.disabled = true;
    box.value = '';
    state.items.push({ who: 'me', text: text });
    bubble('me', text);
    save();

    var dots = el('div', 'jc-dots', 'Josh is typing…');
    log.appendChild(dots);
    atEnd();

    var current = null, currentItem = null, wrote = false;
    function drop() { if (dots.parentNode) dots.parentNode.removeChild(dots); }
    function handle(ev) {
      if (ev.t === 'text') {
        drop();
        if (!current) {
          currentItem = { who: 'josh', text: '' };
          state.items.push(currentItem);
          current = bubble('josh', '');
        }
        currentItem.text += ev.v;
        fill(current, currentItem.text);
        wrote = true;
        // A long reply stays at its first line, so nobody has to scroll back up to read it.
        if (current.offsetHeight < log.clientHeight) atEnd();
        else log.scrollTop = current.offsetTop - log.offsetTop - 8;
      } else if (ev.t === 'reset') {
        if (current) { state.items.pop(); log.removeChild(current); }
        current = currentItem = null;
      } else if (ev.t === 'break') {
        // Josh is looking something up, or carrying on in a new message.
        current = currentItem = null;
        if (!dots.parentNode) { log.appendChild(dots); atEnd(); }
      } else if (ev.t === 'card') {
        state.items.push({ card: ev.card });
        card(ev.card);
        log.appendChild(dots);
        atEnd();
      } else if (ev.t === 'done') {
        if (ev.chat) state.chat = ev.chat;
      }
    }
    function finish() {
      drop();
      sending = false;
      send.disabled = false;
      if (!wrote) bubble('josh', 'I’m sorry, I couldn’t reach the practice just now. ' + WHATSAPP);
      save();
      if (!panel.hidden) box.focus();
    }

    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat: state.chat, message: text }) })
      .then(function (res) {
        if (res.status === 409) { handle({ t: 'text', v: 'One moment, I’m still answering your last message. Please send that again in a few seconds.' }); return; }
        if (!res.ok || !res.body) return;
        var reader = res.body.getReader(), dec = new TextDecoder(), buf = '';
        function pump() {
          return reader.read().then(function (r) {
            buf += r.done ? '' : dec.decode(r.value, { stream: true });
            var lines = buf.split('\n');
            buf = lines.pop();
            lines.forEach(function (l) { if (l) { try { handle(JSON.parse(l)); } catch (x) {} } });
            if (!r.done) return pump();
          });
        }
        return pump();
      })
      .catch(function () {})
      .then(finish);
  });

  draw();
  panel.hidden = !state.open;
  btn.hidden = !!state.open;
})();
