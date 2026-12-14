/* Automation Studio intake. No innerHTML anywhere: all user text goes through textContent. */
(function () {
  'use strict';
  var SPEC = window.INTAKE_SPEC;
  var STEPS = SPEC.steps;
  var REVIEW = STEPS.length, DONE = STEPS.length + 1;
  var DRAFT_KEY = 'email-automation-quote-brief-generic-v2';
  var EXCLUSIVE = ['not_sure', 'none'];
  var EMAIL_RE = /^[^\s@<>"',;:()\[\]\\]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

  var QUESTIONS = {};
  STEPS.forEach(function (s, si) { s.questions.forEach(function (q) { q.step = si; QUESTIONS[q.id] = q; }); });

  var state = { answers: {}, step: 0, idem: newKey(), submitted: null, returnToReview: false, savedAt: null };
  var errors = {};
  var storageOk = true;
  var saveTimer = null, dirty = false;
  
  // ---------------------------------------------------------------- helpers
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === false || v == null) return;
      if (k === 'text') el.textContent = v;
      else if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return el;
  }
  function $(id) { return document.getElementById(id); }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  function newKey() {
    var a = new Uint8Array(18);
    crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function isVisible(q, answers) {
    var c = q.showIf;
    if (!c) return true;
    var v = answers[c.field];
    var vals = Array.isArray(v) ? v : [v];
    return vals.some(function (x) { return x != null && c.in.indexOf(x) !== -1; });
  }
  function isEmpty(v) { return v == null || v === '' || (Array.isArray(v) && !v.length); }
  function optLabel(q, v) {
    var o = (q.options || []).filter(function (o) { return o[0] === v; })[0];
    return o ? o[1] : v;
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function validDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return false;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
  }

  // Answers for visible questions only, trimmed, empties dropped.
  function cleanAnswers() {
    var out = {};
    STEPS.forEach(function (s) {
      s.questions.forEach(function (q) {
        if (!isVisible(q, out)) return;
        var v = state.answers[q.id];
        if (typeof v === 'string') v = v.trim();
        if (!isEmpty(v)) out[q.id] = v;
      });
    });
    return out;
  }

  // ---------------------------------------------------------------- validation
  function validateQuestion(q, a) {
    var v = a[q.id];
    if (isEmpty(v)) return q.required ? 'This one is needed so we can move forward.' : null;
    if (q.type === 'email' && !EMAIL_RE.test(v)) return 'Enter an email address like name@example.com.';
    if (q.type === 'date') {
      if (!validDate(v)) return 'Enter a real date, or leave it blank.';
      if (v < todayStr()) return 'That date has already passed. Leave it blank if you aren’t sure.';
    }
    if (typeof v === 'string' && q.max && v.length > q.max) return 'Please keep this under ' + q.max + ' characters.';
    return null;
  }
  function validateStep(i, a) {
    var errs = {};
    STEPS[i].questions.forEach(function (q) {
      if (!isVisible(q, a)) return;
      var e = validateQuestion(q, a);
      if (e) errs[q.id] = e;
    });
    return errs;
  }
  function validateAll() {
    var a = cleanAnswers(), errs = {};
    STEPS.forEach(function (s, i) { Object.assign(errs, validateStep(i, a)); });
    return errs;
  }

  // ---------------------------------------------------------------- brief + export
  function briefText(answers, reference) {
    var lines = [SPEC.brand.name + ' (for a quote and build setup)',
      'Nothing here is a quote, an approval or a commitment. “TBD” means the client chose “Not sure yet”. “MISSING” means no answer was given.'];
    if (reference) lines.push('Reference: ' + reference);
    STEPS.forEach(function (s, i) {
      lines.push('', (i + 1) + '. ' + s.label);
      s.questions.forEach(function (q) {
        if (!isVisible(q, answers)) return;
        var v = answers[q.id], shown;
        if (isEmpty(v)) shown = 'MISSING (not answered)';
        else if (Array.isArray(v)) shown = v.map(function (x) { return x === 'not_sure' ? 'TBD (not sure yet)' : optLabel(q, x); }).join(', ');
        else shown = v === 'not_sure' ? 'TBD (not sure yet)' : optLabel(q, v);
        lines.push((q.label + ': ' + shown).replace(/\n/g, '\n   '));
      });
    });
    return lines.join('\n') + '\n';
  }
  function textOf(q, v) {
    return Array.isArray(v) ? v.map(function (x) { return optLabel(q, x); }).join(', ') : optLabel(q, v);
  }
  function exportJson() {
    var a = cleanAnswers(), readable = [], tbd = [], missing = [];
    STEPS.forEach(function (s) {
      s.questions.forEach(function (q) {
        if (!isVisible(q, a)) return;
        var v = a[q.id];
        if (isEmpty(v)) missing.push(q.id);
        else if (v === 'not_sure' || (Array.isArray(v) && v.indexOf('not_sure') !== -1)) tbd.push(q.id);
        readable.push({ section: s.label, id: q.id, question: q.label, answer: isEmpty(v) ? null : textOf(q, v) });
      });
    });
    return JSON.stringify({
      schema: 'email-automation-quote-brief/2', brand: SPEC.brand.name,
      exportedAt: new Date().toISOString(), emailSent: false, quoteIsFinal: false, approvals: 'none',
      answers: a, readable: readable, tbd: tbd, missing: missing
    }, null, 2);
  }
  function download(name, text, type) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = h('a', { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // ---------------------------------------------------------------- draft (localStorage, this device only)
  function sanitize(raw) {
    var a = {};
    if (!raw || typeof raw !== 'object') return a;
    Object.keys(QUESTIONS).forEach(function (id) {
      var q = QUESTIONS[id], v = raw[id], allowed = (q.options || []).map(function (o) { return o[0]; });
      if (q.type === 'single' || q.type === 'select') { if (typeof v === 'string' && allowed.indexOf(v) !== -1) a[id] = v; }
      else if (q.type === 'multi') {
        if (Array.isArray(v)) { v = v.filter(function (x, i) { return allowed.indexOf(x) !== -1 && v.indexOf(x) === i; }); if (v.length) a[id] = v; }
      } else if (typeof v === 'string') a[id] = v.slice(0, q.max || 200);
    });
    return a;
  }
  function saveDraft() {
    clearTimeout(saveTimer);
    dirty = false;
    state.savedAt = new Date().toISOString();
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        v: 2, answers: state.answers, step: state.step, idem: state.idem,
        submitted: state.submitted, savedAt: state.savedAt
      }));
      storageOk = true;
    } catch (e) { storageOk = false; }
    updateDeviceNote();
  }
  function scheduleSave() { dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(saveDraft, 150); }
  function loadDraft() {
    var d;
    try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { return false; }
    if (!d || d.v !== 2) return false;
    state.answers = sanitize(d.answers);
    state.step = Math.min(Math.max(parseInt(d.step, 10) || 0, 0), DONE);
    if (typeof d.idem === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(d.idem)) state.idem = d.idem;
    if (state.step >= REVIEW) state.step = REVIEW;
    state.savedAt = typeof d.savedAt === 'string' ? d.savedAt : null;
    return Object.keys(state.answers).length > 0 || state.step > 0 ;
  }
  function deleteDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ }
  }
  function resetAll() {
    clearTimeout(saveTimer);
    dirty = false;
    deleteDraft();
    state = { answers: {}, step: 0, idem: newKey(), submitted: null, returnToReview: false, savedAt: null };
    errors = {};
    setNotice('Draft cleared from this device.');
    hideSummary();
    render();
    window.scrollTo(0, 0);
  }
  function updateDeviceNote() {
    var span = $('device-note').lastElementChild;
    clear(span);
    if (!storageOk) {
      span.appendChild(document.createTextNode('This browser won’t let us save a draft, so your answers will be lost if you close the page. Download your brief before leaving.'));
    } else {
      span.appendChild(document.createTextNode('Your answers are saved '));
      span.appendChild(h('strong', { text: 'on this device only' }));
      span.appendChild(document.createTextNode(' while you fill this in. Nothing is sent or submitted. When you finish, you download your brief and send the file back to the person who shared this form.'));
    }
  }

  // ---------------------------------------------------------------- field rendering
  function setAnswer(q, v) {
    state.answers[q.id] = v;
    if (errors[q.id]) { delete errors[q.id]; showError(q.id, null); }
    updateConditionals();
    renderPreview();
    scheduleSave();
  }
  function showError(id, msg) {
    var box = $('err-' + id);
    var wrap = document.querySelector('[data-q="' + id + '"]');
    if (!box || !wrap) return;
    box.textContent = msg || '';
    box.hidden = !msg;
    wrap.querySelectorAll('input,select,textarea').forEach(function (el) {
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    });
    wrap.classList.toggle('has-error', !!msg);
  }
  function describedBy(q) { return (q.help ? 'help-' + q.id + ' ' : '') + 'err-' + q.id; }

  function renderChoice(q) {
    var multi = q.type === 'multi';
    var cur = state.answers[q.id];
    var box = h('div', { class: 'choices' });
    q.options.forEach(function (o, i) {
      var input = h('input', { type: multi ? 'checkbox' : 'radio', name: q.id, value: o[0], id: 'f-' + q.id + '-' + i });
      var on = multi ? (cur || []).indexOf(o[0]) !== -1 : cur === o[0];
      input.checked = on;
      input.addEventListener('change', function () {
        if (!multi) return setAnswer(q, o[0]);
        var list = (state.answers[q.id] || []).slice();
        var excl = EXCLUSIVE.indexOf(o[0]) !== -1;
        if (input.checked) list = excl ? [o[0]] : list.filter(function (x) { return EXCLUSIVE.indexOf(x) === -1; }).concat(o[0]);
        else list = list.filter(function (x) { return x !== o[0]; });
        box.querySelectorAll('input').forEach(function (el) { el.checked = list.indexOf(el.value) !== -1; });
        setAnswer(q, list);
      });
      box.appendChild(h('label', { class: 'choice' + (o[0] === 'not_sure' ? ' soft' : ''), for: input.id }, input, h('span', { text: o[1] })));
    });
    var legend = h('legend', { text: q.label });
    if (q.required) legend.appendChild(h('span', { class: 'req', text: ' (needed)' }));
    return h('fieldset', { class: 'q', 'data-q': q.id, 'aria-describedby': describedBy(q) },
      legend,
      q.help ? h('p', { class: 'help', id: 'help-' + q.id, text: q.help }) : null,
      box);
  }

  function renderInput(q) {
    var id = 'f-' + q.id, el, v = state.answers[q.id] || '';
    if (q.type === 'longtext') el = h('textarea', { id: id, rows: String(q.rows || 3), maxlength: q.max, placeholder: q.placeholder });
    else if (q.type === 'select') {
      el = h('select', { id: id }, h('option', { value: '', text: 'Choose a time zone…' }));
      q.options.forEach(function (o) { el.appendChild(h('option', { value: o[0], text: o[1] })); });
    } else {
      el = h('input', { id: id, type: q.type === 'email' ? 'email' : q.type === 'date' ? 'date' : 'text',
        maxlength: q.type === 'date' ? false : q.max, autocomplete: q.autocomplete || 'off' });
      if (q.type === 'email') el.setAttribute('inputmode', 'email');
      if (q.type === 'date') el.min = todayStr();
    }
    el.value = v;
    el.setAttribute('aria-describedby', describedBy(q));
    el.addEventListener('input', function () { setAnswer(q, el.value); });
    el.addEventListener('change', function () { setAnswer(q, el.value); });
    var label = h('label', { for: id, text: q.label });
    if (q.required) label.appendChild(h('span', { class: 'req', text: ' (needed)' }));
    var extra = null;
    if (q.detect) {
      var msg = h('span', { class: 'help inline', id: 'detect-' + q.id, 'aria-live': 'polite' });
      extra = h('div', { class: 'detect' },
        h('button', { type: 'button', class: 'btn ghost small', text: 'Use this device’s time zone', onclick: function () {
          var tz = '';
          try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* ignore */ }
          if (tz && q.options.some(function (o) { return o[0] === tz; })) { el.value = tz; setAnswer(q, tz); msg.textContent = 'Set to ' + tz + '.'; }
          else msg.textContent = tz ? 'Your device says ' + tz + ', which isn’t in our short list. Please pick the closest one.' : 'Your device didn’t say. Please pick one.';
        } }), msg);
    }
    return h('div', { class: 'q', 'data-q': q.id }, label,
      q.help ? h('p', { class: 'help', id: 'help-' + q.id, text: q.help }) : null, el, extra);
  }

  function renderQuestion(q) {
    var node = (q.type === 'single' || q.type === 'multi') ? renderChoice(q) : renderInput(q);
    node.appendChild(h('p', { class: 'error', id: 'err-' + q.id, hidden: true }));
    if (q.showIf) node.setAttribute('data-cond', '1');
    node.hidden = !isVisible(q, state.answers);
    return node;
  }
  function updateConditionals() {
    document.querySelectorAll('[data-cond]').forEach(function (n) {
      var q = QUESTIONS[n.getAttribute('data-q')];
      var vis = isVisible(q, state.answers);
      if (n.hidden === vis) {
        n.hidden = !vis;
        if (vis) n.classList.add('reveal');
        if (!vis) showError(q.id, null);
      }
    });
  }

  // ---------------------------------------------------------------- screens
  function setProgress() {
    var label, now;
    if (state.step < REVIEW) { label = 'Step ' + (state.step + 1) + ' of ' + STEPS.length + ' · ' + STEPS[state.step].label; now = state.step + 1; }
    else { label = 'Review · check your brief'; now = STEPS.length + 1; }
    
    $('progress-label').textContent = label;
    var bar = $('progress');
    bar.setAttribute('aria-valuemax', String(STEPS.length + 1));
    bar.setAttribute('aria-valuenow', String(now));
    bar.setAttribute('aria-valuetext', label);
    $('bar-fill').style.width = (now / (STEPS.length + 1) * 100) + '%';
  }

  function nav(parts) { return h.apply(null, ['div', { class: 'actions' }].concat(parts)); }

  function renderStep() {
    var s = STEPS[state.step], root = $('screen');
    clear(root);
    var sec = h('section', { class: 'step enter', 'aria-labelledby': 'step-title' },
      h('h1', { id: 'step-title', tabindex: '-1', text: s.title }),
      h('p', { class: 'intro', text: s.intro }));
    s.questions.forEach(function (q) { sec.appendChild(renderQuestion(q)); });
    var last = state.step === STEPS.length - 1;
    var nextText = state.returnToReview ? 'Save and return to review' : last ? 'Review my brief' : 'Next: ' + STEPS[state.step + 1].label;
    sec.appendChild(nav([
      state.step > 0 ? h('button', { type: 'button', class: 'btn ghost', id: 'back', text: 'Back', onclick: onBack }) : h('span'),
      h('button', { type: 'button', class: 'btn primary', id: 'next', text: nextText, onclick: onNext })
    ]));
    root.appendChild(sec);
    Object.keys(errors).forEach(function (id) { if (QUESTIONS[id].step === state.step) showError(id, errors[id]); });
  }

  function renderReview() {
    var root = $('screen'), a = cleanAnswers();
    clear(root);
    var sec = h('section', { class: 'step enter review', 'aria-labelledby': 'step-title' },
      h('h1', { id: 'step-title', tabindex: '-1', text: 'Here’s your project brief' }),
      h('p', { class: 'intro', text: 'Read it through. Use Edit on any section to change an answer. Anything left blank will be marked as missing, and “Not sure yet” as to be decided. That’s fine.' }));
    STEPS.forEach(function (s, i) {
      var dl = h('dl');
      s.questions.forEach(function (q) {
        if (!isVisible(q, a)) return;
        var v = a[q.id], dd = h('dd');
        if (isEmpty(v)) { dd.className = 'muted'; dd.textContent = 'Not answered'; }
        else dd.textContent = textOf(q, v);
        dl.appendChild(h('dt', { text: q.label }));
        dl.appendChild(dd);
      });
      sec.appendChild(h('article', { class: 'card' },
        h('div', { class: 'card-head' }, h('h2', { text: s.label }),
          h('button', { type: 'button', class: 'btn ghost small', 'aria-label': 'Edit ' + s.label, text: 'Edit', onclick: function () { state.returnToReview = true; go(i); } })),
        dl));
    });

    function guard() {
      var errs = validateAll();
      if (Object.keys(errs).length) { errors = errs; showSummary(errs, true); $('summary').focus(); return false; }
      hideSummary();
      return true;
    }
    var status = h('p', { class: 'help', id: 'export-status', role: 'status' });
    var textBox = h('pre', { class: 'brief-text', tabindex: '0', 'aria-label': 'Brief as plain text', text: briefText(a) });
    sec.appendChild(h('div', { class: 'card submit' },
      h('h2', { text: 'Download your brief' }),
      h('p', { id: 'share-note', text: 'Nothing has been sent. Your answers stay on this device. Download your brief, then send the downloaded file back to the person who shared this form.' }),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn primary', id: 'dl-txt', text: 'Download your brief', onclick: function () { if (!guard()) return; download('email-automation-brief.txt', briefText(cleanAnswers()), 'text/plain'); status.textContent = 'Brief downloaded. Now send that file to the person who shared this form.'; } })),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn ghost', id: 'dl-json', text: 'Download JSON', onclick: function () { if (!guard()) return; download('email-automation-brief.json', exportJson(), 'application/json'); status.textContent = 'JSON downloaded.'; } }),
        h('button', { type: 'button', class: 'btn ghost', id: 'copy', text: 'Copy brief', onclick: function () {
          if (!guard()) return;
          var t = briefText(cleanAnswers());
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { status.textContent = 'Brief copied.'; }, function () { status.textContent = 'Couldn’t copy automatically. Select the text below and copy it.'; });
          else status.textContent = 'Couldn’t copy automatically. Select the text below and copy it.';
        } })),
      status,
      h('details', {}, h('summary', { text: 'Read the brief as plain text' }), textBox)));
    sec.appendChild(nav([h('button', { type: 'button', class: 'btn ghost', id: 'back', text: 'Back', onclick: onBack }), h('span')]));
    root.appendChild(sec);
  }

  function render() {
    setProgress();
    $('progress-wrap').hidden = false;
    if (state.step < REVIEW) renderStep();
    else if (state.step === REVIEW) renderReview();
    renderPreview();
    document.title = (state.step < REVIEW ? STEPS[state.step].label : state.step === REVIEW ? 'Review' : 'Saved') + ' · ' + SPEC.brand.name;
  }

  function go(step, quiet) {
    state.step = step;
    if (step >= REVIEW) state.returnToReview = false;
    hideSummary();
    saveDraft();
    render();
    window.scrollTo(0, 0);
    if (!quiet) { var t = $('step-title'); if (t) t.focus({ preventScroll: true }); }
  }

  // ---------------------------------------------------------------- navigation + submit
  function hideSummary() { var s = $('summary'); s.hidden = true; clear(s); }
  function showSummary(errs, withStepNames) {
    var s = $('summary'), ids = Object.keys(errs);
    clear(s);
    s.appendChild(h('p', { class: 'summary-title', text: ids.length === 1 ? 'One thing needs a look:' : ids.length + ' things need a look:' }));
    var ul = h('ul');
    ids.forEach(function (id) {
      var q = QUESTIONS[id];
      ul.appendChild(h('li', {}, h('a', { href: '#q-' + id, text: (withStepNames ? STEPS[q.step].label + ': ' : '') + q.label + ' – ' + errs[id], onclick: function (e) {
        e.preventDefault();
        if (state.step !== q.step) { errors = errs; go(q.step, true); }
        focusField(id);
      } })));
    });
    s.appendChild(ul);
    s.hidden = false;
  }
  function focusField(id) {
    var wrap = document.querySelector('[data-q="' + id + '"]');
    var el = wrap && wrap.querySelector('input,select,textarea');
    if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
  }
  function onBack() { go(state.step === REVIEW ? STEPS.length - 1 : state.step - 1); }
  function onNext() {
    var a = cleanAnswers();
    errors = validateStep(state.step, a);
    var ids = Object.keys(errors);
    if (ids.length) {
      ids.forEach(function (id) { showError(id, errors[id]); });
      showSummary(errors, false);
      focusField(ids[0]);
      return;
    }
    if (state.returnToReview || state.step === STEPS.length - 1) { state.returnToReview = false; go(REVIEW); }
    else go(state.step + 1);
  }

  // ---------------------------------------------------------------- dialogs + notices
  function askConfirm(title, text, okText, cancelText, onOk) {
    var d = $('confirm');
    $('confirm-title').textContent = title;
    $('confirm-text').textContent = text;
    $('confirm-ok').textContent = okText;
    $('confirm-cancel').textContent = cancelText;
    var opener = document.activeElement;
    d.returnValue = '';
    d.addEventListener('close', function once() {
      d.removeEventListener('close', once);
      if (d.returnValue === 'ok') onOk();
      else if (opener && opener.focus) opener.focus();
    });
    if (typeof d.showModal === 'function') d.showModal();
    else if (window.confirm(title + '\n' + text)) onOk();
  }
  function setNotice(text) { var n = $('notice'); n.textContent = text; n.hidden = !text; }

  // ---------------------------------------------------------------- live workflow preview
  function renderPreview() {
    var a = cleanAnswers(), flow = $('flow');
    clear(flow);
    function lab(id) { var v = a[id]; return isEmpty(v) ? null : (Array.isArray(v) ? v.map(function (x) { return optLabel(QUESTIONS[id], x); }).join(', ') : optLabel(QUESTIONS[id], v)); }
    function node(title, detail) {
      flow.appendChild(h('li', { class: detail ? 'on' : '' }, h('span', { class: 'node-title', text: title }), h('span', { class: 'node-detail', text: detail || 'Still to decide' })));
    }
    var aud = [lab('audienceType'), lab('listSize') ? 'about ' + lab('listSize') : null].filter(Boolean).join(', ');
    node('Audience', aud);
    node('Automations', lab('workflowCount') ? lab('workflowCount') + (a.workflowDetails ? ' (described)' : '') : (a.workflowDetails ? 'Described' : null));
    node('Main one starts when', lab('trigger'));
    var seq = [lab('emailCount'), lab('delays') ? 'spaced: ' + lab('delays') : null, lab('window') ? 'sent: ' + lab('window') : null, a.timezone ? 'time zone: ' + lab('timezone') : null].filter(Boolean).join(' · ');
    node('Email sequence', seq);
    if (a.useAI === 'yes') node('Human check', lab('aiApproval'));
    node('Stops when', lab('stopOn'));
    var rep = lab('replyRoute');
    if (rep && a.replyAddress) rep += ' (' + a.replyAddress + ')';
    node('Replies go to', rep);
    node('If something fails', lab('failureRoute'));
  }

  // ---------------------------------------------------------------- boot
  function boot() {
    document.title = SPEC.brand.name;
    $('brand').textContent = SPEC.brand.name;
    var mq = window.matchMedia('(min-width: 960px)');
    function syncPreview() { $('preview').open = mq.matches; $('preview').classList.toggle('fixed-open', mq.matches); }
    syncPreview();
    if (mq.addEventListener) mq.addEventListener('change', syncPreview);

    {
      var m = $('mode-note');
      m.textContent = 'This is a fill-and-download form. It doesn’t send your answers anywhere; at the end you download your brief and send the file back to the person who shared it.';
      m.hidden = true;
    }
    $('clear-draft').addEventListener('click', function () {
      askConfirm('Clear this draft?', 'This removes the answers saved on this device. It can’t be undone.', 'Clear draft', 'Keep my draft', resetAll);
    });
    $('confirm').addEventListener('click', function (e) { if (e.target === $('confirm')) $('confirm').close('cancel'); });

    // Leaving the page (e.g. Back to services) must not lose text typed in the last moment.
    function flush() { if (dirty) saveDraft(); }
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
    $('back-services').addEventListener('click', flush);

    var resumed = loadDraft();
    if (resumed && !state.submitted) {
      var when = '';
      try { when = new Date(state.savedAt).toLocaleString(); } catch (e) { /* ignore */ }
      setNotice('Welcome back. We restored the draft saved on this device' + (when && when !== 'Invalid Date' ? ' (' + when + ')' : '') + '. You can clear it any time from the bottom of the page.');
    }
    updateDeviceNote();
    render();
  }
  boot();
})();
